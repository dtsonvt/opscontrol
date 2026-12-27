// Package appstore handles persistent storage and queries for registries,
// applications, and deployment releases.
package appstore

import (
	"context"
	"crypto/rand"
	"crypto/sha256"
	"crypto/subtle"
	"database/sql"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"regexp"
	"strings"
	"time"

	"opscontrol/internal/crypto"
)

var (
	ErrNotFound     = errors.New("appstore: entity not found")
	ErrConflict     = errors.New("appstore: name or slug already exists")
	ErrInvalidSlug  = errors.New("appstore: slug must only contain lowercase letters, numbers, and hyphens")
	ErrInvalidToken = errors.New("appstore: invalid deploy token")
)

var slugRegex = regexp.MustCompile(`^[a-z0-9]+(?:-[a-z0-9]+)*$`)

type Registry struct {
	ID        int64     `json:"id"`
	Name      string    `json:"name"`
	Host      string    `json:"host"`
	Username  string    `json:"username"`
	CreatedAt time.Time `json:"createdAt"`
}

type App struct {
	ID                int64             `json:"id"`
	Name              string            `json:"name"`
	Slug              string            `json:"slug"`
	ImageRepo         string            `json:"imageRepo"`
	CurrentTag        string            `json:"currentTag"`
	Ports             []string          `json:"ports"`
	Env               map[string]string `json:"env"`
	HealthcheckURL    string            `json:"healthcheckUrl"`
	MemoryLimitMB     int64             `json:"memoryLimitMb"`
	CPULimitCores     float64           `json:"cpuLimitCores"`
	WebhookSecretHash string            `json:"-"`
	CreatedAt         time.Time         `json:"createdAt"`
	UpdatedAt         time.Time         `json:"updatedAt"`
}

type Release struct {
	ID          int64      `json:"id"`
	AppID       int64      `json:"appId"`
	VersionTag  string     `json:"versionTag"`
	ImageDigest string     `json:"imageDigest"`
	GitCommit   string     `json:"gitCommit"`
	TriggeredBy string     `json:"triggeredBy"`
	Status      string     `json:"status"`
	Logs        string     `json:"logs"`
	StartedAt   time.Time  `json:"startedAt"`
	FinishedAt  *time.Time `json:"finishedAt,omitempty"`
}

type Store struct {
	db     *sql.DB
	encKey []byte
}

func New(db *sql.DB, encKey []byte) *Store {
	return &Store{db: db, encKey: encKey}
}

// EnsureEncryptionKey loads the 32-byte encryption key from settings table
// or generates a new one securely with crypto/rand.
func EnsureEncryptionKey(ctx context.Context, db *sql.DB, configuredKey string) ([]byte, error) {
	if configuredKey != "" {
		keyBytes, err := base64.StdEncoding.DecodeString(configuredKey)
		if err == nil && len(keyBytes) == 32 {
			return keyBytes, nil
		}
		if len(configuredKey) == 32 {
			return []byte(configuredKey), nil
		}
	}

	var stored string
	err := db.QueryRowContext(ctx, `SELECT value FROM settings WHERE key = 'encryption_key'`).Scan(&stored)
	if err == nil {
		k, decodeErr := base64.StdEncoding.DecodeString(stored)
		if decodeErr == nil && len(k) == 32 {
			return k, nil
		}
	} else if !errors.Is(err, sql.ErrNoRows) {
		return nil, fmt.Errorf("read encryption key: %w", err)
	}

	newKey, err := crypto.GenerateRandomKey()
	if err != nil {
		return nil, fmt.Errorf("generate key: %w", err)
	}
	encoded := base64.StdEncoding.EncodeToString(newKey)
	_, err = db.ExecContext(ctx,
		`INSERT INTO settings(key, value) VALUES('encryption_key', ?)
		 ON CONFLICT(key) DO UPDATE SET value=excluded.value`, encoded)
	if err != nil {
		return nil, fmt.Errorf("store encryption key: %w", err)
	}
	return newKey, nil
}

// --- Registry operations ---

