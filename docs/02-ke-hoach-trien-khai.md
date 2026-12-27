# 02. Kế Hoạch Triển Khai Chi Tiết (Implementation Plan)

---

## 1. Lộ Trình 4 Giai Đoạn (4 Phases)

```mermaid
flowchart LR
    P1["Giai đoạn 1:\nThiết kế UI/UX\n& Layout Hiện Đại"] --> P2["Giai đoạn 2:\nData Model\n& Registry Webhook"]
    P2 --> P3["Giai đoạn 3:\nEngine Deploy,\nHealthcheck & Rollback"]
    P3 --> P4["Giai đoạn 4:\nKiểm Soát Tài Nguyên\n& Auto-Prune"]
```

---

### Giai đoạn 1: Thiết Kế UI/UX & Layout Hiện Đại (Frontend Refactor)
**Mục tiêu**: Xây dựng giao diện **Modern Cloud Dashboard / Material 3** thân thiện, gọn gàng, chỉn chu, hỗ trợ cả Desktop và Mobile.

1. **Thiết lập Design System (`web/`)**:
   - Cài đặt **Tailwind CSS v4** và **Lucide React Icons** (`lucide-react`).
   - Xây dựng hệ thống biến màu (Theme Tokens) hỗ trợ chuyển đổi mượt mà giữa **Slate Dark Mode** (`#0F172A` / `#1E293B`) và **Clean Light Mode** (`#F8FAFC` / `#FFFFFF`).
2. **Xây dựng Bộ Component Cốt Lõi (`web/src/components/ui/`)**:
   - `AppShell` (Sidebar thu gọn thông minh trên Mobile + Topbar hiển thị trạng thái kết nối Host, nút đổi Theme, thông tin User).
   - `StatGaugeCard`: Đồng hồ đo trực quan cho CPU, RAM, Disk, Load Average với thanh tiến trình đổi màu tự động theo ngưỡng (`<75%` Emerald, `75-89%` Amber, `>=90%` Rose).
   - `StatusBadge`: Nhãn trạng thái có chấm tròn nhịp đập (pulse) cho `Running`, `Deploying`, `Rollback`, `Failed`, `Stopped`.
   - `Modal`, `ConfirmDialog`, `Toast`: Hộp thoại xác nhận thao tác nhạy cảm (như Rollback, Stop container, Prune disk).
3. **Nâng cấp Trang Tổng Quan (`Overview.tsx`)**:
   - Hiển thị thông số phần cứng VPS, trạng thái Docker Engine/Swarm, và danh sách tóm tắt các Container đang chạy kèm mức tiêu thụ RAM/CPU từng container.

---

### Giai đoạn 2: Quản Lý Ứng Dụng, Registry & Webhook (Data & Registry)
**Mục tiêu**: Lưu trữ cấu hình ứng dụng, kết nối kho chứa Image (Registry) và nhận tín hiệu tự động từ CI/CD.

1. **Migration Cơ Sở Dữ Liệu SQLite (`internal/db/migrations/002_apps_releases.sql`)**:
   - Bảng `registries`: `id`, `name`, `host` (`ghcr.io`, `registry.gitlab.com`, `docker.io`), `username`, `token_enc` (mã hoá AES-GCM), `created_at`.
   - Bảng `apps`: `id`, `name`, `slug`, `image_repo`, `current_tag`, `ports_json`, `env_json`, `healthcheck_url`, `memory_limit_mb`, `cpu_limit_cores`, `webhook_secret_hash`, `created_at`, `updated_at`.
   - Bảng `releases`: `id`, `app_id`, `version_tag`, `image_digest`, `git_commit`, `triggered_by` (`webhook`, `manual`, `rollback`), `status` (`pending`, `deploying`, `healthy`, `failed`, `rolled_back`), `logs`, `started_at`, `finished_at`.
2. **Backend API (`internal/server/`)**:
   - CRUD cho `registries` và `apps`.
   - Endpoint nhận Webhook: `POST /api/webhooks/deploy/{app_slug}` xác thực bằng header `X-Deploy-Token` (so sánh qua `subtle.ConstantTimeCompare`).
3. **Giao diện Quản lý Ứng dụng & Registry (`web/src/pages/Apps.tsx`, `Registries.tsx`)**:
   - Form thêm/sửa App trực quan: cấu hình cổng, biến môi trường, thanh trượt giới hạn RAM (MB) và CPU (Cores), nút copy nhanh URL Webhook.

