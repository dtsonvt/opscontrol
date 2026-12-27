# Contributing to OpsControl

Thank you for contributing!

## Prerequisites

- **Go** 1.24+ with CGO enabled (GCC / `musl-dev` for `mattn/go-sqlite3`)
- **Node.js** 22+ and `npm`
- **Docker** or **Podman** (optional, for testing Engine API features)

## Local Development

```bash
# Terminal 1: Start Go API on :8080 (with fixed dev setup token)
make dev-api

# Terminal 2: Start React Vite dev server on :5173
cd web && npm install && npm run dev
```

## Checks Before Opening a PR

1. **Backend**:
   ```bash
   gofmt -l .
   go vet ./...
   CGO_ENABLED=1 go test -race ./...
   ```
2. **Frontend**:
   ```bash
   cd web
   npx eslint .
   npm run build
   ```

## Coding Guidelines

- Interact with Docker exclusively through the Docker Engine API (`internal/docker/`) — never shell out via `exec.Command`.
- Use parameterized SQL queries (`?`) for all SQLite operations.
- Always close HTTP response bodies (`defer resp.Body.Close()`), roll back transactions (`defer tx.Rollback()`), and cancel contexts (`defer cancel()`).
- Keep PRs focused, avoid introducing hardcoded secrets, and update tests/docs for behavior changes.
