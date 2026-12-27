# OpsControl

Control Plane siêu nhẹ tự host để quản lý release Docker container, **Safe Rolling Release**, **1-Click Rollback**, Docker Registry, Webhook CI/CD và giám sát tài nguyên VPS — đóng gói thành 1 single binary Go nhúng sẵn giao diện React.

> [English (README.md)](./README.md)

## Tính năng chính

- **Giao tiếp Docker Engine API trực tiếp** (`internal/docker`): qua Unix socket hoặc `docker-socket-proxy` (TCP nội bộ), tuyệt đối không gọi `exec.Command` ra shell ngoài.
- **Safe Rolling Release & Rollback tức thì** (`internal/deploy`): khởi tạo bản mới trước (start-first), Healthcheck Gate, Mutex Lock theo từng app, lịch sử phát hành và tự động đồng bộ trạng thái (`ReconcileState`) khi khởi động lại.
- **Quản lý Apps, Registries & Webhook CI/CD** (`internal/appstore`, `internal/server`): mã hoá token Registry bằng **AES-256-GCM**, preset nền tảng (.NET, Node.js, Python, Go, Java), import biến môi trường hàng loạt, và webhook GitHub/GitLab xác thực bằng `subtle.ConstantTimeCompare`.
- **Kiểm soát tài nguyên chủ động** (`internal/governor`, `internal/system`): theo dõi CPU, RAM, Disk, Load, Uptime; tự động dọn rác khi Disk ≥ 85% và chặn deploy mới khi Disk ≥ 90%.
- **Bảo mật mặc định**: mật khẩu Admin băm PBKDF2-SHA256 (600.000 vòng), `setup_token` ngẫu nhiên lần đầu, cookie `HttpOnly` + `SameSite=Lax`, rate limiting, CSRF guard, security headers và audit log.
- **Giao diện hiện đại & song ngữ** (`web/`): React 19 + TypeScript + Tailwind CSS, hỗ trợ Dark/Light mode và Tiếng Việt / English.

## Triển khai nhanh trên VPS mới

### Cách 1: Docker Compose

```bash
git clone <url-repo-cua-anh> /opt/opscontrol-src
cd /opt/opscontrol-src
sudo bash deploy/quick-install.sh
```

Nếu gắn domain qua Reverse Proxy (Nginx/Caddy):

```bash
sudo OC_DOMAIN=panel.example.com OC_HOST_PORT=8088 bash deploy/quick-install.sh
```

Cấu hình mẫu: [`deploy/caddy-opscontrol.Caddyfile`](./deploy/caddy-opscontrol.Caddyfile) và [`deploy/nginx-opscontrol.conf`](./deploy/nginx-opscontrol.conf).

### Cách 2: Docker Swarm 1-node + Traefik (tự động SSL)

```bash
sudo OC_DOMAIN=panel.example.com \
     ACME_EMAIL=you@example.com \
     OC_IMAGE=ghcr.io/<owner>/<repo>:v1.0.0 \
     bash deploy/install.sh
```

Xem chi tiết tại [`docs/05-huong-dan-dong-goi-va-trien-khai.md`](./docs/05-huong-dan-dong-goi-va-trien-khai.md) và chính sách bảo mật tại [`SECURITY.md`](./SECURITY.md).

## Giấy phép

Phát hành theo [MIT License](./LICENSE).
