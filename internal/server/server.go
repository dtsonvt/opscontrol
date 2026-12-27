// Package server wires HTTP routes, middleware and the embedded UI.
package server

import (
	"database/sql"
	"io/fs"
	"log/slog"
	"net/http"
	"time"

	"opscontrol/internal/appstore"
	"opscontrol/internal/auth"
	"opscontrol/internal/config"
	"opscontrol/internal/deploy"
	"opscontrol/internal/docker"
	"opscontrol/internal/governor"
	"opscontrol/internal/metrics"
	"opscontrol/internal/system"
)

type Server struct {
	cfg            config.Config
	db             *sql.DB
	auth           *auth.Store
	apps           *appstore.Store
	deploy         *deploy.Engine
	governor       *governor.Governor
	sampler        *system.Sampler
	metrics        *metrics.Store
	docker         *docker.Client
	ui             fs.FS
	log            *slog.Logger
	limiter        *loginLimiter
	webhookLimiter *loginLimiter
	version        string
	// setupToken guards first-run admin creation; empty once setup is done.
	setupToken string
}

type Deps struct {
	Config   config.Config
	DB       *sql.DB
	Auth     *auth.Store
	Apps     *appstore.Store
	Deploy   *deploy.Engine
	Governor *governor.Governor
	Sampler  *system.Sampler
	Metrics  *metrics.Store
	Docker   *docker.Client
	UI       fs.FS
	Log      *slog.Logger
	Version  string
	// SetupToken must be sent with POST /api/setup. Generate it only when
	// no admin exists yet (see cmd/opscontrol).
	SetupToken string
}

func New(d Deps) *Server {
	return &Server{
		cfg: d.Config, db: d.DB, auth: d.Auth, apps: d.Apps, deploy: d.Deploy,
		governor: d.Governor, sampler: d.Sampler, metrics: d.Metrics, docker: d.Docker,
		ui: d.UI, log: d.Log, version: d.Version, setupToken: d.SetupToken,
		limiter:        newLoginLimiter(5, time.Minute),
		webhookLimiter: newLoginLimiter(10, time.Minute),
	}
}

// Handler builds the full HTTP handler chain.
func (s *Server) Handler() http.Handler {
	mux := http.NewServeMux()

	// Public endpoints
	mux.HandleFunc("GET /api/healthz", s.handleHealthz)
	mux.HandleFunc("GET /api/setup/status", s.handleSetupStatus)
	mux.HandleFunc("POST /api/setup", s.handleSetup)
	mux.HandleFunc("POST /api/auth/login", s.handleLogin)
	mux.HandleFunc("POST /api/auth/logout", s.handleLogout)

	// Webhook endpoint (Public, authenticated via X-Deploy-Token)
	mux.HandleFunc("POST /api/webhooks/deploy/{slug}", s.handleWebhookDeploy)

	// Authenticated endpoints
	mux.Handle("GET /api/auth/me", s.requireUser(http.HandlerFunc(s.handleMe)))
	mux.Handle("GET /api/system", s.requireUser(http.HandlerFunc(s.handleSystem)))
	mux.Handle("GET /api/system/history", s.requireUser(http.HandlerFunc(s.handleSystemHistory)))
	mux.Handle("GET /api/docker", s.requireUser(http.HandlerFunc(s.handleDocker)))

	// Registries Management (Phase 2)
	mux.Handle("GET /api/registries", s.requireUser(http.HandlerFunc(s.handleListRegistries)))
	mux.Handle("POST /api/registries", s.requireUser(http.HandlerFunc(s.handleCreateRegistry)))
	mux.Handle("DELETE /api/registries/{id}", s.requireUser(http.HandlerFunc(s.handleDeleteRegistry)))

	// Apps Management (Phase 2 & 3)
	mux.Handle("GET /api/apps", s.requireUser(http.HandlerFunc(s.handleListApps)))
	mux.Handle("POST /api/apps", s.requireUser(http.HandlerFunc(s.handleCreateApp)))
	mux.Handle("GET /api/apps/{id}", s.requireUser(http.HandlerFunc(s.handleGetApp)))
	mux.Handle("PUT /api/apps/{id}", s.requireUser(http.HandlerFunc(s.handleUpdateApp)))
	mux.Handle("DELETE /api/apps/{id}", s.requireUser(http.HandlerFunc(s.handleDeleteApp)))
	mux.Handle("POST /api/apps/{id}/reset-token", s.requireUser(http.HandlerFunc(s.handleResetAppToken)))
	mux.Handle("GET /api/apps/{id}/releases", s.requireUser(http.HandlerFunc(s.handleListAppReleases)))

	// Deployment & Rollback (Phase 3)
	mux.Handle("POST /api/apps/{id}/deploy", s.requireUser(http.HandlerFunc(s.handleManualDeploy)))
	mux.Handle("POST /api/apps/{id}/rollback/{release_id}", s.requireUser(http.HandlerFunc(s.handleRollback)))
	mux.Handle("GET /api/releases", s.requireUser(http.HandlerFunc(s.handleListAllReleases)))
	mux.Handle("GET /api/releases/{id}", s.requireUser(http.HandlerFunc(s.handleGetRelease)))

	// Resource Governance & Containers Control (Phase 4)
	mux.Handle("GET /api/governor/status", s.requireUser(http.HandlerFunc(s.handleGovernorStatus)))
	mux.Handle("POST /api/governor/prune", s.requireUser(http.HandlerFunc(s.handleGovernorPrune)))
	mux.Handle("GET /api/system/update/status", s.requireUser(http.HandlerFunc(s.handleUpdateStatus)))
	mux.Handle("POST /api/system/update", s.requireUser(http.HandlerFunc(s.handleTriggerUpdate)))
	mux.Handle("GET /api/audit-logs", s.requireUser(http.HandlerFunc(s.handleListAuditLogs)))
	mux.Handle("GET /api/apps/{id}/containers", s.requireUser(http.HandlerFunc(s.handleListAppContainers)))
	mux.Handle("POST /api/containers/{id}/restart", s.requireUser(http.HandlerFunc(s.handleRestartContainer)))

	// Unknown API paths return JSON 404 instead of the SPA.
	mux.HandleFunc("/api/", func(w http.ResponseWriter, r *http.Request) {
		writeError(w, http.StatusNotFound, "not found")
	})

	// Everything else: the React app.
	mux.Handle("/", spaHandler(s.ui))

	var h http.Handler = mux
	h = s.csrfGuard(h)
	h = s.cors(h)
	h = securityHeaders(h)
	h = s.logRequests(h)
	h = recoverer(s.log, h)
	return h
}
