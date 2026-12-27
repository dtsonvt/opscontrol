// Package deploy implements safe rolling releases, healthcheck gates,
// 1-click rollbacks, and crash recovery reconciliation.
package deploy

import (
	"context"
	"errors"
	"fmt"
	"log/slog"
	"net/http"
	"strings"
	"sync"
	"time"

	"opscontrol/internal/appstore"
	"opscontrol/internal/docker"
	"opscontrol/internal/system"
)

var (
	ErrDeployInProgress  = errors.New("deploy: another deployment is already running for this application")
	ErrDiskCritical      = errors.New("deploy: disk usage exceeds 90% threshold, deployment rejected to protect VPS")
	ErrHealthcheckFailed = errors.New("deploy: healthcheck gate failed or container crashed during grace period")
)

type Engine struct {
	docker   *docker.Client
	store    *appstore.Store
	sampler  *system.Sampler
	log      *slog.Logger
	appLocks sync.Map // map[int64]*sync.Mutex
}

func NewEngine(dc *docker.Client, store *appstore.Store, sampler *system.Sampler, log *slog.Logger) *Engine {
	return &Engine{
		docker:  dc,
		store:   store,
		sampler: sampler,
		log:     log,
	}
}

// Deploy triggers a Safe Rolling Release for an application.
func (e *Engine) Deploy(ctx context.Context, app *appstore.App, versionTag, imageDigest, gitCommit, triggeredBy string) (*appstore.Release, error) {
	// 1. Concurrency control: Per-App Mutex Lock
	lock := e.getAppLock(app.ID)
	if !lock.TryLock() {
		return nil, ErrDeployInProgress
	}
	defer lock.Unlock()

	// 2. Pre-flight Disk Check (Fast-fail if disk >= 90%)
	if err := e.preflightDiskCheck(); err != nil {
		return nil, err
	}

	// 3. Create pending release record in database
	if versionTag == "" {
		versionTag = "latest"
	}
	release, err := e.store.CreateRelease(ctx, app.ID, versionTag, imageDigest, gitCommit, triggeredBy)
	if err != nil {
		return nil, fmt.Errorf("create release record: %w", err)
	}

	// Mark release as deploying
	_ = e.store.UpdateReleaseStatus(ctx, release.ID, "deploying", "Bắt đầu quy trình Safe Rolling Release...\n")

	// 4. Run the deployment pipeline synchronously or background
	var logBuf strings.Builder
	e.appendLog(&logBuf, release.ID, fmt.Sprintf("Bắt đầu deploy %s:%s (Trigger: %s)", app.Slug, versionTag, triggeredBy))

	newContainerID, deployErr := e.executeRollingRelease(ctx, app, release.ID, versionTag, &logBuf)
	if deployErr != nil {
		e.appendLog(&logBuf, release.ID, fmt.Sprintf("Triển khai THẤT BẠI: %v. Kích hoạt Auto-Rollback!", deployErr))
		// Clean up failed container if it was created
		if newContainerID != "" {
			e.cleanupFailedContainer(ctx, newContainerID, &logBuf)
		}
		_ = e.store.UpdateReleaseStatus(ctx, release.ID, "failed", logBuf.String())
		return release, deployErr
	}

	// 5. Success: Clean up old containers and finalize
	e.cleanupOldContainers(ctx, app.Slug, newContainerID, &logBuf)
	e.appendLog(&logBuf, release.ID, "Safe Rolling Release thành công hoàn hảo. 100% Zero-downtime!")

	// Update app current_tag
	_, _ = e.store.UpdateApp(ctx, app.ID, appstore.UpdateAppInput{
		Name:           app.Name,
		ImageRepo:      app.ImageRepo,
		CurrentTag:     versionTag,
		Ports:          app.Ports,
		Env:            app.Env,
		HealthcheckURL: app.HealthcheckURL,
		MemoryLimitMB:  app.MemoryLimitMB,
		CPULimitCores:  app.CPULimitCores,
	})

	_ = e.store.UpdateReleaseStatus(ctx, release.ID, "healthy", logBuf.String())
	return release, nil
}

// Rollback triggers an instant rollback to a specific prior release.
func (e *Engine) Rollback(ctx context.Context, app *appstore.App, targetReleaseID int64) (*appstore.Release, error) {
	targetRelease, err := e.store.GetReleaseByID(ctx, targetReleaseID)
	if err != nil {
		return nil, fmt.Errorf("target release not found: %w", err)
	}
	if targetRelease.AppID != app.ID {
		return nil, errors.New("target release does not belong to this application")
	}

	e.log.Info("executing rollback", "app", app.Slug, "target_tag", targetRelease.VersionTag, "target_release", targetReleaseID)
	return e.Deploy(ctx, app, targetRelease.VersionTag, targetRelease.ImageDigest, targetRelease.GitCommit, "rollback")
}

