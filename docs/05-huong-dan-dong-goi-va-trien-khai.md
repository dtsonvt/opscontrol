# Hướng Dẫn Đóng Gói Và Triển Khai OpsControl Lên VPS Mới (1-Click Deploy)

Tài liệu này cung cấp hướng dẫn chi tiết, từng bước từ việc **đóng gói dự án** thành gói cài đặt độc lập cho đến **triển khai tự động 1-lệnh** lên máy chủ VPS mới tinh (hỗ trợ Ubuntu 22.04/24.04, Debian 12, CentOS/Rocky Linux).

---

## 1. Kiến Trúc Đóng Gói (Packaging Architecture)

OpsControl được thiết kế theo tiêu chí **"Zero-Dependency & Self-Contained"**:
- **Multi-stage Dockerfile**:
  - Giai đoạn 1: Node 22 Alpine build mã nguồn React 19 + TypeScript + Tailwind CSS thành thư mục tĩnh `web/dist`.
  - Giai đoạn 2: Golang 1.24 Alpine nhúng toàn bộ frontend vào binary Go thông qua `embed.FS` và biên dịch CGO tĩnh (`-static`).
  - Giai đoạn 3: Alpine 3.21 Runtime siêu gọn nhẹ ($\approx 35\text{MB}$), chạy với user không đặc quyền (`USER 10001:10001`).
- **An toàn tuyệt đối qua `docker-socket-proxy`**:
  - OpsControl không bao giờ mount trực tiếp raw socket Docker vào ứng dụng mà giao tiếp qua `docker-socket-proxy` qua TCP nội bộ.
  - Ngăn ngừa hoàn toàn nguy cơ container escape hoặc thao tác ngoài quyền hạn.

---

## 2. Cách 1: Triển Khai 1-Click Bằng Script Tự Động (Khuyên Dùng Nhất)

Đây là phương pháp đơn giản nhất khi bạn vừa mua một VPS mới tinh.

### Bước 1: Sao chép mã nguồn lên VPS
Trên máy tính cá nhân của bạn, đẩy code lên Git hoặc copy thư mục dự án lên VPS:
```bash
# Cách 1: Dùng SCP để copy toàn bộ thư mục lên VPS
scp -r OpsControl root@<IP_VPS>:/opt/opscontrol

# Hoặc Cách 2: SSH vào VPS và clone repo từ Git
ssh root@<IP_VPS>
git clone <URL_REPO_CUA_BAN> /opt/opscontrol
cd /opt/opscontrol
```

### Bước 2: Chạy Script cài đặt 1-lệnh
Trên VPS, chỉ cần chạy một lệnh duy nhất:
```bash
bash deploy/quick-install.sh
```

**Script sẽ tự động hoàn toàn:**
1. Cài đặt Docker Engine chính hãng và Docker Compose nếu VPS chưa có.
2. Tối ưu cấu hình Docker log rotation (giới hạn 20MB/file để không bao giờ làm tràn ổ cứng VPS).
3. Khởi tạo cấu hình bảo mật `docker-socket-proxy` và `opscontrol`.
4. Mở cổng tường lửa UFW (8080).
5. Khởi động dịch vụ, chờ vượt qua Healthcheck Gate và in ra màn hình:
   - 🌐 **Đường link Web UI**: `http://<IP_VPS>:8080`
   - 🔑 **Mã Setup Token**: Mã xác thực bí mật để bạn tạo tài khoản Admin.

---

## 3. Cách 2: Triển Khai Thủ Công Bằng Docker Compose (Đổi Cổng & Cấu Hình Domain)

Nếu cổng `8080` trên VPS đã bị dịch vụ khác sử dụng, bạn có thể dễ dàng map sang một cổng khác (ví dụ `8088` hoặc `9090`), hoặc trỏ Domain qua Reverse Proxy (Nginx / Caddy / Cloudflare Tunnel) để truy cập qua **HTTPS (Port 443 tiêu chuẩn)**.

### Trường Hợp A: Đổi sang Cổng khác (Ví dụ 8088)
Trong `docker-compose.yml`, chỉ cần sửa dòng `ports`:
```yaml
    ports:
      - "8088:8080" # VPS nhận ở cổng 8088
```

### Trường Hợp B: Sử Dụng Domain & Reverse Proxy (Khuyên Dùng Cho Production)
Khi dùng Domain (ví dụ `panel.yourdomain.com`), OpsControl chỉ cần bind vào localhost `127.0.0.1:8088` nội bộ và bật chế độ `OC_SECURE_COOKIES=true` + `OC_TRUST_PROXY=true`:

```yaml
    ports:
      - "127.0.0.1:8088:8080" # Chỉ lắng nghe nội bộ, không mở cổng ra Internet!
    environment:
      - OC_ADDR=:8080
      - OC_DATA_DIR=/data
      - OC_DOCKER_HOST=tcp://socket-proxy:2375
      - OC_DISK_PATH=/data
      - OC_SECURE_COOKIES=true # Bắt buộc bật true khi chạy HTTPS
      - OC_TRUST_PROXY=true    # Nhận diện IP thực qua X-Forwarded-For
```

