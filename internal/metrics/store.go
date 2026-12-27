// Package metrics persists compact host resource snapshots in SQLite with
// bounded 72-hour retention and bucketed queries for dashboard charts.
package metrics

import (
	"context"
	"database/sql"
	"errors"
	"log/slog"
	"math"
	"time"

	"opscontrol/internal/docker"
	"opscontrol/internal/system"
)

const (
	SampleInterval    = 60 * time.Second
	PruneInterval     = time.Hour
	RetentionDuration = 72 * time.Hour
	mib               = 1024 * 1024
)

// ErrInvalidRange is returned when a caller requests an unsupported history range.
var ErrInvalidRange = errors.New("metrics: invalid range (allowed: 1h, 6h, 24h, 3d)")

type rangeSpec struct {
	duration   time.Duration
	bucketSecs int64
}

var allowedRanges = map[string]rangeSpec{
	"1h":  {duration: time.Hour, bucketSecs: 60},
	"6h":  {duration: 6 * time.Hour, bucketSecs: 120},
	"24h": {duration: 24 * time.Hour, bucketSecs: 600},
	"3d":  {duration: 72 * time.Hour, bucketSecs: 1800},
}

// Point is a single (possibly bucket-averaged) sample returned to the UI.
type Point struct {
	Timestamp         int64   `json:"ts"`
	CPUPercent        float64 `json:"cpuPercent"`
	MemPercent        float64 `json:"memPercent"`
	DiskPercent       float64 `json:"diskPercent"`
	Load1             float64 `json:"load1"`
	MemUsedMB         int64   `json:"memUsedMb"`
	DiskUsedMB        int64   `json:"diskUsedMb"`
	ContainersRunning int     `json:"containersRunning"`
}

// History wraps query results with metadata for the chart header.
type History struct {
	Range             string  `json:"range"`
	BucketSeconds     int64   `json:"bucketSeconds"`
	RetentionHours    int     `json:"retentionHours"`
	SampleIntervalSec int     `json:"sampleIntervalSec"`
	Points            []Point `json:"points"`
}

type Store struct {
	db      *sql.DB
	sampler *system.Sampler
	docker  *docker.Client
	log     *slog.Logger
}

func NewStore(db *sql.DB, sampler *system.Sampler, dc *docker.Client, log *slog.Logger) *Store {
	return &Store{db: db, sampler: sampler, docker: dc, log: log}
}

// Run records one sample per minute and prunes expired rows every hour.
func (s *Store) Run(ctx context.Context) {
	// Prune stale rows immediately on startup in case the host was offline.
	s.pruneAndLog(ctx, time.Now().UTC())

	sampleTicker := time.NewTicker(SampleInterval)
	defer sampleTicker.Stop()

	pruneTicker := time.NewTicker(PruneInterval)
	defer pruneTicker.Stop()

	for {
		select {
		case <-ctx.Done():
			return
		case now := <-sampleTicker.C:
			s.capture(ctx, now.UTC())
		case now := <-pruneTicker.C:
			s.pruneAndLog(ctx, now.UTC())
		}
	}
}

func (s *Store) capture(ctx context.Context, now time.Time) {
	if s.sampler == nil {
		return
	}
	snap := s.sampler.Latest()
	if snap.CollectedAt.IsZero() {
		return
	}
	running := s.runningContainers(ctx)
	if err := s.Record(ctx, now, snap, running); err != nil && s.log != nil {
		s.log.Warn("record resource metric failed", "err", err)
	}
}

func (s *Store) runningContainers(ctx context.Context) int {
	if s.docker == nil {
		return 0
	}
	dCtx, cancel := context.WithTimeout(ctx, 2*time.Second)
	defer cancel()
	info, err := s.docker.Info(dCtx)
	if err != nil || info == nil {
		return 0
	}
	return info.ContainersRunning
}

// Record stores one compact host metric row keyed by Unix epoch seconds.
func (s *Store) Record(ctx context.Context, at time.Time, snap system.Snapshot, containersRunning int) error {
	memPct := percent(snap.MemUsed, snap.MemTotal)
	diskPct := percent(snap.DiskUsed, snap.DiskTotal)
	_, err := s.db.ExecContext(ctx, `
		INSERT INTO resource_metrics (
			recorded_at, cpu_x10, mem_x10, disk_x10, load1_x100,
			mem_used_mb, disk_used_mb, containers_running
		) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
		ON CONFLICT(recorded_at) DO UPDATE SET
			cpu_x10 = excluded.cpu_x10,
			mem_x10 = excluded.mem_x10,
			disk_x10 = excluded.disk_x10,
			load1_x100 = excluded.load1_x100,
			mem_used_mb = excluded.mem_used_mb,
			disk_used_mb = excluded.disk_used_mb,
			containers_running = excluded.containers_running`,
		at.UTC().Unix(),
		scaleInt(snap.CPUPercent, 10, 0, 1000),
		scaleInt(memPct, 10, 0, 1000),
		scaleInt(diskPct, 10, 0, 1000),
		scaleInt(snap.Load1, 100, 0, 1_000_000),
		int64(snap.MemUsed/mib),
		int64(snap.DiskUsed/mib),
		containersRunning,
	)
	return err
}

