# Security Policy

## Reporting a Vulnerability

Please **do not** report security vulnerabilities through public GitHub issues.

Use GitHub's **Private Vulnerability Reporting** feature (**Security → Report a vulnerability**) on this repository so maintainers can investigate and release a fix before public disclosure.

Please include:
- A clear description of the issue and its potential impact.
- Minimal reproduction steps or a proof-of-concept request.
- Your deployment setup (Docker Compose, Swarm, reverse proxy, version/commit).

## Security Design & Known Considerations

- **Docker Engine Access**: Always run OpsControl behind `docker-socket-proxy` (see `docker-compose.yml` and `deploy/stack.yml`) instead of mounting `/var/run/docker.sock` directly into the app container.
- **HTTPS & Cookies**: When exposing OpsControl over the internet, place it behind a TLS-terminating reverse proxy (Caddy, Nginx, or Traefik), bind the app port to `127.0.0.1`, and set `OC_SECURE_COOKIES=true`.
- **Credential Storage**:
  - Admin passwords are hashed with **PBKDF2-SHA256** (600,000 iterations, random salt).
  - Webhook deploy tokens are stored as SHA-256 hashes and verified with constant-time comparison.
  - Registry tokens are encrypted with **AES-256-GCM**. For strongest separation, supply an external 32-byte base64 key via `OC_ENCRYPTION_KEY`; otherwise a generated key is stored in the SQLite `settings` table alongside the database.
  - Application environment variables (`apps.env_json`) are currently stored as JSON in SQLite without field-level encryption. Protect `/data` with strict permissions (`chown 10001:10001`, `chmod 700`) and encrypt backups at rest.
- **First-Run Setup**: Always complete initial admin setup promptly and avoid leaving `OC_SETUP_TOKEN` set to a predictable value in production.
