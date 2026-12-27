---
name: ops-release-engineer
description: Sử dụng skill này khi xây dựng hoặc sửa chữa Docker Engine Client, quy trình Safe Rolling Release, Healthcheck Gate, 1-Click Rollback, State Reconciliation và kiểm soát tài nguyên (CPU/RAM/Disk Auto-Prune) bằng Go.
---

# Kỹ Năng: Kỹ Sư Hệ Thống Release & Quản Trị Tài Nguyên (Go + Docker API)

Khi thực hiện các tác vụ liên quan đến điều khiển container, triển khai image mới, rollback hoặc giám sát tài nguyên trên VPS, bạn bắt buộc tuân thủ các quy trình kỹ thuật sau:

---

## 1. Giao Tiếp Với Docker Engine API (`internal/docker/`)
- **Cấm gọi lệnh Shell**: Không bao giờ dùng `exec.Command("docker", ...)`. Mọi tương tác phải gửi qua `http.Client` kết nối tới Unix socket (`/var/run/docker.sock`) hoặc TCP (`docker-socket-proxy`).
- **Quản lý tài nguyên HTTP (`godre:S8208`, `godre:S8188`)**:
  - Mọi request tới Docker API phải đi kèm `context.WithTimeout(ctx, timeout)` và `defer cancel()`.
  - Ngay sau khi kiểm tra `err == nil`, phải gọi `defer resp.Body.Close()`.
- **Xác thực Registry**: Khi pull image từ private registry (`POST /images/create?fromImage=...&tag=...`), mã hoá thông tin đăng nhập JSON sang Base64 và truyền qua header `X-Registry-Auth`.

---

## 2. Quy Trình Safe Rolling Release & Rollback (`internal/deploy/`)
1. **Per-App Mutex Lock**:
   - Trước khi bắt đầu deploy hoặc rollback cho `appID`, phải khoá mutex của app đó (`TryLock()`). Nếu đang có tiến trình khác chạy trên cùng `appID`, trả về lỗi `409 Conflict` ngay lập tức.
2. **Kiểm tra Ổ cứng trước khi Pull (Pre-flight Disk Check)**:
   - Nếu dung lượng ổ cứng đã dùng $\ge 90\%$, huỷ bỏ lệnh deploy ngay (Fast-fail) để tránh làm treo Docker daemon và SQLite.
3. **Thứ tự thực thi Start-First**:
   - Bước 1: Pull image mới về thành công 100%.
   - Bước 2: Khởi chạy container mới song song (hoặc cổng tạm) với đầy đủ nhãn nhận diện (`opscontrol.app`, `opscontrol.release`) và giới hạn tài nguyên (`HostConfig.Memory`, `HostConfig.NanoCPUs`).
   - Bước 3: Thực hiện **Healthcheck Gate** kèm **Grace Period (15 giây)** — kiểm tra ít nhất 3 nhịp liên tiếp cách nhau 5 giây để chắc chắn container không bị crash loop (flapping).
   - Bước 4:
     - Nếu **Đạt**: Dừng và xoá container bản cũ, cập nhật `current_tag` trong bảng `apps`, chuyển trạng thái `releases` sang `healthy`.
     - Nếu **Thất bại**: Dừng và xoá ngay container mới, giữ nguyên container cũ đang phục vụ, chuyển trạng thái `releases` sang `failed`.
4. **Phục hồi trạng thái khi khởi động (`ReconcileState`)**:
   - Khi binary khởi động, quét toàn bộ bản ghi `releases` đang ở trạng thái `deploying` hoặc `pending` bị treo do sập nguồn, đối chiếu với container đang chạy thực tế và chuyển về `failed` để giải phóng khoá.

