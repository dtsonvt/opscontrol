---
name: security-sonarqube-auditor
description: Sử dụng skill này khi viết test, review code, kiểm tra lỗ hổng bảo mật hoặc đối chiếu mức độ tuân thủ SonarQube Blocker & High cho Go, TypeScript, React và cấu hình Docker.
---

# Kỹ Năng: Kiểm Toán Bảo Mật & Tuân Thủ SonarQube (Go & TypeScript)

Mỗi khi hoàn thành một tính năng hoặc trước khi kết thúc một giai đoạn, bạn bắt buộc thực hiện quy trình rà soát theo danh sách kiểm tra (Checklist) dưới đây:

---

## 1. Checklist Rà Soát Mã Nguồn Go (SonarQube Blocker & High)
- [ ] **SQL Injection (`gosecurity:S3649`)**: Kiểm tra toàn bộ lệnh gọi `db.Exec`, `db.Query`, `db.QueryRow` — bắt buộc 100% dùng dấu hỏi chấm `?` làm placeholder, không ghép chuỗi động.
- [ ] **Command Injection (`gosecurity:S2076`)**: Đảm bảo không có bất kỳ lệnh gọi `exec.Command` nào nhận dữ liệu từ HTTP request hoặc Webhook.
- [ ] **Path Traversal (`gosecurity:S2083`)**: Kiểm tra mọi thao tác mở/đọc file đều đã đi qua `filepath.Clean` và xác thực đường dẫn gốc.
- [ ] **Rò rỉ HTTP Body (`godre:S8208`)**: Mọi hàm gọi `httpClient.Do(req)` đều có `defer resp.Body.Close()` ngay sau khi kiểm tra `if err != nil`.
- [ ] **Transaction Rollback (`godre:S8168`)**: Mọi hàm gọi `db.BeginTx` đều có `defer tx.Rollback()` ngay dòng kế tiếp.
- [ ] **Context Leak (`godre:S8188`)**: Mọi `context.WithTimeout` / `context.WithCancel` đều có `defer cancel()`.
- [ ] **Mật mã & Ngẫu nhiên (`go:S2245`, `go:S5344`, `go:S5542`)**:
  - Chỉ dùng `crypto/rand` (cấm `math/rand`).
  - So sánh token xác thực dùng `subtle.ConstantTimeCompare`.
  - Mã hoá dữ liệu nhạy cảm trong DB dùng `cipher.NewGCM` (AES-256-GCM) với Nonce ngẫu nhiên.
- [ ] **Goroutine trong Test (`godre:S8166`)**: Không bao giờ gọi `t.Fatal` hoặc `t.Fatalf` bên trong goroutine con.

---

## 2. Checklist Rà Soát Mã Nguồn Frontend (TypeScript / React)
- [ ] Không còn bất kỳ biến, state hay import thừa nào (`no-unused-vars`).
- [ ] Không có khối `.catch(() => {})` bỏ trống nuốt lỗi ngầm.
- [ ] Không gọi hàm bất tịnh (`Date.now()`, `Math.random()`) trực tiếp trong quá trình render của React component.
- [ ] Mọi `setInterval` hoặc `EventSource` (SSE) trong `useEffect` đều có hàm dọn dẹp (`clearInterval`, `es.close()`) khi component unmount.

---

## 3. Các Lệnh Kiểm Chứng Bắt Buộc Chạy Thực Tế
1. Chạy phân tích tĩnh và kiểm thử Go với cờ phát hiện xung đột bộ nhớ:
   ```bash
   go vet ./...
   go test -race -v ./...
   ```
2. Chạy kiểm tra kiểu dữ liệu và đóng gói giao diện Web:
   ```bash
   cd web && npx tsc --noEmit && npm run build
   ```