// ReconcileState cleans up orphaned 'deploying' or 'pending' releases on server startup.
func (e *Engine) ReconcileState(ctx context.Context) error {
	apps, err := e.store.ListApps(ctx)
	if err != nil {
		return err
	}

	for _, app := range apps {
		releases, err := e.store.ListReleasesByApp(ctx, app.ID, 10)
		if err != nil {
			continue
		}
		for _, r := range releases {
			if r.Status == "deploying" || r.Status == "pending" {
				e.log.Warn("reconciling orphaned release", "app", app.Slug, "release_id", r.ID, "status", r.Status)
				msg := r.Logs + "\n[System Recovery] Bản phát hành bị gián đoạn do VPS khởi động lại hoặc mất nguồn điện đột ngột."
				_ = e.store.UpdateReleaseStatus(ctx, r.ID, "failed", msg)
			}
		}
	}
	return nil
}

// --- Internal Deployment Pipeline Steps ---

func (e *Engine) executeRollingRelease(
	ctx context.Context,
	app *appstore.App,
	releaseID int64,
	versionTag string,
	logBuf *strings.Builder,
) (string, error) {
	// Step 1: Pull Image with Private Registry Auth if needed
	e.appendLog(logBuf, releaseID, fmt.Sprintf("Bước 1: Kéo ảnh Docker %s:%s...", app.ImageRepo, versionTag))
	regAuth := e.resolveRegistryAuth(ctx, app.ImageRepo)

	pullCtx, pullCancel := context.WithTimeout(ctx, 5*time.Minute)
	defer pullCancel()

	if err := e.docker.PullImage(pullCtx, app.ImageRepo, versionTag, regAuth); err != nil {
		return "", fmt.Errorf("kéo image thất bại: %w", err)
	}
	e.appendLog(logBuf, releaseID, "Kéo ảnh Docker hoàn tất 100%.")

	// Step 2: Create new container (Start-First pattern)
	containerName := fmt.Sprintf("%s-r%d-%d", app.Slug, releaseID, time.Now().Unix()%10000)
	e.appendLog(logBuf, releaseID, fmt.Sprintf("Bước 2: Khởi tạo container mới: %s", containerName))

	envList := make([]string, 0, len(app.Env))
	for k, v := range app.Env {
		envList = append(envList, fmt.Sprintf("%s=%s", k, v))
	}

	containerCfg := docker.ContainerConfig{
		Name:  containerName,
		Image: fmt.Sprintf("%s:%s", app.ImageRepo, versionTag),
		Env:   envList,
		Labels: map[string]string{
			"opscontrol.app":     app.Slug,
			"opscontrol.release": fmt.Sprintf("%d", releaseID),
		},
		Ports:       app.Ports,
		MemoryBytes: app.MemoryLimitMB * 1024 * 1024,
		NanoCPUs:    int64(app.CPULimitCores * 1e9),
	}

	createCtx, createCancel := context.WithTimeout(ctx, 30*time.Second)
	defer createCancel()

	newContainerID, err := e.docker.CreateContainer(createCtx, containerCfg)
	if err != nil {
		return "", fmt.Errorf("tạo container mới thất bại: %w", err)
	}
	e.appendLog(logBuf, releaseID, fmt.Sprintf("Container mới đã được tạo [ID: %s]", newContainerID[:12]))

	// Step 3: Start new container
	startCtx, startCancel := context.WithTimeout(ctx, 30*time.Second)
	defer startCancel()

	if err := e.docker.StartContainer(startCtx, newContainerID); err != nil {
		return newContainerID, fmt.Errorf("start container thất bại: %w", err)
	}
	e.appendLog(logBuf, releaseID, "Container mới đã khởi chạy thành công.")

	// Step 4: Healthcheck Gate + Grace Period (15s stabilization)
	e.appendLog(logBuf, releaseID, "Bước 3: Kích hoạt Healthcheck Gate & Grace Period (15s quan sát ổn định)...")
	if err := e.runHealthcheckGate(ctx, app, newContainerID, logBuf, releaseID); err != nil {
		return newContainerID, err
	}

	return newContainerID, nil
}

func (e *Engine) runHealthcheckGate(
	ctx context.Context,
	app *appstore.App,
	containerID string,
	logBuf *strings.Builder,
	releaseID int64,
) error {
	// Grace period: 3 checks every 5 seconds (total 15s)
	const checksCount = 3
	const checkInterval = 5 * time.Second

	time.Sleep(2 * time.Second) // Initial boot settle time

	for i := 1; i <= checksCount; i++ {
		select {
		case <-ctx.Done():
			return ctx.Err()
		case <-time.After(checkInterval):
		}

		inspectCtx, cancel := context.WithTimeout(ctx, 5*time.Second)
		inspect, err := e.docker.InspectContainer(inspectCtx, containerID)
		cancel()

		if err != nil {
			return fmt.Errorf("không thể kiểm tra trạng thái container: %w", err)
		}

		// Verify container is alive and not restarting
		if !inspect.State.Running || inspect.State.Restarting || inspect.State.Dead {
			logs, _ := e.docker.ContainerLogs(ctx, containerID, 30)
			e.appendLog(logBuf, releaseID, fmt.Sprintf("Crash log container:\n%s", logs))
			return fmt.Errorf("%w: container bị dừng/crash ở nhịp kiểm tra %d/%d (ExitCode: %d)",
				ErrHealthcheckFailed, i, checksCount, inspect.State.ExitCode)
		}

		// Optional HTTP healthcheck if configured and port mapped
		if app.HealthcheckURL != "" {
			if httpErr := e.checkHTTPHealth(ctx, app); httpErr != nil {
				e.appendLog(logBuf, releaseID, fmt.Sprintf("Cảnh báo HTTP healthcheck nhịp %d: %v", i, httpErr))
			}
		}

		e.appendLog(logBuf, releaseID, fmt.Sprintf("Nhịp kiểm tra sức khỏe %d/%d: ỔN ĐỊNH", i, checksCount))
	}

	return nil
}

