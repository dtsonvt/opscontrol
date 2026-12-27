# 03. Kế Hoạch Kiểm Thử, Edge Cases, Bảo Mật & Tuân Thủ SonarQube

---

## 1. Ma Trận Quy Chuẩn SonarQube Bắt Buộc (Go & TypeScript)

Mọi đoạn mã phải vượt qua 100% các quy tắc mức **Blocker** và **High** dưới đây:

### A. Bảo Mật & Chống Lỗ Hổng (Security Vulnerabilities)
| Rule Key | Tên Quy Tắc | Cách Áp Dụng & Kiểm Chứng Trong Dự Án |
|---|---|---|
| `gosecurity:S2076` *(Blocker)* | Chống Command Injection | Tuyệt đối không dùng `os/exec` với biến đầu vào. Mọi giao tiếp Docker thực hiện qua HTTP/Unix Socket API (`internal/docker/`). |
| `gosecurity:S3649` *(Blocker)* | Chống SQL Injection | Mọi truy vấn SQLite dùng tham số `?`, cấm nối chuỗi hay `fmt.Sprintf`. |
| `gosecurity:S2083` *(Blocker)* | Chống Path Traversal | Khi đọc file cấu hình/disk, dùng `filepath.Clean()` và xác minh đường dẫn thuộc thư mục cho phép. |
| `go:S6437`, `go:S6418` *(Blocker)* | Không ghi cứng Secret/Password | Token, mật khẩu, khoá mã hoá phải nạp từ biến môi trường `OC_*` hoặc sinh ngẫu nhiên bằng `crypto/rand`. |
| `go:S5344`, `go:S2053` *(High)* | Băm mật khẩu an toàn kèm Salt | Dùng PBKDF2-SHA256 ($\ge 600.000$ vòng) hoặc Argon2id với Salt ngẫu nhiên 16 bytes từ `crypto/rand`. |
| `go:S5542`, `go:S3329` *(High)* | Mã hoá đối xứng an toàn | Token Registry lưu trong SQLite phải được mã hoá bằng **AES-256-GCM** với Nonce ngẫu nhiên cho mỗi lần ghi. |
| `go:S4830`, `go:S4423` *(High)* | Xác thực chứng chỉ SSL/TLS | Mọi kết nối HTTPS ra ngoài (Registry, Telegram) giữ `InsecureSkipVerify: false` và `MinVersion: tls.VersionTLS12`. |

### B. Độ Tin Cậy & Chống Rò Rỉ Tài Nguyên (Reliability & Bug Prevention)
| Rule Key | Tên Quy Tắc | Cách Áp Dụng & Kiểm Chứng Trong Dự Án |
|---|---|---|
| `godre:S8208` *(High)* | Đóng HTTP Response Body | Luôn đặt `defer resp.Body.Close()` ngay sau khi kiểm tra lỗi `http.Client.Do(req)`. |
| `godre:S8168` *(High)* | Rollback DB Transaction | Luôn đặt `defer tx.Rollback()` ngay sau `db.BeginTx(ctx, nil)`. |
| `godre:S8188` *(High)* | Huỷ Context (Cancel Func) | Luôn đặt `defer cancel()` ngay sau `context.WithTimeout` hoặc `context.WithCancel`. |
| `godre:S8166` *(High)* | Không gọi `t.Fatal` ở goroutine con | Trong các bài test đồng thời (concurrency tests), dùng `t.Errorf` hoặc channel thu thập lỗi về goroutine chính. |
| `go:S3776`, `go:S134` *(High)* | Giới hạn Cognitive Complexity | Tách hàm nhỏ, dùng guard clauses (`if err != nil { return ... }`), không lồng `if/for` quá 3 cấp. |

---

## 2. Danh Sách Test Cases Cấu Hình & Chức Năng (Test Suite)

### Nhóm 1: Cấu Hình, Khởi Tạo & Xác Thực (`internal/auth/`, `internal/config/`)
- **TC-CFG-01 (Env Defaults & Validation)**: Khởi chạy khi không có biến môi trường $\rightarrow$ Nhận đúng giá trị mặc định an toàn (`:8080`, `./data`, session TTL `168h`).
- **TC-AUTH-01 (One-Time Setup Bootstrap)**: Khi DB chưa có user, dùng đúng `OC_SETUP_TOKEN` tạo được tài khoản Admin; gọi lại lần 2 với cùng token phải bị từ chối (`403 Forbidden`).
- **TC-AUTH-02 (Rate Limit Brute-Force)**: Gửi liên tiếp 5 request đăng nhập sai mật khẩu từ cùng 1 IP $\rightarrow$ Request thứ 6 nhận `429 Too Many Requests`.
- **TC-AUTH-03 (CSRF & Session Cookie)**: Gọi request `POST /api/apps` không có header `X-CSRF-Token` hoặc sai token $\rightarrow$ Bị chặn với `403 Forbidden`.