func (s *Store) CreateRegistry(ctx context.Context, name, host, username, token string) (*Registry, error) {
	tokenEnc, err := crypto.Encrypt(s.encKey, token)
	if err != nil {
		return nil, fmt.Errorf("encrypt registry token: %w", err)
	}

	res, err := s.db.ExecContext(ctx,
		`INSERT INTO registries(name, host, username, token_enc) VALUES (?, ?, ?, ?)`,
		strings.TrimSpace(name), strings.TrimSpace(host), strings.TrimSpace(username), tokenEnc)
	if err != nil {
		if strings.Contains(err.Error(), "UNIQUE") {
			return nil, ErrConflict
		}
		return nil, err
	}

	id, err := res.LastInsertId()
	if err != nil {
		return nil, err
	}
	return s.GetRegistryByID(ctx, id)
}

func (s *Store) ListRegistries(ctx context.Context) ([]Registry, error) {
	rows, err := s.db.QueryContext(ctx,
		`SELECT id, name, host, username, created_at FROM registries ORDER BY name ASC`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var list []Registry
	for rows.Next() {
		var r Registry
		if err := rows.Scan(&r.ID, &r.Name, &r.Host, &r.Username, &r.CreatedAt); err != nil {
			return nil, err
		}
		list = append(list, r)
	}
	if list == nil {
		list = []Registry{}
	}
	return list, rows.Err()
}

func (s *Store) GetRegistryByID(ctx context.Context, id int64) (*Registry, error) {
	var r Registry
	err := s.db.QueryRowContext(ctx,
		`SELECT id, name, host, username, created_at FROM registries WHERE id = ?`, id).
		Scan(&r.ID, &r.Name, &r.Host, &r.Username, &r.CreatedAt)
	if errors.Is(err, sql.ErrNoRows) {
		return nil, ErrNotFound
	}
	if err != nil {
		return nil, err
	}
	return &r, nil
}

func (s *Store) GetRegistryToken(ctx context.Context, id int64) (string, error) {
	var tokenEnc string
	err := s.db.QueryRowContext(ctx,
		`SELECT token_enc FROM registries WHERE id = ?`, id).Scan(&tokenEnc)
	if errors.Is(err, sql.ErrNoRows) {
		return "", ErrNotFound
	}
	if err != nil {
		return "", err
	}
	return crypto.Decrypt(s.encKey, tokenEnc)
}

func (s *Store) DeleteRegistry(ctx context.Context, id int64) error {
	res, err := s.db.ExecContext(ctx, `DELETE FROM registries WHERE id = ?`, id)
	if err != nil {
		return err
	}
	aff, err := res.RowsAffected()
	if err != nil {
		return err
	}
	if aff == 0 {
		return ErrNotFound
	}
	return nil
}

// --- App operations ---

type CreateAppInput struct {
	Name           string            `json:"name"`
	Slug           string            `json:"slug"`
	ImageRepo      string            `json:"imageRepo"`
	CurrentTag     string            `json:"currentTag"`
	Ports          []string          `json:"ports"`
	Env            map[string]string `json:"env"`
	HealthcheckURL string            `json:"healthcheckUrl"`
	MemoryLimitMB  int64             `json:"memoryLimitMb"`
	CPULimitCores  float64           `json:"cpuLimitCores"`
}

func (s *Store) CreateApp(ctx context.Context, in CreateAppInput) (*App, string, error) {
	slug := strings.TrimSpace(strings.ToLower(in.Slug))
	if slug == "" {
		slug = generateSlug(in.Name)
	}
	if !slugRegex.MatchString(slug) {
		return nil, "", ErrInvalidSlug
	}

	rawToken, tokenHash, err := generateDeployToken()
	if err != nil {
		return nil, "", err
	}

	portsJSON, err := json.Marshal(in.Ports)
	if err != nil {
		return nil, "", fmt.Errorf("marshal ports: %w", err)
	}

	envJSON, err := json.Marshal(in.Env)
	if err != nil {
		return nil, "", fmt.Errorf("marshal env: %w", err)
	}

	mem := in.MemoryLimitMB
	if mem <= 0 {
		mem = 256
	}
	cpu := in.CPULimitCores
	if cpu <= 0 {
		cpu = 0.5
	}

	res, err := s.db.ExecContext(ctx, `
		INSERT INTO apps (
			name, slug, image_repo, current_tag, ports_json, env_json,
			healthcheck_url, memory_limit_mb, cpu_limit_cores, webhook_secret_hash
		) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
		strings.TrimSpace(in.Name), slug, strings.TrimSpace(in.ImageRepo),
		strings.TrimSpace(in.CurrentTag), string(portsJSON), string(envJSON),
		strings.TrimSpace(in.HealthcheckURL), mem, cpu, tokenHash)
	if err != nil {
		if strings.Contains(err.Error(), "UNIQUE") {
			return nil, "", ErrConflict
		}
		return nil, "", err
	}

	id, err := res.LastInsertId()
	if err != nil {
		return nil, "", err
	}

	app, err := s.GetAppByID(ctx, id)
	if err != nil {
		return nil, "", err
	}
	return app, rawToken, nil
}

func (s *Store) ListApps(ctx context.Context) ([]App, error) {
	rows, err := s.db.QueryContext(ctx, `
		SELECT id, name, slug, image_repo, current_tag, ports_json, env_json,
		       healthcheck_url, memory_limit_mb, cpu_limit_cores, created_at, updated_at
		FROM apps ORDER BY name ASC`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var apps []App
	for rows.Next() {
		var a App
		var portsStr, envStr string
		err := rows.Scan(
			&a.ID, &a.Name, &a.Slug, &a.ImageRepo, &a.CurrentTag,
			&portsStr, &envStr, &a.HealthcheckURL, &a.MemoryLimitMB,
			&a.CPULimitCores, &a.CreatedAt, &a.UpdatedAt,
		)
		if err != nil {
			return nil, err
		}
		_ = json.Unmarshal([]byte(portsStr), &a.Ports)
		_ = json.Unmarshal([]byte(envStr), &a.Env)
		if a.Ports == nil {
			a.Ports = []string{}
		}
		if a.Env == nil {
			a.Env = map[string]string{}
		}
		apps = append(apps, a)
	}
	if apps == nil {
		apps = []App{}
	}
	return apps, rows.Err()
}

func (s *Store) GetAppByID(ctx context.Context, id int64) (*App, error) {
	var a App
	var portsStr, envStr string
	err := s.db.QueryRowContext(ctx, `
		SELECT id, name, slug, image_repo, current_tag, ports_json, env_json,
		       healthcheck_url, memory_limit_mb, cpu_limit_cores, webhook_secret_hash,
		       created_at, updated_at
		FROM apps WHERE id = ?`, id).
		Scan(
			&a.ID, &a.Name, &a.Slug, &a.ImageRepo, &a.CurrentTag,
			&portsStr, &envStr, &a.HealthcheckURL, &a.MemoryLimitMB,
			&a.CPULimitCores, &a.WebhookSecretHash, &a.CreatedAt, &a.UpdatedAt,
		)
	if errors.Is(err, sql.ErrNoRows) {
		return nil, ErrNotFound
	}
	if err != nil {
		return nil, err
	}
	_ = json.Unmarshal([]byte(portsStr), &a.Ports)
	_ = json.Unmarshal([]byte(envStr), &a.Env)
	if a.Ports == nil {
		a.Ports = []string{}
	}
	if a.Env == nil {
		a.Env = map[string]string{}
	}
	return &a, nil
}

func (s *Store) GetAppBySlug(ctx context.Context, slug string) (*App, error) {
	var a App
	var portsStr, envStr string
	err := s.db.QueryRowContext(ctx, `
		SELECT id, name, slug, image_repo, current_tag, ports_json, env_json,
		       healthcheck_url, memory_limit_mb, cpu_limit_cores, webhook_secret_hash,
		       created_at, updated_at
		FROM apps WHERE slug = ?`, strings.ToLower(strings.TrimSpace(slug))).
		Scan(
			&a.ID, &a.Name, &a.Slug, &a.ImageRepo, &a.CurrentTag,
			&portsStr, &envStr, &a.HealthcheckURL, &a.MemoryLimitMB,
			&a.CPULimitCores, &a.WebhookSecretHash, &a.CreatedAt, &a.UpdatedAt,
		)
	if errors.Is(err, sql.ErrNoRows) {
		return nil, ErrNotFound
	}
	if err != nil {
		return nil, err
	}
	_ = json.Unmarshal([]byte(portsStr), &a.Ports)
	_ = json.Unmarshal([]byte(envStr), &a.Env)
	if a.Ports == nil {
		a.Ports = []string{}
	}
	if a.Env == nil {
		a.Env = map[string]string{}
	}
	return &a, nil
}

type UpdateAppInput struct {
	Name           string            `json:"name"`
	ImageRepo      string            `json:"imageRepo"`
	CurrentTag     string            `json:"currentTag"`
	Ports          []string          `json:"ports"`
	Env            map[string]string `json:"env"`
	HealthcheckURL string            `json:"healthcheckUrl"`
	MemoryLimitMB  int64             `json:"memoryLimitMb"`
	CPULimitCores  float64           `json:"cpuLimitCores"`
}

func (s *Store) UpdateApp(ctx context.Context, id int64, in UpdateAppInput) (*App, error) {
	portsJSON, err := json.Marshal(in.Ports)
	if err != nil {
		return nil, fmt.Errorf("marshal ports: %w", err)
	}

	envJSON, err := json.Marshal(in.Env)
	if err != nil {
		return nil, fmt.Errorf("marshal env: %w", err)
	}

	res, err := s.db.ExecContext(ctx, `
		UPDATE apps SET
			name = ?, image_repo = ?, current_tag = ?,
			ports_json = ?, env_json = ?, healthcheck_url = ?,
			memory_limit_mb = ?, cpu_limit_cores = ?, updated_at = CURRENT_TIMESTAMP
		WHERE id = ?`,
		strings.TrimSpace(in.Name), strings.TrimSpace(in.ImageRepo), strings.TrimSpace(in.CurrentTag),
		string(portsJSON), string(envJSON), strings.TrimSpace(in.HealthcheckURL),
		in.MemoryLimitMB, in.CPULimitCores, id)
	if err != nil {
		return nil, err
	}
	aff, err := res.RowsAffected()
	if err != nil {
		return nil, err
	}
	if aff == 0 {
		return nil, ErrNotFound
	}
	return s.GetAppByID(ctx, id)
}

func (s *Store) DeleteApp(ctx context.Context, id int64) error {
	res, err := s.db.ExecContext(ctx, `DELETE FROM apps WHERE id = ?`, id)
	if err != nil {
		return err
	}
	aff, err := res.RowsAffected()
	if err != nil {
		return err
	}
	if aff == 0 {
		return ErrNotFound
	}
	return nil
}

func (s *Store) ResetWebhookToken(ctx context.Context, id int64) (string, error) {
	rawToken, tokenHash, err := generateDeployToken()
	if err != nil {
		return "", err
	}

	res, err := s.db.ExecContext(ctx,
		`UPDATE apps SET webhook_secret_hash = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
		tokenHash, id)
	if err != nil {
		return "", err
	}
	aff, err := res.RowsAffected()
	if err != nil {
		return "", err
	}
	if aff == 0 {
		return "", ErrNotFound
	}
	return rawToken, nil
}

// VerifyWebhookToken verifies the token using ConstantTimeCompare against the app's hash.
func (s *Store) VerifyWebhookToken(app *App, token string) bool {
	sum := sha256.Sum256([]byte(strings.TrimSpace(token)))
	candidateHash := hex.EncodeToString(sum[:])
	return subtle.ConstantTimeCompare([]byte(candidateHash), []byte(app.WebhookSecretHash)) == 1
}

// --- Releases ---

func (s *Store) CreateRelease(ctx context.Context, appID int64, versionTag, imageDigest, gitCommit, triggeredBy string) (*Release, error) {
	res, err := s.db.ExecContext(ctx, `
		INSERT INTO releases (app_id, version_tag, image_digest, git_commit, triggered_by, status)
		VALUES (?, ?, ?, ?, ?, 'pending')`,
		appID, strings.TrimSpace(versionTag), strings.TrimSpace(imageDigest),
		strings.TrimSpace(gitCommit), strings.TrimSpace(triggeredBy))
	if err != nil {
		return nil, err
	}
	id, err := res.LastInsertId()
	if err != nil {
		return nil, err
	}
	return s.GetReleaseByID(ctx, id)
}

func (s *Store) GetReleaseByID(ctx context.Context, id int64) (*Release, error) {
	var r Release
	err := s.db.QueryRowContext(ctx, `
		SELECT id, app_id, version_tag, image_digest, git_commit, triggered_by, status, logs, started_at, finished_at
		FROM releases WHERE id = ?`, id).
		Scan(&r.ID, &r.AppID, &r.VersionTag, &r.ImageDigest, &r.GitCommit, &r.TriggeredBy, &r.Status, &r.Logs, &r.StartedAt, &r.FinishedAt)
	if errors.Is(err, sql.ErrNoRows) {
		return nil, ErrNotFound
	}
	if err != nil {
		return nil, err
	}
	return &r, nil
}

func (s *Store) UpdateReleaseStatus(ctx context.Context, id int64, status, logs string) error {
	var finishedAt *time.Time
	if status == "healthy" || status == "failed" || status == "rolled_back" {
		now := time.Now().UTC()
		finishedAt = &now
	}

	_, err := s.db.ExecContext(ctx, `
		UPDATE releases SET status = ?, logs = ?, finished_at = ? WHERE id = ?`,
		status, logs, finishedAt, id)
	return err
}

func (s *Store) ListReleasesByApp(ctx context.Context, appID int64, limit int) ([]Release, error) {
	if limit <= 0 || limit > 100 {
		limit = 20
	}
	rows, err := s.db.QueryContext(ctx, `
		SELECT id, app_id, version_tag, image_digest, git_commit, triggered_by, status, logs, started_at, finished_at
		FROM releases WHERE app_id = ? ORDER BY id DESC LIMIT ?`, appID, limit)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var list []Release
	for rows.Next() {
		var r Release
		err := rows.Scan(&r.ID, &r.AppID, &r.VersionTag, &r.ImageDigest, &r.GitCommit, &r.TriggeredBy, &r.Status, &r.Logs, &r.StartedAt, &r.FinishedAt)
		if err != nil {
			return nil, err
		}
		list = append(list, r)
	}
	if list == nil {
		list = []Release{}
	}
	return list, rows.Err()
}

type ReleaseWithApp struct {
	Release
	AppName string `json:"appName"`
	AppSlug string `json:"appSlug"`
}

func (s *Store) ListAllReleases(ctx context.Context, limit int) ([]ReleaseWithApp, error) {
	if limit <= 0 || limit > 100 {
		limit = 50
	}
	rows, err := s.db.QueryContext(ctx, `
		SELECT r.id, r.app_id, r.version_tag, r.image_digest, r.git_commit,
		       r.triggered_by, r.status, r.logs, r.started_at, r.finished_at,
		       a.name, a.slug
		FROM releases r
		JOIN apps a ON a.id = r.app_id
		ORDER BY r.id DESC LIMIT ?`, limit)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var list []ReleaseWithApp
	for rows.Next() {
		var r ReleaseWithApp
		err := rows.Scan(
			&r.ID, &r.AppID, &r.VersionTag, &r.ImageDigest, &r.GitCommit,
			&r.TriggeredBy, &r.Status, &r.Logs, &r.StartedAt, &r.FinishedAt,
			&r.AppName, &r.AppSlug,
		)
		if err != nil {
			return nil, err
		}
		list = append(list, r)
	}
	if list == nil {
		list = []ReleaseWithApp{}
	}
	return list, rows.Err()
}

// --- helpers ---

func generateDeployToken() (raw string, hash string, err error) {
	b := make([]byte, 32)
	if _, err := rand.Read(b); err != nil {
		return "", "", fmt.Errorf("generate deploy token: %w", err)
	}
	raw = "oc_dep_" + base64.RawURLEncoding.EncodeToString(b)
	sum := sha256.Sum256([]byte(raw))
	hash = hex.EncodeToString(sum[:])
	return raw, hash, nil
}

func generateSlug(name string) string {
	s := strings.ToLower(strings.TrimSpace(name))
	s = regexp.MustCompile(`[^a-z0-9]+`).ReplaceAllString(s, "-")
	s = strings.Trim(s, "-")
	if s == "" {
		s = "app"
	}
	return s
}
