-- Phase 1/2: registries, apps, releases.

CREATE TABLE registries (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    name       TEXT    NOT NULL UNIQUE,
    host       TEXT    NOT NULL,
    username   TEXT    NOT NULL,
    token_enc  TEXT    NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE apps (
    id                  INTEGER PRIMARY KEY AUTOINCREMENT,
    name                TEXT    NOT NULL,
    slug                TEXT    NOT NULL UNIQUE,
    image_repo          TEXT    NOT NULL,
    current_tag         TEXT    NOT NULL DEFAULT '',
    ports_json          TEXT    NOT NULL DEFAULT '[]',
    env_json            TEXT    NOT NULL DEFAULT '{}',
    healthcheck_url     TEXT    NOT NULL DEFAULT '',
    memory_limit_mb     INTEGER NOT NULL DEFAULT 256,
    cpu_limit_cores     REAL    NOT NULL DEFAULT 0.5,
    webhook_secret_hash TEXT    NOT NULL,
    created_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_apps_slug ON apps(slug);

CREATE TABLE releases (
    id           INTEGER  PRIMARY KEY AUTOINCREMENT,
    app_id       INTEGER  NOT NULL REFERENCES apps(id) ON DELETE CASCADE,
    version_tag  TEXT     NOT NULL,
    image_digest TEXT     NOT NULL DEFAULT '',
    git_commit   TEXT     NOT NULL DEFAULT '',
    triggered_by TEXT     NOT NULL DEFAULT 'manual' CHECK (triggered_by IN ('webhook', 'manual', 'rollback')),
    status       TEXT     NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'deploying', 'healthy', 'failed', 'rolled_back')),
    logs         TEXT     NOT NULL DEFAULT '',
    started_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    finished_at  DATETIME
);
CREATE INDEX idx_releases_app ON releases(app_id);
CREATE INDEX idx_releases_status ON releases(status);

