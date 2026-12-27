# Quy Tắc Agent Dự Án OpsControl (VPS Release & Resource Control Plane)

Tài liệu này định hình các quy tắc kiến trúc, tiêu chuẩn bảo mật và quy chuẩn chất lượng mã nguồn (SonarQube Blocker & High) bắt buộc khi AI Agent phát triển, kiểm thử và bảo trì dự án.

---

## 1. Ngôn Ngữ & Phong Cách Giao Tiếp
- **Ngôn ngữ chính**: Toàn bộ tài liệu, commit message, chú thích mã nguồn (comments), hướng dẫn vận hành và phản hồi cho người dùng đều sử dụng **Tiếng Việt chuẩn mực, súc tích và có tính kỹ thuật cao**.
- **Thuật ngữ**: Giữ nguyên các thuật ngữ kỹ thuật tiếng Anh cốt lõi (*Control Plane, Rolling Release, Rollback, Healthcheck Gate, Resource Governance, Mutex Lock, Graceful Shutdown, Zero-Knowledge, CSRF, Webhook*).

---

## 2. 5 Nguyên Tắc Kiến Trúc Bất Di Bất Dịch (Core Architecture Laws)

### 1. Tương Tác Docker Qua API, Cấm Gọi Shell Ngoài
> *"Tuyệt đối không dùng `exec.Command("sh", "-c", ...)` để điều khiển Docker."*
- Mọi thao tác với Docker (pull image, tạo container, start/stop, đọc logs, lấy stats, prune) **bắt buộc phải gọi trực tiếp qua Docker Engine API** (Unix socket `/var/run/docker.sock` hoặc qua `docker-socket-proxy`).
- Điều này loại bỏ 100% nguy cơ lỗ hổng **Command Injection (`gosecurity:S2076`)** và giúp kiểm soát timeout/context chính xác.

### 2. Release An Toàn & Rollback Tức Thì (Safe Release & Instant Rollback)
- **Start-First & Healthcheck Gate**: Khi release phiên bản mới, container mới phải được khởi tạo và vượt qua kiểm tra sức khỏe (Healthcheck + Grace Period ổn định 15 giây) trước khi hạ container cũ.
- **Auto-Rollback**: Nếu container mới crash hoặc không vượt qua healthcheck trong thời gian quy định, hệ thống phải tự động dọn dẹp container lỗi, giữ nguyên phiên bản cũ đang chạy và bắn cảnh báo.
- **Concurrency Safety**: Bắt buộc áp dụng **Mutex Lock theo từng App/Service ID** (`sync.Mutex`) để ngăn chặn 2 lệnh deploy hoặc webhook chạy đè lên nhau cùng lúc.
- **State Reconciliation**: Khi ứng dụng khởi động lại sau sự cố mất điện/reboot VPS, hàm `ReconcileState()` phải tự động đối chiếu trạng thái SQLite với Docker Engine thực tế để dọn các trạng thái treo (`deploying` dở dang).

### 3. Kiểm Soát Tài Nguyên Chủ Động (Proactive Resource Governance)
- Bản thân Control Plane phải **siêu nhẹ** (Single Binary Go nhúng React tĩnh qua `embed.FS`, tiêu thụ $\le 30\text{MB}$ RAM).
- Mọi ứng dụng do Control Plane triển khai phải được gán giới hạn phần cứng rõ ràng (`Memory`, `NanoCPUs`) để ngăn một container rò rỉ bộ nhớ kéo sập toàn bộ VPS.
- Tự động kiểm tra dung lượng ổ cứng: Khi Disk vượt ngưỡng cảnh báo (85%), kích hoạt dọn dẹp image rác (`prune`); khi Disk $\ge 90\%$, từ chối tải thêm image mới (Fast-fail) để bảo vệ SQLite và hệ điều hành.

### 4. Bảo Mật Mặc Định (Secure by Default)
- **Zero Hardcoded Secrets (`go:S6437`, `go:S6418`)**: Không bao giờ ghi cứng mật khẩu, token, secret key trong mã nguồn hay Git.
- **Xác thực & Phiên**: Mật khẩu Admin băm bằng **PBKDF2-SHA256** (tối thiểu 600.000 vòng) hoặc **Argon2id** với Salt ngẫu nhiên (`crypto/rand`). Cookie phiên bắt buộc bật `HttpOnly`, `SameSite=Lax/Strict`, kết hợp CSRF Token và Rate Limiting chống brute-force.
- **Webhook Verification**: Mọi Webhook từ GitLab/GitHub phải được xác thực chữ ký/token bằng hàm so sánh hằng thời gian (`subtle.ConstantTimeCompare`).