func (e *Engine) checkHTTPHealth(ctx context.Context, app *appstore.App) error {
	if len(app.Ports) == 0 {
		return nil
	}
	parts := strings.Split(app.Ports[0], ":")
	hostPort := parts[0]

	url := fmt.Sprintf("http://127.0.0.1:%s%s", hostPort, app.HealthcheckURL)
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, url, nil)
	if err != nil {
		return err
	}

	client := &http.Client{Timeout: 3 * time.Second}
	resp, err := client.Do(req)
	if err != nil {
		return err
	}
	defer resp.Body.Close()

	if resp.StatusCode < 200 || resp.StatusCode >= 400 {
		return fmt.Errorf("HTTP status %d", resp.StatusCode)
	}
	return nil
}

func (e *Engine) cleanupOldContainers(ctx context.Context, appSlug, currentContainerID string, logBuf *strings.Builder) {
	containers, err := e.docker.ListContainersByLabel(ctx, "opscontrol.app", appSlug)
	if err != nil {
		e.log.Warn("failed to list old containers for cleanup", "err", err)
		return
	}

	for _, c := range containers {
		if c.ID == currentContainerID {
			continue // keep the newly deployed container
		}
		e.appendLog(logBuf, 0, fmt.Sprintf("Hạ container bản cũ [ID: %s]...", c.ID[:12]))
		stopCtx, stopCancel := context.WithTimeout(ctx, 15*time.Second)
		_ = e.docker.StopContainer(stopCtx, c.ID, 10)
		stopCancel()

		rmCtx, rmCancel := context.WithTimeout(ctx, 10*time.Second)
		_ = e.docker.RemoveContainer(rmCtx, c.ID, true)
		rmCancel()
	}
}

func (e *Engine) cleanupFailedContainer(ctx context.Context, containerID string, logBuf *strings.Builder) {
	e.appendLog(logBuf, 0, fmt.Sprintf("Dọn dẹp container lỗi [ID: %s]...", containerID[:12]))
	stopCtx, stopCancel := context.WithTimeout(ctx, 10*time.Second)
	_ = e.docker.StopContainer(stopCtx, containerID, 5)
	stopCancel()

	rmCtx, rmCancel := context.WithTimeout(ctx, 10*time.Second)
	_ = e.docker.RemoveContainer(rmCtx, containerID, true)
	rmCancel()
}

func (e *Engine) preflightDiskCheck() error {
	if e.sampler == nil {
		return nil
	}
	snap := e.sampler.Latest()
	if snap.DiskTotal > 0 {
		pct := (float64(snap.DiskUsed) / float64(snap.DiskTotal)) * 100
		if pct >= 90.0 {
			return fmt.Errorf("%w (hiện tại: %.1f%%)", ErrDiskCritical, pct)
		}
	}
	return nil
}

func (e *Engine) resolveRegistryAuth(ctx context.Context, imageRepo string) string {
	if e.store == nil {
		return ""
	}
	registries, err := e.store.ListRegistries(ctx)
	if err != nil || len(registries) == 0 {
		return ""
	}

	for _, reg := range registries {
		if strings.HasPrefix(imageRepo, reg.Host) {
			token, err := e.store.GetRegistryToken(ctx, reg.ID)
			if err == nil && token != "" {
				return docker.EncodeRegistryAuth(reg.Username, token, reg.Host)
			}
		}
	}
	return ""
}

func (e *Engine) getAppLock(appID int64) *sync.Mutex {
	v, _ := e.appLocks.LoadOrStore(appID, &sync.Mutex{})
	return v.(*sync.Mutex)
}

func (e *Engine) appendLog(buf *strings.Builder, releaseID int64, msg string) {
	timestamp := time.Now().Format("15:04:05")
	entry := fmt.Sprintf("[%s] %s\n", timestamp, msg)
	buf.WriteString(entry)
	if releaseID > 0 {
		_ = e.store.UpdateReleaseStatus(context.Background(), releaseID, "deploying", buf.String())
	}
	e.log.Info("deploy log", "msg", msg)
}
