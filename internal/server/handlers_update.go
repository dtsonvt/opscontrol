package server

import (
	"context"
	"errors"
	"io"
	"net/http"
	"net/url"
	"strings"
	"time"
)

const (
	watchtowerUpdatePath = "/v1/update"
	watchtowerTimeout    = 90 * time.Second
	maxWatchtowerBody    = 16 << 10 // 16 KiB cap on upstream response body
)

type updateStatusResponse struct {
	Enabled        bool   `json:"enabled"`
	CurrentVersion string `json:"currentVersion"`
}

func (s *Server) watchtowerConfigured() bool {
	return strings.TrimSpace(s.cfg.WatchtowerURL) != "" && strings.TrimSpace(s.cfg.WatchtowerToken) != ""
}

// handleUpdateStatus exposes whether Watchtower-based self-update is wired up
// without revealing the internal URL or bearer token.
func (s *Server) handleUpdateStatus(w http.ResponseWriter, _ *http.Request) {
	writeJSON(w, http.StatusOK, updateStatusResponse{
		Enabled:        s.watchtowerConfigured(),
		CurrentVersion: s.version,
	})
}

// handleTriggerUpdate forwards an authenticated self-update trigger to the
// internal Watchtower HTTP API sidecar.
func (s *Server) handleTriggerUpdate(w http.ResponseWriter, r *http.Request) {
	u := userFrom(r.Context())
	if u == nil || u.Role != "admin" {
		writeError(w, http.StatusForbidden, "admin role required")
		return
	}
	if !s.watchtowerConfigured() {
		writeError(w, http.StatusServiceUnavailable, "self-update is not configured (set OC_WATCHTOWER_URL and OC_WATCHTOWER_TOKEN)")
		return
	}

	targetURL, err := buildWatchtowerURL(s.cfg.WatchtowerURL)
	if err != nil {
		s.log.Error("invalid watchtower URL configured", "err", err)
		writeError(w, http.StatusInternalServerError, "invalid self-update endpoint configuration")
		return
	}

	// Audit before calling Watchtower because a successful self-update may
	// terminate this container before the HTTP call returns.
	s.auth.Audit(r.Context(), &u.ID, "system.self_update", "Triggered self-update via Watchtower", s.clientIP(r))

	ctx, cancel := context.WithTimeout(r.Context(), watchtowerTimeout)
	defer cancel()

	req, err := http.NewRequestWithContext(ctx, http.MethodPost, targetURL, nil)
	if err != nil {
		s.internalError(w, r, err)
		return
	}
	req.Header.Set("Authorization", "Bearer "+strings.TrimSpace(s.cfg.WatchtowerToken))

	client := &http.Client{Timeout: watchtowerTimeout}
	resp, err := client.Do(req)
	if err != nil {
		s.log.Warn("watchtower update request failed", "err", err)
		writeError(w, http.StatusBadGateway, "unable to reach Watchtower sidecar")
		return
	}
	defer resp.Body.Close()

	body, _ := io.ReadAll(io.LimitReader(resp.Body, maxWatchtowerBody))
	if resp.StatusCode == http.StatusTooManyRequests {
		writeError(w, http.StatusTooManyRequests, "an update is already in progress, please try again shortly")
		return
	}
	if resp.StatusCode == http.StatusUnauthorized || resp.StatusCode == http.StatusForbidden {
		s.log.Error("watchtower rejected bearer token", "status", resp.StatusCode)
		writeError(w, http.StatusBadGateway, "Watchtower rejected authentication token")
		return
	}
	if resp.StatusCode >= 300 {
		s.log.Warn("watchtower returned unexpected status", "status", resp.StatusCode)
		writeError(w, http.StatusBadGateway, "Watchtower returned an error response")
		return
	}

	writeJSON(w, http.StatusAccepted, map[string]any{
		"status":  "triggered",
		"message": strings.TrimSpace(string(body)),
	})
}

func buildWatchtowerURL(rawBase string) (string, error) {
	u, err := url.Parse(strings.TrimSpace(rawBase))
	if err != nil {
		return "", err
	}
	if u.Scheme != "http" && u.Scheme != "https" {
		return "", &url.Error{Op: "parse", URL: u.Scheme, Err: errUnsupportedScheme}
	}
	if u.Host == "" {
		return "", &url.Error{Op: "parse", URL: rawBase, Err: errMissingHost}
	}
	u.Path = strings.TrimRight(u.Path, "/") + watchtowerUpdatePath
	u.RawQuery = ""
	u.Fragment = ""
	return u.String(), nil
}

var (
	errUnsupportedScheme = errors.New("watchtower URL scheme must be http or https")
	errMissingHost       = errors.New("watchtower URL must include host")
)
