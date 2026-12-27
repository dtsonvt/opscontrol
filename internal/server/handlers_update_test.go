package server

import (
	"context"
	"encoding/json"
	"io"
	"log/slog"
	"net/http"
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

func newUpdateTestServer(t *testing.T, watchtowerURL, watchtowerToken string) *httptest.Server {
	t.Helper()
	ctx := context.Background()
	conn, err := db.Open(ctx, t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { conn.Close() })
	dc, _ := docker.New("tcp://127.0.0.1:1")
	cfg := config.Config{
		SessionTTL:      time.Hour,
		DiskPath:        "/",
		WatchtowerURL:   watchtowerURL,
		WatchtowerToken: watchtowerToken,
	}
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
		Log: testLog, Version: "v0.1.0-test", SetupToken: testToken,
	})
	ts := httptest.NewServer(srv.Handler())
	t.Cleanup(ts.Close)
	return ts
}

func setupTestAdmin(t *testing.T, ts *httptest.Server, c *http.Client) {
	t.Helper()
	resp := postJSON(t, c, ts.URL+"/api/setup", map[string]string{
		"username":   "admin",
		"password":   "correct-horse-battery",
		"setupToken": testToken,
	})
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusCreated {
		t.Fatalf("setup admin: want 201, got %d", resp.StatusCode)
	}
}

func TestBuildWatchtowerURL(t *testing.T) {
	got, err := buildWatchtowerURL("http://watchtower:8080/")
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if got != "http://watchtower:8080/v1/update" {
		t.Fatalf("got %q, want http://watchtower:8080/v1/update", got)
	}

	if _, err := buildWatchtowerURL("ftp://watchtower:8080"); err == nil {
		t.Fatal("expected error for unsupported scheme")
	}
	if _, err := buildWatchtowerURL("http://"); err == nil {
		t.Fatal("expected error for missing host")
	}
}

func TestUpdateHandlersUnconfigured(t *testing.T) {
	ts := newUpdateTestServer(t, "", "")
	c := client(t)
	setupTestAdmin(t, ts, c)

	resp, err := c.Get(ts.URL + "/api/system/update/status")
	if err != nil {
		t.Fatalf("status request: %v", err)
	}
	defer resp.Body.Close()

	var status updateStatusResponse
	if err := json.NewDecoder(resp.Body).Decode(&status); err != nil {
		t.Fatalf("decode status: %v", err)
	}
	if status.Enabled {
		t.Fatal("expected enabled=false when Watchtower is not configured")
	}

	triggerResp := postJSON(t, c, ts.URL+"/api/system/update", nil)
	defer triggerResp.Body.Close()
	if triggerResp.StatusCode != http.StatusServiceUnavailable {
		t.Fatalf("got %d, want %d", triggerResp.StatusCode, http.StatusServiceUnavailable)
	}
}

func TestUpdateHandlersWithMockWatchtower(t *testing.T) {
	const mockToken = "sample-watchtower-bearer-token"
	var gotAuth, gotMethod, gotPath string
	mockStatus := http.StatusOK

	wt := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		gotAuth = r.Header.Get("Authorization")
		gotMethod = r.Method
		gotPath = r.URL.Path
		w.WriteHeader(mockStatus)
		_, _ = w.Write([]byte(`{"summary":{"scanned":1,"updated":1,"failed":0}}`))
	}))
	t.Cleanup(wt.Close)

	ts := newUpdateTestServer(t, wt.URL, mockToken)
	c := client(t)
	setupTestAdmin(t, ts, c)

	resp, err := c.Get(ts.URL + "/api/system/update/status")
	if err != nil {
		t.Fatalf("status request: %v", err)
	}
	defer resp.Body.Close()

	var raw map[string]any
	if err := json.NewDecoder(resp.Body).Decode(&raw); err != nil {
		t.Fatalf("decode status: %v", err)
	}
	if raw["enabled"] != true {
		t.Fatalf("expected enabled=true, got %v", raw)
	}
	if _, leaked := raw["token"]; leaked {
		t.Fatal("status response must never expose token")
	}

	triggerResp := postJSON(t, c, ts.URL+"/api/system/update", nil)
	defer triggerResp.Body.Close()
	if triggerResp.StatusCode != http.StatusAccepted {
		t.Fatalf("got %d, want %d", triggerResp.StatusCode, http.StatusAccepted)
	}
	if gotMethod != http.MethodPost || gotPath != watchtowerUpdatePath {
		t.Fatalf("unexpected upstream request: %s %s", gotMethod, gotPath)
	}
	if gotAuth != "Bearer "+mockToken {
		t.Fatalf("unexpected Authorization header: %q", gotAuth)
	}

	mockStatus = http.StatusTooManyRequests
	busyResp := postJSON(t, c, ts.URL+"/api/system/update", nil)
	defer busyResp.Body.Close()
	if busyResp.StatusCode != http.StatusTooManyRequests {
		t.Fatalf("got %d, want %d", busyResp.StatusCode, http.StatusTooManyRequests)
	}
}
