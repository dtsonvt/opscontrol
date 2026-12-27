package server

import (
	"context"
	"errors"
	"fmt"
	"net/http"
	"strconv"
	"strings"
	"time"

	"opscontrol/internal/appstore"
)

// --- Registries Handlers ---

type createRegistryInput struct {
	Name     string `json:"name"`
	Host     string `json:"host"`
	Username string `json:"username"`
	Token    string `json:"token"`
}

func (s *Server) handleListRegistries(w http.ResponseWriter, r *http.Request) {
	list, err := s.apps.ListRegistries(r.Context())
	if err != nil {
		s.internalError(w, r, err)
		return
	}
	writeJSON(w, http.StatusOK, list)
}

func (s *Server) handleCreateRegistry(w http.ResponseWriter, r *http.Request) {
	var in createRegistryInput
	if !decodeJSON(w, r, &in) {
		return
	}
	if in.Name == "" || in.Host == "" || in.Username == "" || in.Token == "" {
		writeError(w, http.StatusBadRequest, "name, host, username and token are required")
		return
	}

	reg, err := s.apps.CreateRegistry(r.Context(), in.Name, in.Host, in.Username, in.Token)
	if errors.Is(err, appstore.ErrConflict) {
		writeError(w, http.StatusConflict, "registry name already exists")
		return
	}
	if err != nil {
		s.internalError(w, r, err)
		return
	}

	u := userFrom(r.Context())
	s.auth.Audit(r.Context(), &u.ID, "registry.create", reg.Name, s.clientIP(r))
	writeJSON(w, http.StatusCreated, reg)
}

func (s *Server) handleDeleteRegistry(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil {
		writeError(w, http.StatusBadRequest, "invalid registry id")
		return
	}

	err = s.apps.DeleteRegistry(r.Context(), id)
	if errors.Is(err, appstore.ErrNotFound) {
		writeError(w, http.StatusNotFound, "registry not found")
		return
	}
	if err != nil {
		s.internalError(w, r, err)
		return
	}

	u := userFrom(r.Context())
	s.auth.Audit(r.Context(), &u.ID, "registry.delete", strconv.FormatInt(id, 10), s.clientIP(r))
	w.WriteHeader(http.StatusNoContent)
}

// --- Apps Handlers ---

func (s *Server) handleListApps(w http.ResponseWriter, r *http.Request) {
	apps, err := s.apps.ListApps(r.Context())
	if err != nil {
		s.internalError(w, r, err)
		return
	}
	writeJSON(w, http.StatusOK, apps)
}

func (s *Server) handleCreateApp(w http.ResponseWriter, r *http.Request) {
	var in appstore.CreateAppInput
	if !decodeJSON(w, r, &in) {
		return
	}
	if strings.TrimSpace(in.Name) == "" || strings.TrimSpace(in.ImageRepo) == "" {
		writeError(w, http.StatusBadRequest, "app name and imageRepo are required")
		return
	}

	app, rawToken, err := s.apps.CreateApp(r.Context(), in)
	if errors.Is(err, appstore.ErrConflict) {
		writeError(w, http.StatusConflict, "app slug already exists")
		return
	}
	if errors.Is(err, appstore.ErrInvalidSlug) {
		writeError(w, http.StatusBadRequest, err.Error())
		return
	}
	if err != nil {
		s.internalError(w, r, err)
		return
	}

	u := userFrom(r.Context())
	s.auth.Audit(r.Context(), &u.ID, "app.create", app.Slug, s.clientIP(r))
	writeJSON(w, http.StatusCreated, map[string]any{
		"app":          app,
		"webhookToken": rawToken,
	})
}

func (s *Server) handleGetApp(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil {
		writeError(w, http.StatusBadRequest, "invalid app id")
		return
	}

	app, err := s.apps.GetAppByID(r.Context(), id)
	if errors.Is(err, appstore.ErrNotFound) {
		writeError(w, http.StatusNotFound, "app not found")
		return
	}
	if err != nil {
		s.internalError(w, r, err)
		return
	}
	writeJSON(w, http.StatusOK, app)
}

