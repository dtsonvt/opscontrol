// Command opscontrol runs the OpsControl control panel.
package main

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"errors"
	"log/slog"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"opscontrol/internal/appstore"
	"opscontrol/internal/auth"
	"opscontrol/internal/config"
	"opscontrol/internal/db"
	"opscontrol/internal/deploy"
	"opscontrol/internal/docker"
	"opscontrol/internal/governor"
	"opscontrol/internal/metrics"
	"opscontrol/internal/server"
	"opscontrol/internal/system"
	"opscontrol/web"
)

// version is set at build time: -ldflags "-X main.version=v0.1.0"
var version = "dev"

func main() {
	log := slog.New(slog.NewJSONHandler(os.Stdout, &slog.HandlerOptions{Level: slog.LevelInfo}))
	if err := run(log); err != nil {
		log.Error("fatal", "err", err)
		os.Exit(1)
	}
}

func run(log *slog.Logger) error {
	cfg := config.Load()
	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()

	conn, err := db.Open(ctx, cfg.DataDir)
	if err != nil {
		return err
	}
	defer conn.Close()

	dc, err := docker.New(cfg.DockerHost)
	if err != nil {
		return err
	}

	encKey, err := appstore.EnsureEncryptionKey(ctx, conn, cfg.EncryptionKey)
	if err != nil {
		return err
	}
	appStore := appstore.New(conn, encKey)

	authStore := auth.NewStore(conn, cfg.SessionTTL)
	sampler := system.NewSampler(cfg.DiskPath, 5*time.Second)
	go sampler.Run(ctx)
	metricsStore := metrics.NewStore(conn, sampler, dc, log)
	go metricsStore.Run(ctx)
	go purgeSessions(ctx, authStore, log)

	deployEngine := deploy.NewEngine(dc, appStore, sampler, log)
	if err := deployEngine.ReconcileState(ctx); err != nil {
		log.Warn("state reconciliation warning", "err", err)
	}

	gov := governor.New(dc, sampler, authStore, log)
	go gov.Run(ctx)

	setupToken, err := firstRunToken(ctx, authStore)
	if err != nil {
		return err
	}
	if setupToken != "" {
		log.Warn("first run: no admin yet. Open the panel and enter this setup token",
			"setup_token", setupToken)
	}

	srv := server.New(server.Deps{
		Config: cfg, DB: conn, Auth: authStore, Apps: appStore, Deploy: deployEngine, Governor: gov, Sampler: sampler, Metrics: metricsStore, Docker: dc,
		UI: web.Dist(), Log: log, Version: version, SetupToken: setupToken,
	})

	httpSrv := &http.Server{
		Addr:              cfg.Addr,
		Handler:           srv.Handler(),
		ReadHeaderTimeout: 10 * time.Second,
		ReadTimeout:       30 * time.Second,
		WriteTimeout:      60 * time.Second,
		IdleTimeout:       120 * time.Second,
	}

	errCh := make(chan error, 1)
	go func() {
		log.Info("listening", "addr", cfg.Addr, "version", version, "data", cfg.DataDir)
		if err := httpSrv.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
			errCh <- err
		}
		close(errCh)
	}()

	select {
	case err := <-errCh:
		return err
	case <-ctx.Done():
	}

	// Graceful shutdown: finish in-flight requests (Swarm sends SIGTERM and
	// waits stop_grace_period before SIGKILL).
	log.Info("shutting down")
	shutdownCtx, cancel := context.WithTimeout(context.Background(), 20*time.Second)
	defer cancel()
	return httpSrv.Shutdown(shutdownCtx)
}

// firstRunToken returns OC_SETUP_TOKEN or a random token while no admin
// exists, and "" once setup is done.
func firstRunToken(ctx context.Context, s *auth.Store) (string, error) {
	need, err := s.NeedsSetup(ctx)
	if err != nil || !need {
		return "", err
	}
	if t := os.Getenv("OC_SETUP_TOKEN"); t != "" {
		return t, nil
	}
	b := make([]byte, 12)
	if _, err := rand.Read(b); err != nil {
		return "", err
	}
	return hex.EncodeToString(b), nil
}

func purgeSessions(ctx context.Context, s *auth.Store, log *slog.Logger) {
	t := time.NewTicker(time.Hour)
	defer t.Stop()
	for {
		select {
		case <-ctx.Done():
			return
		case <-t.C:
			if err := s.PurgeExpired(ctx); err != nil {
				log.Warn("purge sessions", "err", err)
			}
		}
	}
}
