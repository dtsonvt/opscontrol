package server

import (
	"context"
	"crypto/subtle"
	"encoding/json"
	"errors"
	"net/http"
	"time"

	"opscontrol/internal/auth"
)

const sessionCookie = "oc_session"

type credentials struct {
	Username string `json:"username"`
	Password string `json:"password"`
	// SetupToken is required only by POST /api/setup (printed in the server log).
	SetupToken string `json:"setupToken,omitempty"`
}

func (s *Server) handleHealthz(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithTimeout(r.Context(), 2*time.Second)
	defer cancel()
	status := "ok"
	code := http.StatusOK
	if err := s.db.PingContext(ctx); err != nil {
		status, code = "db unavailable", http.StatusServiceUnavailable
	}
	// Không phơi bày version cho client public nhằm ngăn ngừa fingerprinting
	writeJSON(w, code, map[string]string{"status": status})
}

func (s *Server) handleSetupStatus(w http.ResponseWriter, r *http.Request) {
	need, err := s.auth.NeedsSetup(r.Context())
	if err != nil {
		s.internalError(w, r, err)
		return
	}
	writeJSON(w, http.StatusOK, map[string]bool{"needsSetup": need})
}

// handleSetup creates the first admin and logs them in. It is only usable
// while no user exists.
func (s *Server) handleSetup(w http.ResponseWriter, r *http.Request) {
	var c credentials
	if !decodeJSON(w, r, &c) {
		return
	}
	// Whoever reaches a fresh panel first could otherwise claim it, so setup
	// requires the one-time token printed in the server log at startup.
	if s.setupToken == "" || subtle.ConstantTimeCompare([]byte(c.SetupToken), []byte(s.setupToken)) != 1 {
		writeError(w, http.StatusForbidden, "invalid setup token (see the server log)")
		return
	}
	u, err := s.auth.CreateFirstAdmin(r.Context(), c.Username, c.Password)
	switch {
	case errors.Is(err, auth.ErrSetupDone):
		writeError(w, http.StatusConflict, err.Error())
		return
	case errors.Is(err, auth.ErrWeakPassword), errors.Is(err, auth.ErrBadUsername):
		writeError(w, http.StatusBadRequest, err.Error())
		return
	case err != nil:
		s.internalError(w, r, err)
		return
	}
	ip := s.clientIP(r)
	s.auth.Audit(r.Context(), &u.ID, "setup.admin_created", u.Username, ip)
	if err := s.startSession(w, r, u); err != nil {
		s.internalError(w, r, err)
		return
	}
	writeJSON(w, http.StatusCreated, u)
}

func (s *Server) handleLogin(w http.ResponseWriter, r *http.Request) {
	ip := s.clientIP(r)
	if !s.limiter.allow(ip) {
		writeError(w, http.StatusTooManyRequests, "too many failed attempts, try again in a minute")
		return
	}
	var c credentials
	if !decodeJSON(w, r, &c) {
		return
	}
	u, err := s.auth.Authenticate(r.Context(), c.Username, c.Password)
	if errors.Is(err, auth.ErrInvalidCredentials) {
		s.limiter.fail(ip)
		s.auth.Audit(r.Context(), nil, "auth.login_failed", c.Username, ip)
		writeError(w, http.StatusUnauthorized, err.Error())
		return
	}
	if err != nil {
		s.internalError(w, r, err)
		return
	}
	s.limiter.reset(ip)
	s.auth.Audit(r.Context(), &u.ID, "auth.login", "", ip)
	if err := s.startSession(w, r, u); err != nil {
		s.internalError(w, r, err)
		return
	}
	writeJSON(w, http.StatusOK, u)
}

func (s *Server) handleLogout(w http.ResponseWriter, r *http.Request) {
	if c, err := r.Cookie(sessionCookie); err == nil {
		s.auth.DeleteSession(r.Context(), c.Value)
	}
	http.SetCookie(w, &http.Cookie{
		Name: sessionCookie, Value: "", Path: "/", MaxAge: -1,
		HttpOnly: true, Secure: s.cfg.SecureCookies, SameSite: http.SameSiteLaxMode,
	})
	w.WriteHeader(http.StatusNoContent)
}

func (s *Server) handleMe(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, userFrom(r.Context()))
}

func (s *Server) handleSystem(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, s.sampler.Latest())
}

// handleDocker returns engine version/info, or the connection error so the
// UI can show "Docker not reachable" instead of failing the whole page.
func (s *Server) handleDocker(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithTimeout(r.Context(), 3*time.Second)
	defer cancel()
	out := map[string]any{"reachable": false}
	v, err := s.docker.Version(ctx)
	if err != nil {
		s.log.Warn("docker version check failed", "err", err)
		out["error"] = "Không thể kết nối đến Docker daemon"
		writeJSON(w, http.StatusOK, out)
		return
	}
	info, err := s.docker.Info(ctx)
	if err != nil {
		s.log.Warn("docker info check failed", "err", err)
		out["error"] = "Không thể lấy thông tin Docker daemon"
		writeJSON(w, http.StatusOK, out)
		return
	}
	out["reachable"] = true
	out["version"] = v
	out["info"] = info
	writeJSON(w, http.StatusOK, out)
}

func (s *Server) startSession(w http.ResponseWriter, r *http.Request, u *auth.User) error {
	token, expires, err := s.auth.CreateSession(r.Context(), u.ID, r.UserAgent(), s.clientIP(r))
	if err != nil {
		return err
	}
	http.SetCookie(w, &http.Cookie{
		Name: sessionCookie, Value: token, Path: "/", Expires: expires,
		HttpOnly: true, Secure: s.cfg.SecureCookies, SameSite: http.SameSiteLaxMode,
	})
	return nil
}

// --- helpers ---

func decodeJSON(w http.ResponseWriter, r *http.Request, dst any) bool {
	r.Body = http.MaxBytesReader(w, r.Body, 1<<20)
	dec := json.NewDecoder(r.Body)
	dec.DisallowUnknownFields()
	if err := dec.Decode(dst); err != nil {
		writeError(w, http.StatusBadRequest, "invalid JSON body")
		return false
	}
	return true
}

func writeJSON(w http.ResponseWriter, code int, v any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(code)
	json.NewEncoder(w).Encode(v)
}

func writeError(w http.ResponseWriter, code int, msg string) {
	writeJSON(w, code, map[string]string{"error": msg})
}

func (s *Server) internalError(w http.ResponseWriter, r *http.Request, err error) {
	s.log.Error("internal error", "path", r.URL.Path, "err", err)
	writeError(w, http.StatusInternalServerError, "internal error")
}
