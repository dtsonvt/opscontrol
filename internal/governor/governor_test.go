package governor

import (
	"testing"
)

func TestFormatBytes(t *testing.T) {
	cases := []struct {
		bytes int64
		want  string
	}{
		{0, "0 B"},
		{1024, "1.0 KB"},
		{1048576, "1.0 MB"},
		{1073741824, "1.0 GB"},
		{268435456, "256.0 MB"},
	}

	for _, c := range cases {
		got := FormatBytes(c.bytes)
		if got != c.want {
			t.Errorf("FormatBytes(%d) = %q, want %q", c.bytes, got, c.want)
		}
	}
}

func TestThresholds(t *testing.T) {
	if AutoPruneThresholdPercent != 85.0 {
		t.Fatalf("AutoPruneThresholdPercent should be 85.0, got %f", AutoPruneThresholdPercent)
	}
	if FastFailThresholdPercent != 90.0 {
		t.Fatalf("FastFailThresholdPercent should be 90.0, got %f", FastFailThresholdPercent)
	}
}