### Nhóm 2: Quản Lý Release & Rollback (`internal/deploy/`)
- **TC-DEP-01 (Safe Rolling Release - Happy Path)**: Deploy tag `v1.1.0` $\rightarrow$ Pull image thành công $\rightarrow$ Container mới vượt qua healthcheck & grace period $\rightarrow$ Container `v1.0.0` dừng lại $\rightarrow$ Trạng thái release lưu `healthy`.
- **TC-DEP-02 (Auto-Rollback Khi Healthcheck Lỗi)**: Deploy tag `v1.2.0-bug` (trả HTTP 500 ở `/health`) $\rightarrow$ Hệ thống phát hiện lỗi, tự động xoá container `v1.2.0-bug`, giữ nguyên `v1.1.0` đang chạy, lưu trạng thái `failed`.
- **TC-DEP-03 (1-Click Manual Rollback)**: Gọi API Rollback về bản `v1.0.0` $\rightarrow$ Container chuyển về image `v1.0.0` trong $\le 5$ giây, ghi nhận `audit_log` và `releases`.
- **TC-DEP-04 (Webhook Signature Auth)**: Gửi Webhook thiếu hoặc sai `X-Deploy-Token` $\rightarrow$ Từ chối `401 Unauthorized`, không kích hoạt deploy.

### Nhóm 3: Kiểm Soát Tài Nguyên (`internal/governor/`, `internal/system/`)
- **TC-RES-01 (Container Memory & CPU Quota)**: Tạo app với giới hạn `256MB RAM`, `0.5 CPU` $\rightarrow$ Kiểm tra payload gửi tới Docker API có đúng `Memory = 268435456` và `NanoCPUs = 500000000`.
- **TC-RES-02 (Auto-Prune Khi Đầy Ổ Đĩa)**: Giả lập Disk usage = `87%` $\rightarrow$ Governor tự động gọi API prune dangling images và ghi nhận dung lượng giải phóng.
- **TC-RES-03 (Fast-Fail Khi Disk $\ge 90\%$)**: Giả lập Disk usage = `92%` $\rightarrow$ Lệnh deploy mới bị chặn ngay lập tức với thông báo lỗi rõ ràng để bảo vệ hệ thống.

---

## 3. Các Ca Biên & Lỗi Hệ Thống Đặc Biệt (Edge Cases)

| STT | Kịch bản biên (Edge Case) | Nguy cơ nếu không xử lý | Cơ chế phòng vệ bắt buộc trong Code |
|---|---|---|---|
| 1 | **VPS sập nguồn giữa lúc đang Deploy** | Bản ghi release bị kẹt ở trạng thái `deploying` mãi mãi; ứng dụng không thể deploy lần tiếp theo. | Hàm `ReconcileState()` chạy khi khởi động server: Chuyển các bản `deploying` bị mồ côi sang `failed` và đồng bộ lại với container đang chạy thực tế. |
| 2 | **2 Webhook bắn tới cùng 1 mili-giây** | Race condition: 2 tiến trình cùng tạo/xoá container gây xung đột tên và cổng mạng. | Dùng `Per-App Mutex` (`map[int64]*sync.Mutex`): Chỉ cho phép 1 tiến trình deploy trên mỗi App tại một thời điểm; request trùng bị từ chối `409 Conflict`. |
| 3 | **Container Flapping (Sống 3 giây rồi chết)** | Vừa khởi động xong trả 200 OK ở giây thứ 1 nhưng crash ở giây thứ 5 $\rightarrow$ Hạ nhầm bản cũ. | Bắt buộc có **Grace Period (Settle Time)**: Phải khoẻ mạnh liên tục qua ít nhất 3 lần kiểm tra cách nhau 5 giây trước khi hạ container cũ. |
| 4 | **Registry trả về Image không tồn tại hoặc hết hạn Token** | Hạ nhầm container đang chạy trước khi biết image mới không tải được. | Luôn thực hiện **Pull Image thành công 100%** trước khi đụng vào bất kỳ container nào đang chạy. |
| 5 | **Client đóng trình duyệt khi đang xem Live Logs** | Goroutine đọc stream từ Docker Socket không dừng lại, gây rò rỉ bộ nhớ (Goroutine leak). | Lắng nghe `r.Context().Done()` của HTTP Request để đóng ngay luồng đọc Docker logs khi client ngắt kết nối. |

---

## 4. Quy Trình Kiểm Chứng Tự Động (Verification Commands)

Trước khi hoàn thành mỗi giai đoạn, bắt buộc chạy và vượt qua toàn bộ các lệnh sau:

```bash
# 1. Kiểm tra lỗi biên dịch, race condition và toàn bộ Unit/Integration Tests Go
go vet ./...
go test -race -v ./...

# 2. Kiểm tra kiểu dữ liệu TypeScript và Lint giao diện React
cd web
npx tsc --noEmit
npm run build
```

