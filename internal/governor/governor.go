// Package governor monitors VPS resources and triggers proactive auto-pruning.
package governor

import (
	"context"
	"fmt"
	"log/slog"
	"sync"
	"time"

	"opscontrol/internal/auth"
	"opscontrol/internal/docker"
	"opscontrol/internal/system"
)

const (
	AutoPruneThresholdPercent = 85.0
	FastFailThresholdPercent  = 90.0
	CheckInterval             = 30 * time.Second
)

type Status struct {
	LastPruneTime    *time.Time `json:"lastPruneTime,omitempty"`
	LastPruneBytes   int64      `json:"lastPruneBytes"`
	AutoPruneActive  bool       `json:"autoPruneActive"`
	DiskUsagePercent float64    `json:"diskUsagePercent"`
	IsDiskWarning    bool       `json:"isDiskWarning"`
	IsDiskCritical   bool       `json:"isDiskCritical"`
}

type Governor struct {
	docker  *docker.Client
	sampler *system.Sampler
	auth    *auth.Store
	log     *slog.Logger

	mu                sync.RWMutex
	lastPruneTime     *time.Time
	lastPruneBytes    int64
	pruningInProgress bool
}

func New(dc *docker.Client, sampler *system.Sampler, authStore *auth.Store, log *slog.Logger) *Governor {
	return &Governor{
		docker:  dc,
		sampler: sampler,
		auth:    authStore,
		log:     log,
	}
}

// Run starts the background resource monitoring loop.
func (g *Governor) Run(ctx context.Context) {
	ticker := time.NewTicker(CheckInterval)
	defer ticker.Stop()

	for {
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
			g.checkAndPrune(ctx)
		}
	}
}

func (g *Governor) checkAndPrune(ctx context.Context) {
	snap := g.sampler.Latest()
	if snap.DiskTotal <= 0 {
		return
	}

	pct := (float64(snap.DiskUsed) / float64(snap.DiskTotal)) * 100

	if pct >= FastFailThresholdPercent {
		g.log.Warn("DISK USAGE CRITICAL", "pct", fmt.Sprintf("%.1f%%", pct))
		g.auth.Audit(ctx, nil, "governor.disk_critical", fmt.Sprintf("Disk usage reached critical level: %.1f%%", pct), "127.0.0.1")
	}

	if pct >= AutoPruneThresholdPercent {
		g.log.Warn("Disk usage exceeds auto-prune threshold, initiating cleanup", "pct", fmt.Sprintf("%.1f%%", pct))
		_, _ = g.PruneNow(ctx, "auto")
	}
}

// PruneNow runs a cleanup of dangling images, stopped containers and build cache.
func (g *Governor) PruneNow(ctx context.Context, source string) (*docker.PruneResult, error) {
	g.mu.Lock()
	if g.pruningInProgress {
		g.mu.Unlock()
		return nil, fmt.Errorf("prune operation is already in progress")
	}
	g.pruningInProgress = true
	g.mu.Unlock()

	defer func() {
		g.mu.Lock()
		g.pruningInProgress = false
		g.mu.Unlock()
	}()

	pruneCtx, cancel := context.WithTimeout(ctx, 3*time.Minute)
	defer cancel()

	res, err := g.docker.PruneAll(pruneCtx)
	if err != nil {
		g.log.Error("prune failed", "err", err)
		return nil, err
	}

	now := time.Now().UTC()
	g.mu.Lock()
	g.lastPruneTime = &now
	g.lastPruneBytes = res.SpaceReclaimed
	g.mu.Unlock()

	detail := fmt.Sprintf("Source: %s | Removed %d unused images, %d stopped containers | Reclaimed: %s",
		source, res.ImagesDeleted, res.ContainersDeleted, FormatBytes(res.SpaceReclaimed))

	g.auth.Audit(ctx, nil, "governor.prune", detail, "system")
	g.log.Info("prune completed", "reclaimed", FormatBytes(res.SpaceReclaimed), "images", res.ImagesDeleted)
	return res, nil
}

// Status returns current governance indicators.
func (g *Governor) Status() Status {
	g.mu.RLock()
	defer g.mu.RUnlock()

	snap := g.sampler.Latest()
	var pct float64
	if snap.DiskTotal > 0 {
		pct = (float64(snap.DiskUsed) / float64(snap.DiskTotal)) * 100
	}

	return Status{
		LastPruneTime:    g.lastPruneTime,
		LastPruneBytes:   g.lastPruneBytes,
		AutoPruneActive:  pct >= AutoPruneThresholdPercent,
		DiskUsagePercent: pct,
		IsDiskWarning:    pct >= AutoPruneThresholdPercent,
		IsDiskCritical:   pct >= FastFailThresholdPercent,
	}
}

func FormatBytes(n int64) string {
	if n <= 0 {
		return "0 B"
	}
	units := []string{"B", "KB", "MB", "GB", "TB"}
	f := float64(n)
	i := 0
	for f >= 1024 && i < len(units)-1 {
		f /= 1024
		i++
	}
	return fmt.Sprintf("%.1f %s", f, units[i])
}