func (s *Server) handleUpdateApp(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil {
		writeError(w, http.StatusBadRequest, "invalid app id")
		return
	}

	var in appstore.UpdateAppInput
	if !decodeJSON(w, r, &in) {
		return
	}
	if strings.TrimSpace(in.Name) == "" || strings.TrimSpace(in.ImageRepo) == "" {
		writeError(w, http.StatusBadRequest, "app name and imageRepo are required")
		return
	}

	app, err := s.apps.UpdateApp(r.Context(), id, in)
	if errors.Is(err, appstore.ErrNotFound) {
		writeError(w, http.StatusNotFound, "app not found")
		return
	}
	if err != nil {
		s.internalError(w, r, err)
		return
	}

	u := userFrom(r.Context())
	s.auth.Audit(r.Context(), &u.ID, "app.update", app.Slug, s.clientIP(r))
	writeJSON(w, http.StatusOK, app)
}

func (s *Server) handleDeleteApp(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil {
		writeError(w, http.StatusBadRequest, "invalid app id")
		return
	}

	err = s.apps.DeleteApp(r.Context(), id)
	if errors.Is(err, appstore.ErrNotFound) {
		writeError(w, http.StatusNotFound, "app not found")
		return
	}
	if err != nil {
		s.internalError(w, r, err)
		return
	}

	u := userFrom(r.Context())
	s.auth.Audit(r.Context(), &u.ID, "app.delete", strconv.FormatInt(id, 10), s.clientIP(r))
	w.WriteHeader(http.StatusNoContent)
}

func (s *Server) handleResetAppToken(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil {
		writeError(w, http.StatusBadRequest, "invalid app id")
		return
	}

	rawToken, err := s.apps.ResetWebhookToken(r.Context(), id)
	if errors.Is(err, appstore.ErrNotFound) {
		writeError(w, http.StatusNotFound, "app not found")
		return
	}
	if err != nil {
		s.internalError(w, r, err)
		return
	}

	u := userFrom(r.Context())
	s.auth.Audit(r.Context(), &u.ID, "app.reset_token", strconv.FormatInt(id, 10), s.clientIP(r))
	writeJSON(w, http.StatusOK, map[string]string{
		"webhookToken": rawToken,
	})
}

func (s *Server) handleListAppReleases(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil {
		writeError(w, http.StatusBadRequest, "invalid app id")
		return
	}

	releases, err := s.apps.ListReleasesByApp(r.Context(), id, 30)
	if err != nil {
		s.internalError(w, r, err)
		return
	}
	writeJSON(w, http.StatusOK, releases)
}

// --- Webhook Deployment Handler ---

type webhookPayload struct {
	VersionTag  string `json:"versionTag"`
	ImageDigest string `json:"imageDigest"`
	GitCommit   string `json:"gitCommit"`
}

