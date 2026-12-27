package metrics

import (
	"context"
	"errors"
	"io"
	"log/slog"
	"testing"
	"time"

	"opscontrol/internal/db"
	"opscontrol/internal/system"
)

func TestScaleIntAndPercent(t *testing.T) {
	if got := scaleInt(42.36, 10, 0, 1000); got != 424 {
		t.Fatalf("got %d, want 424", got)
	}
	if got := scaleInt(150, 10, 0, 1000); got != 1000 {
		t.Fatalf("expected clamp to 1000, got %d", got)
	}
	if got := scaleInt(-5, 10, 0, 1000); got != 0 {
		t.Fatalf("expected clamp to 0, got %d", got)
	}
	if got := percent(50, 0); got != 0 {
		t.Fatalf("expected 0 on zero total, got %f", got)
	}
	if got := round1(percent(512, 2048)); got != 25.0 {
		t.Fatalf("got %f, want 25.0", got)
	}
}

func TestInvalidRange(t *testing.T) {
	s := NewStore(nil, nil, nil, slog.New(slog.NewTextHandler(io.Discard, nil)))
	_, err := s.Query(context.Background(), "99d", time.Now().UTC())
	if !errors.Is(err, ErrInvalidRange) {
		t.Fatalf("got %v, want ErrInvalidRange", err)
	}
}

func TestRecordPruneAndBucketQuery(t *testing.T) {
	ctx := context.Background()
	conn, err := db.Open(ctx, t.TempDir())
	if err != nil {
		t.Skipf("sqlite cgo unavailable in this environment: %v", err)
	}
	t.Cleanup(func() { conn.Close() })

	s := NewStore(conn, nil, nil, slog.New(slog.NewTextHandler(io.Discard, nil)))
	base := time.Date(2026, 12, 27, 12, 0, 0, 0, time.UTC)

	snap := func(cpu float64, memUsed, memTotal, diskUsed, diskTotal uint64, load1 float64) system.Snapshot {
		return system.Snapshot{
			CPUPercent:  cpu,
			MemUsed:     memUsed * mib,
			MemTotal:    memTotal * mib,
			DiskUsed:    diskUsed * mib,
			DiskTotal:   diskTotal * mib,
			Load1:       load1,
			CollectedAt: base,
		}
	}

	// Row older than 72h must be pruned.
	if err := s.Record(ctx, base.Add(-73*time.Hour), snap(10, 500, 1000, 1000, 10000, 0.2), 1); err != nil {
		t.Fatalf("record expired: %v", err)
	}
	// Two rows inside the same 10m bucket (24h query averages them).
	if err := s.Record(ctx, base.Add(-20*time.Minute), snap(20, 400, 1000, 2000, 10000, 0.5), 2); err != nil {
		t.Fatalf("record p1: %v", err)
	}
	if err := s.Record(ctx, base.Add(-18*time.Minute), snap(40, 600, 1000, 2000, 10000, 1.5), 4); err != nil {
		t.Fatalf("record p2: %v", err)
	}

	deleted, err := s.Prune(ctx, base.Add(-RetentionDuration))
	if err != nil {
		t.Fatalf("prune: %v", err)
	}
	if deleted != 1 {
		t.Fatalf("deleted %d rows, want 1", deleted)
	}

	h1h, err := s.Query(ctx, "1h", base)
	if err != nil {
		t.Fatalf("query 1h: %v", err)
	}
	if len(h1h.Points) != 2 {
		t.Fatalf("1h points = %d, want 2", len(h1h.Points))
	}

	h24h, err := s.Query(ctx, "24h", base)
	if err != nil {
		t.Fatalf("query 24h: %v", err)
	}
	if len(h24h.Points) != 1 {
		t.Fatalf("24h bucket points = %d, want 1", len(h24h.Points))
	}
	pt := h24h.Points[0]
	if pt.CPUPercent != 30.0 || pt.MemPercent != 50.0 || pt.ContainersRunning != 3 {
		t.Fatalf("unexpected averaged point: %+v", pt)
	}
}
