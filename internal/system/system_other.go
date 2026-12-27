//go:build !linux

package system

// Non-Linux builds (e.g. running the binary on a Windows/macOS laptop during
// development) report only static info; the VPS target is always Linux.

func readCPUTimes() (cpuTimes, bool) { return cpuTimes{}, false }

func fillPlatform(*Snapshot) {}
