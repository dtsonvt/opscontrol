# OpsControl

Lightweight, self-hosted **VPS Release & Resource Control Plane** packaged as a single Go binary with an embedded React UI.

Manage Docker container deployments, safe rolling releases, instant rollbacks, container registries, webhook-triggered deploys, and host resource monitoring without heavy orchestrators.

> [Tiếng Việt (README.vi.md)](./README.vi.md)

## Features

- **Native Docker Engine API client** (`internal/docker`): communicates via Unix socket or `docker-socket-proxy` over TCP — never shells out to `exec.Command`.
- **Safe Rolling Releases & 1-Click Rollback** (`internal/deploy`): start-first container replacement, healthcheck gate, per-app mutex locking, release history, and startup state reconciliation.
- **Apps, Registries & CI/CD Webhooks** (`internal/appstore`, `internal/server`): manage Docker registries (credentials encrypted with AES-256-GCM), app configs, platform presets, bulk env import, and GitHub/GitLab webhook triggers verified with constant-time comparison.
- **Proactive Resource Governance** (`internal/governor`, `internal/system`): live host CPU, RAM, disk, load, and uptime monitoring, disk warning/critical thresholds (auto-prune at 85%, fast-fail deploy at 90%), and per-app CPU/memory limits.
- **Security by Default**: PBKDF2-SHA256 password hashing (600k iterations), random first-run `setup_token`, `HttpOnly` / `SameSite=Lax` sessions, rate limiting, CSRF guard, security headers, and audit logging.
- **Modern Bilingual UI** (`web/`): React 19 + TypeScript + Tailwind CSS with Dark/Light mode and English / Vietnamese localization, embedded into the Go binary via `embed.FS`.

## Project Structure

```text
cmd/opscontrol/      Entrypoint, wiring, graceful shutdown, setup token
internal/config/       Environment configuration (OC_*)
internal/db/           SQLite (WAL mode) and embedded migrations
internal/auth/         PBKDF2-SHA256 passwords, sessions, audit logs
internal/crypto/       AES-256-GCM encryption helpers
internal/appstore/     Registries, apps, releases, webhook token hashing
internal/docker/       Minimal stdlib Docker Engine API client
internal/deploy/       Safe rolling release engine & rollback
internal/governor/     Disk thresholds & container auto-prune
internal/system/       Host CPU, RAM, disk, load, uptime sampler
internal/server/       HTTP router, handlers, middleware, SPA serving
web/                   React 19 + Vite + TypeScript frontend
deploy/                Compose quick-install, Swarm stack, Nginx/Caddy templates
docs/                  Architecture & deployment documentation (Vietnamese)
```

## Quick Start (Local Development)

Prerequisites: **Go 1.24+** (with CGO / GCC for SQLite), **Node.js 22+**, and optionally Docker or Podman.

```bash
# Terminal 1 — Start API on :8080 with fixed setup token "dev-token"
make dev-api

# Terminal 2 — Start React dev server on :5173 (proxies /api to :8080)
cd web && npm install && npm run dev
```

Open `http://localhost:5173`, enter `dev-token` as the setup token, and create the initial admin account.

## Deploy on a Fresh VPS

### Option 1: Docker Compose (Recommended for Getting Started)

```bash
git clone <your-repo-url> /opt/opscontrol-src
cd /opt/opscontrol-src
sudo bash deploy/quick-install.sh
```

To bind locally for a domain + reverse proxy (Nginx or Caddy), pass `OC_DOMAIN`:

```bash
sudo OC_DOMAIN=panel.example.com OC_HOST_PORT=8088 bash deploy/quick-install.sh
```

Templates are available in `deploy/caddy-opscontrol.Caddyfile` and `deploy/nginx-opscontrol.conf`.

### Option 2: Single-Node Docker Swarm + Traefik (Auto HTTPS)

Push an image to your registry (GitHub Actions in `.github/workflows/ci.yml` publishes to GHCR on pushes/tags; `.gitlab-ci.yml` is also included), point a DNS `A` record to your VPS, then run:

```bash
sudo OC_DOMAIN=panel.example.com \
     ACME_EMAIL=you@example.com \
     OC_IMAGE=ghcr.io/<owner>/<repo>:v1.0.0 \
     bash deploy/install.sh
```

### First-Run Setup Token

On first launch, OpsControl prints a one-time `setup_token` in its logs:

```bash
# Docker Compose
docker logs opscontrol | grep setup_token

# Docker Swarm
docker service logs opscontrol_opscontrol | grep setup_token
```

## Environment Variables

See [`.env.example`](./.env.example) for a copyable template.

| Variable | Default | Description |
| --- | --- | --- |
| `OC_ADDR` | `:8080` | HTTP listen address |
| `OC_DATA_DIR` | `./data` | SQLite database and persistent state directory |
| `OC_DOCKER_HOST` | `unix:///var/run/docker.sock` | Docker API endpoint (`tcp://socket-proxy:2375` recommended) |
| `OC_SECURE_COOKIES` | `false` | Set `Secure` cookie flag (enable behind HTTPS) |
| `OC_TRUST_PROXY` | `false` | Read client IP from `X-Forwarded-For` behind reverse proxy |
| `OC_SESSION_TTL` | `168h` | Login session lifetime |
| `OC_DISK_PATH` | `/` | Filesystem path monitored for disk usage |
| `OC_SETUP_TOKEN` | random | Optional fixed one-time first-admin setup token |
| `OC_ENCRYPTION_KEY` | auto-generated | Optional 32-byte base64 key for encrypting registry tokens |
| `OC_DEV_CORS_ORIGIN` | empty | Local Vite dev CORS origin (keep empty in production) |

## Security

Please read [SECURITY.md](./SECURITY.md) before exposing OpsControl to the internet and to report vulnerabilities privately.

## Contributing

Contributions are welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md).

## License

Licensed under the [MIT License](./LICENSE).
