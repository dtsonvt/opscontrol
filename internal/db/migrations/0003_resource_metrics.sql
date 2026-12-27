-- Compact 3-day host resource history for Overview charts.
-- Uses INTEGER Unix epoch seconds as the clustered PRIMARY KEY (no extra id or
-- secondary index needed) and scaled integer metrics for minimal SQLite footprint
-- (~20-25 bytes/row; 4,320 rows for 72h @ 1m interval is well under 1 MB).

CREATE TABLE resource_metrics (
    recorded_at        INTEGER PRIMARY KEY,
    cpu_x10            INTEGER NOT NULL,
    mem_x10            INTEGER NOT NULL,
    disk_x10           INTEGER NOT NULL,
    load1_x100         INTEGER NOT NULL,
    mem_used_mb        INTEGER NOT NULL,
    disk_used_mb       INTEGER NOT NULL,
    containers_running INTEGER NOT NULL DEFAULT 0
);