func (s *Server) handleWebhookDeploy(w http.ResponseWriter, r *http.Request) {
	ip := s.clientIP(r)
	if !s.webhookLimiter.allow(ip) {
		writeError(w, http.StatusTooManyRequests, "too many failed webhook attempts, try again later")
		return
	}

	slug := r.PathValue("slug")
	app, err := s.apps.GetAppBySlug(r.Context(), slug)
	if errors.Is(err, appstore.ErrNotFound) {
		s.webhookLimiter.fail(ip)
		writeError(w, http.StatusNotFound, "app not found")
		return
	}
	if err != nil {
		s.internalError(w, r, err)
		return
	}

	token := r.Header.Get("X-Deploy-Token")
	if token == "" {
		authHdr := r.Header.Get("Authorization")
		if strings.HasPrefix(authHdr, "Bearer ") {
			token = strings.TrimPrefix(authHdr, "Bearer ")
		}
	}

	if !s.apps.VerifyWebhookToken(app, token) {
		s.webhookLimiter.fail(ip)
		s.auth.Audit(r.Context(), nil, "webhook.auth_failed", app.Slug, ip)
		writeError(w, http.StatusUnauthorized, "invalid deploy token")
		return
	}
	s.webhookLimiter.reset(ip)

	var payload webhookPayload
	if r.Body != nil && r.ContentLength > 0 {
		if !decodeJSON(w, r, &payload) {
			return
		}
	}

	versionTag := strings.TrimSpace(payload.VersionTag)
	if versionTag == "" {
		versionTag = "latest"
	}

	s.auth.Audit(r.Context(), nil, "webhook.triggered", app.Slug+"@"+versionTag, s.clientIP(r))

	// Trigger Safe Rolling Release asynchronously
	go func() {
		ctx, cancel := context.WithTimeout(context.Background(), 10*time.Minute)
		defer cancel()
		if _, err := s.deploy.Deploy(ctx, app, versionTag, payload.ImageDigest, payload.GitCommit, "webhook"); err != nil {
			s.log.Error("webhook deployment failed", "app", app.Slug, "err", err)
		}
	}()

	writeJSON(w, http.StatusAccepted, map[string]any{
		"status":     "triggered",
		"app":        app.Slug,
		"versionTag": versionTag,
	})
}

// --- Deployment & Rollback Handlers (Phase 3) ---

type deployInput struct {
	VersionTag  string `json:"versionTag"`
	ImageDigest string `json:"imageDigest"`
	GitCommit   string `json:"gitCommit"`
}

func (s *Server) handleManualDeploy(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil {
		writeError(w, http.StatusBadRequest, "invalid app id")
		return
	}
	app, err := s.apps.GetAppByID(r.Context(), id)
	if errors.Is(err, appstore.ErrNotFound) {
		writeError(w, http.StatusNotFound, "app not found")
		return
	}
	if err != nil {
		s.internalError(w, r, err)
		return
	}

	var in deployInput
	if r.Body != nil && r.ContentLength > 0 {
		_ = decodeJSON(w, r, &in)
	}
	versionTag := strings.TrimSpace(in.VersionTag)
	if versionTag == "" {
		versionTag = app.CurrentTag
		if versionTag == "" {
			versionTag = "latest"
		}
	}

	u := userFrom(r.Context())
	s.auth.Audit(r.Context(), &u.ID, "app.manual_deploy", fmt.Sprintf("%s@%s", app.Slug, versionTag), s.clientIP(r))

	go func() {
		ctx, cancel := context.WithTimeout(context.Background(), 10*time.Minute)
		defer cancel()
		if _, err := s.deploy.Deploy(ctx, app, versionTag, in.ImageDigest, in.GitCommit, "manual"); err != nil {
			s.log.Error("manual deployment failed", "app", app.Slug, "err", err)
		}
	}()

	writeJSON(w, http.StatusAccepted, map[string]any{
		"status":     "deploying",
		"app":        app.Slug,
		"versionTag": versionTag,
	})
}

func (s *Server) handleRollback(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil {
		writeError(w, http.StatusBadRequest, "invalid app id")
		return
	}
	releaseID, err := strconv.ParseInt(r.PathValue("release_id"), 10, 64)
	if err != nil {
		writeError(w, http.StatusBadRequest, "invalid release id")
		return
	}

	app, err := s.apps.GetAppByID(r.Context(), id)
	if errors.Is(err, appstore.ErrNotFound) {
		writeError(w, http.StatusNotFound, "app not found")
		return
	}
	if err != nil {
		s.internalError(w, r, err)
		return
	}

	u := userFrom(r.Context())
	s.auth.Audit(r.Context(), &u.ID, "app.rollback", fmt.Sprintf("%s -> release %d", app.Slug, releaseID), s.clientIP(r))

	go func() {
		ctx, cancel := context.WithTimeout(context.Background(), 10*time.Minute)
		defer cancel()
		if _, err := s.deploy.Rollback(ctx, app, releaseID); err != nil {
			s.log.Error("rollback failed", "app", app.Slug, "target_release", releaseID, "err", err)
		}
	}()

	writeJSON(w, http.StatusAccepted, map[string]any{
		"status":          "rollback_started",
		"app":             app.Slug,
		"targetReleaseId": releaseID,
	})
}

