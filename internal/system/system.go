// Package system reports host resource usage (CPU, memory, disk, load).
// Phase 0 reads /proc directly; Phase 2 adds Prometheus for history.
package system

import (
	"context"
	"os"
	"runtime"
	"sync"
	"time"
)

type Snapshot struct {
	Hostname    string    `json:"hostname"`
	OS          string    `json:"os"`
	Arch        string    `json:"arch"`
	CPUCores    int       `json:"cpuCores"`
	CPUPercent  float64   `json:"cpuPercent"`
	Load1       float64   `json:"load1"`
	Load5       float64   `json:"load5"`
	Load15      float64   `json:"load15"`
	MemTotal    uint64    `json:"memTotal"`
	MemUsed     uint64    `json:"memUsed"`
	DiskPath    string    `json:"diskPath"`
	DiskTotal   uint64    `json:"diskTotal"`
	DiskUsed    uint64    `json:"diskUsed"`
	UptimeSec   uint64    `json:"uptimeSec"`
	CollectedAt time.Time `json:"collectedAt"`
	Supported   bool      `json:"supported"`
}

// Sampler keeps the latest snapshot, refreshed on an interval, so API calls
// are cheap and CPU% is computed over a real time window.
type Sampler struct {
	diskPath string
	interval time.Duration

	mu   sync.RWMutex
	last Snapshot
	prev cpuTimes
}

func NewSampler(diskPath string, interval time.Duration) *Sampler {
	return &Sampler{diskPath: diskPath, interval: interval}
}

func (s *Sampler) Run(ctx context.Context) {
	s.sample()
	t := time.NewTicker(s.interval)
	defer t.Stop()
	for {
		select {
		case <-ctx.Done():
			return
		case <-t.C:
			s.sample()
		}
	}
}

func (s *Sampler) Latest() Snapshot {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return s.last
}

func (s *Sampler) sample() {
	host, _ := os.Hostname()
	snap := Snapshot{
		Hostname:    host,
		OS:          runtime.GOOS,
		Arch:        runtime.GOARCH,
		CPUCores:    runtime.NumCPU(),
		DiskPath:    s.diskPath,
		CollectedAt: time.Now().UTC(),
	}
	cur, ok := readCPUTimes()
	s.mu.Lock()
	defer s.mu.Unlock()
	if ok {
		snap.Supported = true
		snap.CPUPercent = cpuPercent(s.prev, cur)
		s.prev = cur
	}
	fillPlatform(&snap)
	s.last = snap
}

type cpuTimes struct {
	idle, total uint64
}

func cpuPercent(prev, cur cpuTimes) float64 {
	if prev.total == 0 || cur.total <= prev.total {
		return 0
	}
	dTotal := float64(cur.total - prev.total)
	dIdle := float64(cur.idle - prev.idle)
	p := (1 - dIdle/dTotal) * 100
	if p < 0 {
		return 0
	}
	if p > 100 {
		return 100
	}
	return p
}
