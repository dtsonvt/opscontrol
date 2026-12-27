// Package config loads runtime settings from environment variables.
// Only bootstrap settings live here; everything else is configured on the UI
// and stored in SQLite.
package config

import (
	"os"
	"strconv"
	"time"
)

type Config struct {
	// Addr is the HTTP listen address, e.g. ":8080".
	Addr string
	// DataDir holds the SQLite database and other state.
	DataDir string
	// DockerHost is the Docker Engine endpoint (unix socket or tcp).
	DockerHost string
	// SecureCookies sets the Secure flag on session cookies (true behind HTTPS).
	SecureCookies bool
	// SessionTTL is how long a login session stays valid.
	SessionTTL time.Duration
	// DevCORSOrigin allows the Vite dev server to call the API during development.
	DevCORSOrigin string
	// TrustProxy reads the client IP from X-Forwarded-For (set when behind Traefik).
	TrustProxy bool
	// DiskPath is the filesystem whose usage the dashboard reports.
	DiskPath string
	// EncryptionKey optionally provides the 32-byte master key (base64) for data encryption.
	EncryptionKey string
	// WatchtowerURL points to the internal Watchtower HTTP API (e.g. "http://watchtower:8080").
	WatchtowerURL string
	// WatchtowerToken is the bearer token for Watchtower's HTTP API update endpoint.
	WatchtowerToken string
}

func Load() Config {
	return Config{
		Addr:            env("OC_ADDR", ":8080"),
		DataDir:         env("OC_DATA_DIR", "./data"),
		DockerHost:      env("OC_DOCKER_HOST", "unix:///var/run/docker.sock"),
		SecureCookies:   envBool("OC_SECURE_COOKIES", false),
		SessionTTL:      envDuration("OC_SESSION_TTL", 7*24*time.Hour),
		DevCORSOrigin:   env("OC_DEV_CORS_ORIGIN", ""),
		TrustProxy:      envBool("OC_TRUST_PROXY", false),
		DiskPath:        env("OC_DISK_PATH", "/"),
		EncryptionKey:   env("OC_ENCRYPTION_KEY", ""),
		WatchtowerURL:   env("OC_WATCHTOWER_URL", ""),
		WatchtowerToken: env("OC_WATCHTOWER_TOKEN", ""),
	}
}

func env(key, def string) string {
	if v, ok := os.LookupEnv(key); ok && v != "" {
		return v
	}
	return def
}

func envBool(key string, def bool) bool {
	v, ok := os.LookupEnv(key)
	if !ok {
		return def
	}
	b, err := strconv.ParseBool(v)
	if err != nil {
		return def
	}
	return b
}

func envDuration(key string, def time.Duration) time.Duration {
	v, ok := os.LookupEnv(key)
	if !ok {
		return def
	}
	d, err := time.ParseDuration(v)
	if err != nil {
		return def
	}
	return d
}