func (s *Server) handleListAllReleases(w http.ResponseWriter, r *http.Request) {
	releases, err := s.apps.ListAllReleases(r.Context(), 50)
	if err != nil {
		s.internalError(w, r, err)
		return
	}
	writeJSON(w, http.StatusOK, releases)
}

func (s *Server) handleGetRelease(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil {
		writeError(w, http.StatusBadRequest, "invalid release id")
		return
	}
	rel, err := s.apps.GetReleaseByID(r.Context(), id)
	if errors.Is(err, appstore.ErrNotFound) {
		writeError(w, http.StatusNotFound, "release not found")
		return
	}
	if err != nil {
		s.internalError(w, r, err)
		return
	}
	writeJSON(w, http.StatusOK, rel)
}

// --- Resource Governance & Container Control Handlers (Phase 4) ---

func (s *Server) handleGovernorStatus(w http.ResponseWriter, r *http.Request) {
	if s.governor == nil {
		writeError(w, http.StatusServiceUnavailable, "governor not initialized")
		return
	}
	writeJSON(w, http.StatusOK, s.governor.Status())
}

func (s *Server) handleGovernorPrune(w http.ResponseWriter, r *http.Request) {
	if s.governor == nil {
		writeError(w, http.StatusServiceUnavailable, "governor not initialized")
		return
	}

	u := userFrom(r.Context())
	res, err := s.governor.PruneNow(r.Context(), "manual_api")
	if err != nil {
		s.internalError(w, r, err)
		return
	}

	s.auth.Audit(r.Context(), &u.ID, "system.prune", fmt.Sprintf("Giải phóng %d bytes", res.SpaceReclaimed), s.clientIP(r))
	writeJSON(w, http.StatusOK, map[string]any{
		"imagesDeleted":     res.ImagesDeleted,
		"containersDeleted": res.ContainersDeleted,
		"spaceReclaimed":    res.SpaceReclaimed,
	})
}

func (s *Server) handleListAuditLogs(w http.ResponseWriter, r *http.Request) {
	list, err := s.auth.ListAuditLogs(r.Context(), 50)
	if err != nil {
		s.internalError(w, r, err)
		return
	}
	writeJSON(w, http.StatusOK, list)
}

func (s *Server) handleListAppContainers(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil {
		writeError(w, http.StatusBadRequest, "invalid app id")
		return
	}

	app, err := s.apps.GetAppByID(r.Context(), id)
	if errors.Is(err, appstore.ErrNotFound) {
		writeError(w, http.StatusNotFound, "app not found")
		return
	}
	if err != nil {
		s.internalError(w, r, err)
		return
	}

	containers, err := s.docker.ListContainersByLabel(r.Context(), "opscontrol.app", app.Slug)
	if err != nil {
		s.internalError(w, r, err)
		return
	}
	writeJSON(w, http.StatusOK, containers)
}

func (s *Server) handleRestartContainer(w http.ResponseWriter, r *http.Request) {
	containerID := r.PathValue("id")
	if containerID == "" {
		writeError(w, http.StatusBadRequest, "container id required")
		return
	}

	err := s.docker.RestartContainer(r.Context(), containerID, 10)
	if err != nil {
		s.internalError(w, r, err)
		return
	}

	u := userFrom(r.Context())
	s.auth.Audit(r.Context(), &u.ID, "container.restart", containerID, s.clientIP(r))
	writeJSON(w, http.StatusOK, map[string]string{
		"status":      "restarted",
		"containerId": containerID,
	})
}