#### 1. Cấu hình Nginx + SSL Certbot miễn phí:
File cấu hình sẵn có tại `deploy/nginx-opscontrol.conf`:
```nginx
server {
    listen 80;
    server_name panel.yourdomain.com;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name panel.yourdomain.com;

    location / {
        proxy_pass http://127.0.0.1:8088;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```
Lấy chứng chỉ SSL tự động: `certbot --nginx -d panel.yourdomain.com`.

#### 2. Cấu hình Caddy (Tự động xin và gia hạn SSL 100%):
Thêm vào `/etc/caddy/Caddyfile`:
```caddy
panel.yourdomain.com {
    reverse_proxy 127.0.0.1:8088
}
```
Khởi động lại Caddy: `systemctl reload caddy`.

---

## 4. Cách 3: Đóng Gói Thành File Nén (Offline / Air-Gapped Release)

Phù hợp khi bạn muốn mang bản cài đặt sang một VPS nội bộ, không có kết nối internet ra bên ngoài để pull image.

### Bước 1: Đóng gói tại máy phát triển
- Trên Windows PowerShell:
  ```powershell
  .\scripts\package-release.ps1 -Version v1.0.0
  ```
- Trên Linux / macOS:
  ```bash
  bash scripts/package-release.sh v1.0.0
  ```

Script sẽ tạo thư mục `dist-release/` chứa:
- `opscontrol-v1.0.0.tar.gz` (Docker Image đã nén)
- `docker-compose.yml`
- `quick-install.sh`

### Bước 2: Chuyển lên VPS và nạp Image
```bash
# Chuyển thư mục dist-release lên VPS
scp -r dist-release/* root@<IP_VPS>:/opt/opscontrol/

# Đăng nhập vào VPS
ssh root@<IP_VPS>
cd /opt/opscontrol

# Nạp Image vào Docker Engine của VPS (không tốn băng thông tải từ mạng)
docker load < opscontrol-v1.0.0.tar.gz

# Khởi chạy hệ thống
docker compose up -d
```

---

## 5. Thiết Lập Ban Đầu (First-Time Setup)

1. Mở trình duyệt và truy cập: `http://<IP_VPS>:8080`
2. Màn hình Chào mừng & Cài đặt sẽ yêu cầu bạn nhập:
   - **Mã Setup Token** (đã lấy được từ bước trên).
   - **Tên đăng nhập Quản trị viên** (Admin Username).
   - **Mật khẩu Quản trị viên** (Mật khẩu được băm bằng PBKDF2-SHA256 với 600.000 vòng lặp).
3. Đăng nhập vào hệ thống và bắt đầu sử dụng:
   - Thêm Docker Registry cá nhân (GitLab / Docker Hub / GitHub GHCR).
   - Tạo Application và cấu hình Rolling Release / Healthcheck Gate.
   - Sao chép Webhook URL gắn vào CI/CD Pipeline.

---

## 6. Các Lệnh Vận Hành & Bảo Trì Hàng Ngày

Tất cả thao tác quản trị đều nằm trong thư mục `/opt/opscontrol`:

| Thao tác | Câu lệnh |
| :--- | :--- |
| **Xem logs thời gian thực** | `cd /opt/opscontrol && docker compose logs -f` |
| **Kiểm tra trạng thái container** | `cd /opt/opscontrol && docker compose ps` |
| **Khởi động lại Control Plane** | `cd /opt/opscontrol && docker compose restart` |
| **Cập nhật phiên bản mới** | `git pull && docker compose build && docker compose up -d` |
| **Sao lưu CSDL SQLite** | `cp /opt/opscontrol/data/opscontrol.db /opt/backup/$(date +%F).db` |
| **Dọn dẹp tài nguyên thủ công** | Nhấn nút **Prune Now** trên giao diện Settings của Web UI |

---

## 7. Khuyến Nghị Bảo Mật Máy Chủ Sau Khi Cài Đặt (Server Hardening)

Để bảo vệ tối đa máy chủ VPS của bạn:
1. **Bật Tường lửa UFW**: Chỉ mở cổng SSH (22 hoặc cổng tùy chỉnh) và cổng dịch vụ (8080 hoặc 80/443).
   ```bash
   ufw default deny incoming
   ufw default allow outgoing
   ufw allow 22/tcp
   ufw allow 8080/tcp
   ufw enable
   ```
2. **Cài đặt Fail2ban**: Chống tấn công dò quét mật khẩu SSH và brute-force:
   ```bash
   apt-get install -y fail2ban
   systemctl enable --now fail2ban
   ```
3. **Chạy qua HTTPS với Tên miền (Domain)**:
   Nếu có Domain, bạn có thể trỏ bản ghi DNS A về IP VPS và sử dụng Caddy, Nginx hoặc Traefik làm Reverse Proxy để tự động lấy chứng chỉ Let's Encrypt SSL miễn phí. Khi đó, hãy đổi `OC_SECURE_COOKIES=true` trong `docker-compose.yml` để tăng cường bảo mật cookie phiên.