func (s *Store) pruneAndLog(ctx context.Context, now time.Time) {
	deleted, err := s.Prune(ctx, now.Add(-RetentionDuration))
	if err != nil {
		if s.log != nil {
			s.log.Warn("prune resource metrics failed", "err", err)
		}
		return
	}
	if deleted > 0 && s.log != nil {
		s.log.Info("pruned expired resource metrics", "deleted", deleted)
	}
}

// Prune removes rows strictly older than cutoff and runs passive SQLite housekeeping
// when rows were deleted so pages and WAL space stay bounded.
func (s *Store) Prune(ctx context.Context, cutoff time.Time) (int64, error) {
	res, err := s.db.ExecContext(ctx, `DELETE FROM resource_metrics WHERE recorded_at < ?`, cutoff.UTC().Unix())
	if err != nil {
		return 0, err
	}
	deleted, err := res.RowsAffected()
	if err != nil {
		return 0, err
	}
	if deleted > 0 {
		// Passive checkpoint never blocks concurrent readers; optimize updates planner stats.
		_, _ = s.db.ExecContext(ctx, `PRAGMA optimize`)
		_, _ = s.db.ExecContext(ctx, `PRAGMA wal_checkpoint(PASSIVE)`)
	}
	return deleted, nil
}

// Query returns bucket-averaged resource samples for the requested range.
func (s *Store) Query(ctx context.Context, rng string, now time.Time) (*History, error) {
	spec, ok := allowedRanges[rng]
	if !ok {
		return nil, ErrInvalidRange
	}
	since := now.UTC().Add(-spec.duration).Unix()
	rows, err := s.db.QueryContext(ctx, `
		SELECT
			(recorded_at / ?) * ? AS bucket_ts,
			AVG(cpu_x10),
			AVG(mem_x10),
			AVG(disk_x10),
			AVG(load1_x100),
			AVG(mem_used_mb),
			AVG(disk_used_mb),
			AVG(containers_running)
		FROM resource_metrics
		WHERE recorded_at >= ?
		GROUP BY bucket_ts
		ORDER BY bucket_ts ASC`,
		spec.bucketSecs, spec.bucketSecs, since,
	)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	points := make([]Point, 0)
	for rows.Next() {
		var (
			ts         int64
			cpuX10     float64
			memX10     float64
			diskX10    float64
			load1X100  float64
			memUsedMB  float64
			diskUsedMB float64
			containers float64
		)
		if err := rows.Scan(&ts, &cpuX10, &memX10, &diskX10, &load1X100, &memUsedMB, &diskUsedMB, &containers); err != nil {
			return nil, err
		}
		points = append(points, Point{
			Timestamp:         ts,
			CPUPercent:        round1(cpuX10 / 10),
			MemPercent:        round1(memX10 / 10),
			DiskPercent:       round1(diskX10 / 10),
			Load1:             math.Round(load1X100) / 100,
			MemUsedMB:         int64(math.Round(memUsedMB)),
			DiskUsedMB:        int64(math.Round(diskUsedMB)),
			ContainersRunning: int(math.Round(containers)),
		})
	}
	if err := rows.Err(); err != nil {
		return nil, err
	}
	return &History{
		Range:             rng,
		BucketSeconds:     spec.bucketSecs,
		RetentionHours:    int(RetentionDuration / time.Hour),
		SampleIntervalSec: int(SampleInterval / time.Second),
		Points:            points,
	}, nil
}

func percent(used, total uint64) float64 {
	if total == 0 {
		return 0
	}
	return (float64(used) / float64(total)) * 100
}

func scaleInt(val, factor float64, minVal, maxVal int64) int64 {
	scaled := int64(math.Round(val * factor))
	if scaled < minVal {
		return minVal
	}
	if scaled > maxVal {
		return maxVal
	}
	return scaled
}

func round1(v float64) float64 {
	return math.Round(v*10) / 10
}