---

### Giai đoạn 3: Deployment Engine, Healthcheck Gate & Rollback 1-Click
**Mục tiêu**: Đảm bảo mọi lần release đều không gây gián đoạn dịch vụ (Zero-downtime) và có thể quay lui tức thì.

1. **Cơ chế Khoá Đồng Thời & Phục Hồi Trạng Thái (`internal/deploy/engine.go`)**:
   - Mỗi `app_id` có một `sync.Mutex` riêng để chống 2 lệnh deploy chạy chồng chéo.
   - Hàm `ReconcileState(ctx)` chạy ngay lúc khởi động server: Kiểm tra các bản ghi `releases` đang treo ở trạng thái `deploying` do mất điện VPS, đồng bộ lại với trạng thái container thực tế.
2. **Quy Trình Safe Rolling Release**:
   - **Bước 1**: Pull Image mới từ Registry qua Docker API (`POST /images/create`) với `X-Registry-Auth`.
   - **Bước 2**: Tạo và khởi chạy container mới (gán nhãn `opscontrol.app={slug}`, `opscontrol.release={id}` cùng hạn mức `HostConfig.Memory` và `HostConfig.NanoCPUs`).
   - **Bước 3 (Healthcheck Gate + Grace Period)**: Kiểm tra trạng thái container và gọi HTTP Healthcheck định kỳ trong tối đa 30s. Sau khi báo OK, giữ quan sát ổn định (Grace Period 15s) để chống lỗi container flapping (vừa lên đã sập).
   - **Bước 4**:
     - Nếu **Đạt**: Chuyển lưu lượng / hạ container bản cũ, cập nhật `apps.current_tag` và đánh dấu release là `healthy`.
     - Nếu **Thất bại**: Xoá ngay container mới bị lỗi, giữ nguyên container bản cũ đang chạy, đánh dấu release là `failed` và gửi cảnh báo.
3. **Tính Năng Rollback 1-Click**:
   - API: `POST /api/apps/{id}/rollback/{release_id}`.
   - Giao diện **Release Timeline (`AppDetail.tsx`)**: Hiển thị lịch sử các bản phát hành theo dòng thời gian. Mỗi bản phát hành cũ có nút **"Rollback về bản này"** rõ ràng; bấm xác nhận là hệ thống kích hoạt lại image cũ trong 3–5 giây.

---

### Giai đoạn 4: Kiểm Soát Tài Nguyên Chủ Động, Auto-Prune & Live Logs
**Mục tiêu**: Ngăn ngừa VPS quá tải hoặc đầy ổ cứng một cách tự động.

1. **Giám Sát Container & Cảnh Báo Ngưỡng (`internal/governor/`)**:
   - Thu thập thống kê CPU/RAM từng container qua Docker Stats API (`GET /containers/{id}/stats?stream=false`).
   - Khi Disk VPS $\ge 85\%$: Tự động gọi Docker API Prune (`POST /images/prune`, `POST /containers/prune`) để xoá các dangling images và container rác.
   - Khi Disk VPS $\ge 90\%$: Chặn lệnh deploy mới (Fast-fail) và bắn cảnh báo khẩn cấp qua Telegram.
2. **Xem Container Logs Thời Gian Thực & Điều Khiển Nhanh**:
   - Endpoint SSE: `GET /api/apps/{id}/logs/stream` stream trực tiếp stdout/stderr của container về trình duyệt.
   - Nút bấm nhanh trên UI: **Restart Container**, **Stop/Start**, **Dọn Rác Ổ Cứng Ngay (Prune Now)** hiển thị số MB/GB vừa giải phóng được.

---

## 2. Tiêu Chí Nghiệm Thu (Definition of Done)

- [ ] Binary biên dịch tĩnh chạy chiếm **dưới 30MB RAM** trên VPS.
- [ ] Giao diện đạt chuẩn thẩm mỹ hiện đại, responsive trên cả màn hình điện thoại và máy tính, có Dark/Light mode.
- [ ] Khi deploy một image bị lỗi, ứng dụng cũ vẫn sống 100%, không bị gián đoạn.
- [ ] Bấm nút Rollback trên giao diện chuyển về phiên bản cũ thành công trong **dưới 5 giây**.
- [ ] Vượt qua 100% bài kiểm thử `go test -race ./...`, `tsc --noEmit` và danh sách kiểm tra SonarQube Blocker/High.

