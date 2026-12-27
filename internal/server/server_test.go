package server

import (
	"bytes"
	"context"
	"encoding/json"
	"io"
	"log/slog"
	"net/http"
	"net/http/cookiejar"
	"net/http/httptest"
	"testing"
	"testing/fstest"
	"time"

	"opscontrol/internal/appstore"
	"opscontrol/internal/auth"
	"opscontrol/internal/config"
	"opscontrol/internal/db"
	"opscontrol/internal/deploy"
	"opscontrol/internal/docker"
	"opscontrol/internal/governor"
	"opscontrol/internal/system"
)

const testToken = "tok-123"

func newTestServer(t *testing.T) *httptest.Server {
	t.Helper()
	ctx := context.Background()
	conn, err := db.Open(ctx, t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { conn.Close() })
	dc, _ := docker.New("tcp://127.0.0.1:1") // unreachable on purpose
	cfg := config.Config{SessionTTL: time.Hour, DiskPath: "/"}
	appStore := appstore.New(conn, make([]byte, 32))
	authStore := auth.NewStore(conn, time.Hour)
	sampler := system.NewSampler("/", time.Second)
	testLog := slog.New(slog.NewTextHandler(io.Discard, nil))
	srv := New(Deps{
		Config: cfg, DB: conn, Auth: authStore,
		Apps: appStore, Deploy: deploy.NewEngine(dc, appStore, sampler, testLog),
		Governor: governor.New(dc, sampler, authStore, testLog),
		Sampler:  sampler, Docker: dc,
		UI:  fstest.MapFS{"index.html": {Data: []byte("<html>ui</html>")}},
		Log: testLog, Version: "test", SetupToken: testToken,
	})
	ts := httptest.NewServer(srv.Handler())
	t.Cleanup(ts.Close)
	return ts
}

func client(t *testing.T) *http.Client {
	jar, _ := cookiejar.New(nil)
	return &http.Client{Jar: jar}
}

func postJSON(t *testing.T, c *http.Client, url string, body any) *http.Response {
	t.Helper()
	b, _ := json.Marshal(body)
	resp, err := c.Post(url, "application/json", bytes.NewReader(b))
	if err != nil {
		t.Fatal(err)
	}
	return resp
}

func TestSetupLoginFlow(t *testing.T) {
	ts := newTestServer(t)
	c := client(t)

	// Protected endpoint before login.
	resp, _ := c.Get(ts.URL + "/api/system")
	if resp.StatusCode != http.StatusUnauthorized {
		t.Fatalf("want 401, got %d", resp.StatusCode)
	}

	var st struct{ NeedsSetup bool }
	resp, _ = c.Get(ts.URL + "/api/setup/status")
	json.NewDecoder(resp.Body).Decode(&st)
	if !st.NeedsSetup {
		t.Fatal("expected needsSetup=true on fresh db")
	}

	// Weak password rejected.
	if r := postJSON(t, c, ts.URL+"/api/setup", map[string]string{"username": "admin", "password": "short", "setupToken": testToken}); r.StatusCode != 400 {
		t.Fatalf("weak password: want 400, got %d", r.StatusCode)
	}

	// Wrong setup token rejected.
	if r := postJSON(t, c, ts.URL+"/api/setup", map[string]string{"username": "admin", "password": "correct-horse-battery", "setupToken": "nope"}); r.StatusCode != 403 {
		t.Fatalf("bad token: want 403, got %d", r.StatusCode)
	}

	// Setup creates admin and logs in.
	if r := postJSON(t, c, ts.URL+"/api/setup", map[string]string{"username": "admin", "password": "correct-horse-battery", "setupToken": testToken}); r.StatusCode != 201 {
		t.Fatalf("setup: want 201, got %d", r.StatusCode)
	}
	resp, _ = c.Get(ts.URL + "/api/auth/me")
	if resp.StatusCode != 200 {
		t.Fatalf("me after setup: want 200, got %d", resp.StatusCode)
	}

	// Second setup refused.
	if r := postJSON(t, client(t), ts.URL+"/api/setup", map[string]string{"username": "evil", "password": "another-long-pass", "setupToken": testToken}); r.StatusCode != 409 {
		t.Fatalf("second setup: want 409, got %d", r.StatusCode)
	}

	// Docker unreachable is reported, not a 500.
	resp, _ = c.Get(ts.URL + "/api/docker")
	var d struct{ Reachable bool }
	json.NewDecoder(resp.Body).Decode(&d)
	if resp.StatusCode != 200 || d.Reachable {
		t.Fatalf("docker: want 200 + reachable=false, got %d %+v", resp.StatusCode, d)
	}

	// Logout, then me is 401.
	postJSON(t, c, ts.URL+"/api/auth/logout", nil)
	resp, _ = c.Get(ts.URL + "/api/auth/me")
	if resp.StatusCode != 401 {
		t.Fatalf("me after logout: want 401, got %d", resp.StatusCode)
	}

	// Login works.
	if r := postJSON(t, c, ts.URL+"/api/auth/login", map[string]string{"username": "admin", "password": "correct-horse-battery"}); r.StatusCode != 200 {
		t.Fatalf("login: want 200, got %d", r.StatusCode)
	}
}

func TestLoginRateLimit(t *testing.T) {
	ts := newTestServer(t)
	c := client(t)
	postJSON(t, c, ts.URL+"/api/setup", map[string]string{"username": "admin", "password": "correct-horse-battery", "setupToken": testToken})

	bad := map[string]string{"username": "admin", "password": "wrong-password-x"}
	for i := 0; i < 5; i++ {
		if r := postJSON(t, client(t), ts.URL+"/api/auth/login", bad); r.StatusCode != 401 {
			t.Fatalf("attempt %d: want 401, got %d", i, r.StatusCode)
		}
	}
	if r := postJSON(t, client(t), ts.URL+"/api/auth/login", bad); r.StatusCode != 429 {
		t.Fatalf("want 429 after 5 failures, got %d", r.StatusCode)
	}
}

func TestCSRFGuard(t *testing.T) {
	ts := newTestServer(t)
	// Form-encoded POST (what a cross-site <form> can send) is rejected.
	resp, err := http.Post(ts.URL+"/api/auth/login", "application/x-www-form-urlencoded",
		bytes.NewBufferString("username=a&password=b"))
	if err != nil {
		t.Fatal(err)
	}
	if resp.StatusCode != http.StatusUnsupportedMediaType {
		t.Fatalf("want 415, got %d", resp.StatusCode)
	}
	// Foreign Origin is rejected.
	req, _ := http.NewRequest("POST", ts.URL+"/api/auth/login", bytes.NewBufferString(`{}`))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Origin", "https://evil.example")
	resp, _ = http.DefaultClient.Do(req)
	if resp.StatusCode != http.StatusForbidden {
		t.Fatalf("want 403, got %d", resp.StatusCode)
	}
}

func TestSPAFallback(t *testing.T) {
	ts := newTestServer(t)
	resp, _ := http.Get(ts.URL + "/apps/some/deep/route")
	b, _ := io.ReadAll(resp.Body)
	if resp.StatusCode != 200 || !bytes.Contains(b, []byte("ui")) {
		t.Fatalf("SPA fallback failed: %d %s", resp.StatusCode, b)
	}
	resp, _ = http.Get(ts.URL + "/api/nope")
	if resp.StatusCode != 404 {
		t.Fatalf("unknown api: want 404, got %d", resp.StatusCode)
	}
}
