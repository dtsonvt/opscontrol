# 01. Concept Cốt Lõi, Thành Phần Hệ Thống & Tech Stack

---

## 1. Concept Tổng Thể

Hệ thống hướng tới việc trang bị cho **1 VPS cá nhân (1–2GB RAM)** một bộ công cụ tự chủ hoàn toàn, nhẹ, bảo mật cao và có trải nghiệm người dùng hiện đại:

1. **Repo 1 — `OpsControl` / `OpsControl` (Ứng dụng Trung gian Quản lý Release, Rollback & Tài nguyên)**:
   - Giải quyết nỗi đau khi vận hành VPS cá nhân: Không cần SSH vào gõ lệnh thủ công, không cần cài Kubernetes hay Portainer ngốn hàng trăm MB RAM.
   - Đóng gói toàn bộ Backend và Frontend vào **1 file thực thi Go duy nhất (Single Binary ~15MB RAM)**.
   - Tự động hóa vòng đời ứng dụng: Nhận tín hiệu CI/CD $\rightarrow$ Tải Image $\rightarrow$ Kiểm tra sức khỏe (Healthcheck) $\rightarrow$ Chuyển lưu lượng an toàn $\rightarrow$ Cho phép Rollback về bản cũ chỉ bằng 1 cú nhấp chuột trong 3 giây.
   - Kiểm soát tài nguyên chủ động: Đặt hạn mức RAM/CPU cho từng container, tự động dọn rác Docker khi ổ đĩa đầy, bắn cảnh báo về Telegram.

2. **Repo 2 — `PersonalVault` (Kho Quản Lý Mật Khẩu Cá Nhân Zero-Knowledge)**:
   - Tách rời độc lập hoàn toàn với các ứng dụng đang phát triển để đảm bảo an toàn biên giới bảo mật (Security Isolation).
   - Mã hóa đầu-cuối tại thiết bị (Client-side Encryption bằng **AES-256 + Argon2id**) trước khi gửi lên VPS. VPS chỉ giữ bản mã vô nghĩa.
   - Ẩn hoàn toàn khỏi Internet công cộng bằng mạng nội bộ ảo **Tailscale**.

---

## 2. Các Thành Phần Cần Triển Khai (System Components)

### A. Thành Phần Của Repo 1 (`OpsControl` / `OpsControl`)

| Thành phần | Thư mục / Module | Nhiệm vụ chi tiết |
|---|---|---|
| **1. Core Server & Auth** | `internal/server/`, `internal/auth/` | HTTP Server (`net/http`), Bootstrap Setup Token 1 lần, Đăng nhập PBKDF2-SHA256, Session Cookie (`HttpOnly`), CSRF Guard, Rate Limiter theo IP, Audit Log. |
| **2. System Resource Sampler** | `internal/system/` | Đọc trực tiếp `/proc/stat`, `/proc/meminfo`, `/proc/loadavg`, `syscall.Statfs` để lấy CPU %, RAM, Disk, Load Average, Uptime của VPS theo thời gian thực. |
| **3. Docker Engine Client** | `internal/docker/` | Giao tiếp trực tiếp với Docker Engine API qua Unix Socket (`/var/run/docker.sock`) hoặc `docker-socket-proxy`: Liệt kê containers/images, pull image có xác thực Registry, tạo/xoá/restart container, đọc container stats, stream logs, prune images rác. |
| **4. Release & Rollback Engine** | `internal/deploy/` | Quản lý danh sách Apps, Environments, Registries. Xử lý Webhook từ GitLab/GitHub. Thực thi **Safe Rolling Release** (Start-first + Healthcheck Gate + Grace Period 15s). Thực thi **1-Click Rollback** và **State Reconciliation** khi khởi động. |
| **5. Resource Governance & Alerting** | `internal/governor/` | Áp đặt `Memory` và `NanoCPUs` limit khi tạo container. Worker chạy nền kiểm tra ngưỡng Disk (>85% tự prune) và RAM (>85% bắn cảnh báo qua Telegram Bot API). |
| **6. Embedded SQLite Database** | `internal/db/` | Lưu trữ trạng thái cấu hình, người dùng, lịch sử release (`releases`), nhật ký hệ thống (`audit_log`), tự động chạy migrations SQL khi khởi động. |
| **7. Modern Web Dashboard** | `web/` (`embed.FS`) | Giao diện SPA hiện đại giúp quan sát đồng hồ tài nguyên, quản lý ứng dụng, xem log trực tiếp (SSE), bấm Deploy và Rollback 1-click trên máy tính hoặc điện thoại. |

### B. Thành Phần Của Repo 2 (`PersonalVault`)

| Thành phần | Tập tin | Nhiệm vụ chi tiết |
|---|---|---|
| **1. Vaultwarden Container** | `docker-compose.yml` | Chạy image `vaultwarden/server:latest` (viết bằng Rust, ~35MB RAM), khoá đăng ký mới (`SIGNUPS_ALLOWED=false`), lắng nghe nội bộ `127.0.0.1:8080`. |
| **2. Mạng Riêng Ảo Tailscale** | Cấu hình Host VPS | Tạo đường hầm WireGuard P2P nối Điện thoại + Laptop với VPS, cấp chứng chỉ HTTPS miễn phí (`*.ts.net`) mà không cần mở bất kỳ cổng nào ra Internet. |
| **3. Script Sao Lưu & Khôi Phục** | `scripts/backup.sh`, `restore.sh` | Đóng gói và nén toàn bộ thư mục dữ liệu mã hoá `./vw-data` kèm ngày tháng để lưu trữ dự phòng. |

---

## 3. Tech Stack Chi Tiết

### Backend (Repo 1)
- **Ngôn ngữ**: **Go (Golang) 1.24+**
  - Sử dụng tối đa thư viện chuẩn (`net/http`, `database/sql`, `embed`, `context`, `sync`, `crypto/*`) để giữ binary gọn nhẹ, ít phụ thuộc bên thứ ba, khởi động tức thì.
- **Cơ sở dữ liệu**: **SQLite 3** (chế độ WAL - Write-Ahead Logging để đọc/ghi đồng thời tốc độ cao).
- **Container Runtime API**: **Docker Engine HTTP API (v1.43+)** qua Unix Socket / TCP Proxy.

### Frontend UI/UX (Repo 1)
- **Framework**: **React 19 + TypeScript + Vite**.
- **Styling & Design System**: **Tailwind CSS v4** (Phong cách **Modern Cloud Dashboard / Material 3**).
  - Bảng màu: Slate/Zinc Dark & Light Mode, chỉ báo trạng thái chuẩn (Emerald `#10B981`, Amber `#F59E0B`, Rose `#F43F5E`, Indigo `#6366F1`).
- **Bộ biểu tượng (Icons)**: **Lucide React** (gọn, sắc nét, miễn phí 100%).
- **Truyền tải thời gian thực**: REST API kết hợp **Server-Sent Events (SSE)** cho tiến trình Deploy và Live Container Logs.

### Hạ Tầng Bảo Mật & Kiểm Thử
- **Linter & Static Analysis**:
  - Go: `go vet`, `golangci-lint` (`gosec`, `errcheck`, `staticcheck`, `revive`) tuân thủ bộ 68 rules SonarQube Go.
  - Frontend: `tsc --noEmit`, `oxlint` / `eslint` tuân thủ bộ rules SonarQube TypeScript/React.
- **Bảo mật mạng**: **Tailscale (WireGuard Mesh VPN)** hoặc **Traefik v3 / Caddy (Auto Let's Encrypt HTTPS)** + **Docker Socket Proxy**.