### 5. UI/UX Thân Thiện, Hiện Đại & Tinh Gọn
- Giao diện thiết kế theo phong cách **Modern Cloud Dashboard / Material 3** (sử dụng **React 19 + TypeScript + Tailwind CSS + Lucide Icons**).
- Bố cục gọn gàng, trực quan, hỗ trợ Dark/Light mode, hiển thị rõ ràng trạng thái hệ thống qua màu sắc chuẩn (Emerald: Healthy, Amber: Warning, Rose: Critical, Indigo: Deploying).

---

## 3. Quy Chuẩn SonarQube Bắt Buộc (Go & TypeScript Blocker / High)

Mọi đoạn mã phát triển phải tuân thủ 100% các quy tắc phân tích tĩnh mức **BLOCKER** và **HIGH** trong `docs/sonarqube/go.md` và `docs/sonarqube/typescript.md`:

### A. Quy Chuẩn Go (Backend)
1. **Chống SQL Injection (`gosecurity:S3649` - Blocker)**: 100% truy vấn SQLite phải dùng tham số hoá (`?`), tuyệt đối không dùng `fmt.Sprintf` hoặc cộng chuỗi để ghép biến vào câu SQL.
2. **Chống Path Traversal (`gosecurity:S2083` - Blocker)**: Khi thao tác với đường dẫn file, luôn dùng `filepath.Clean()` và kiểm tra file nằm trong thư mục gốc cho phép.
3. **Đóng HTTP Response Body (`godre:S8208` - High)**: Mọi lời gọi HTTP request (Docker API, Registry, Telegram Webhook) sau khi kiểm tra `err == nil` bắt buộc phải có `defer resp.Body.Close()`.
4. **Rollback Transaction CSDL (`godre:S8168` - High)**: Mọi transaction `tx, err := db.BeginTx(...)` bắt buộc phải gọi `defer tx.Rollback()` ngay phía dưới.
5. **Huỷ Context Đúng Cách (`godre:S8188` - High)**: Mọi `ctx, cancel := context.WithTimeout(...)` bắt buộc phải có `defer cancel()` để tránh rò rỉ goroutine/timer.
6. **Xác Thực Chứng Chỉ TLS (`go:S4830`, `go:S5527`, `go:S4423` - High)**: Không bao giờ bật `InsecureSkipVerify: true` khi gọi HTTPS ra bên ngoài; dùng TLS 1.2 trở lên.
7. **Không Gọi `t.Fatal` Trong Goroutine Phụ (`godre:S8166` - High)**: Trong unit test, chỉ gọi `t.Fatal` / `t.Fatalf` ở goroutine chính của test; trong goroutine con phải dùng `t.Errorf` hoặc truyền lỗi qua channel.
8. **Giới Hạn Độ Phức Tạp Nhận Thức (`go:S3776`, `go:S134` - High)**: Không lồng khối lệnh `if/for/switch` quá 3 tầng. Sử dụng kỹ thuật *early return* (guard clauses) và tách hàm nhỏ. Luôn có nhánh `default:` trong `switch` (`go:S131`).
9. **Không Dùng PRNG Cho Bảo Mật (`go:S2245` - Medium/High)**: Sinh token, salt, session ID bắt buộc dùng `crypto/rand`, tuyệt đối cấm `math/rand`.

### B. Quy Chuẩn TypeScript & React (Frontend)
1. **Type Safety Nghiêm Ngặt**: Không dùng `any` bừa bãi; định nghĩa đầy đủ interface cho toàn bộ response API.
2. **Không Để Biến Thừa / Dead Code**: Xoá toàn bộ biến, state, import không sử dụng (`no-unused-vars`).
3. **Xử Lý Lỗi Bất Đồng Bộ**: Mọi lời gọi `fetch` / `Promise` phải có khối `try/catch` và hiển thị thông báo lỗi rõ ràng cho người dùng, cấm viết `.catch(() => {})` nuốt lỗi ngầm.
4. **React Hooks Chuẩn Mực**: Không gọi hàm bất tịnh (impure như `Date.now()`, `Math.random()`) trực tiếp trong thân hàm render; dọn dẹp (`clearInterval`, `AbortController`) đầy đủ trong cleanup của `useEffect`.

