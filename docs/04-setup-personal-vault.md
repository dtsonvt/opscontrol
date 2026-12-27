# 04. Thiết Kế & Cấu Hình Repo 2: Kho Mật Khẩu Cá Nhân (`PersonalVault`)

Tài liệu này dùng để khởi tạo nhanh **Repo thứ 2 (`PersonalVault`)** chạy độc lập hoàn toàn với các ứng dụng khác trên VPS.

---

## 1. Kiến Trúc An Ninh (Zero-Knowledge + Mạng Riêng Ảo)

1. **Client-Side Encryption (Zero-Knowledge)**:
   - Mật khẩu được mã hoá bằng **AES-256** ngay trên điện thoại / máy tính của anh thông qua khoá dẫn xuất **Argon2id / PBKDF2 (600.000 vòng)** từ Master Password.
   - VPS chỉ nhận và lưu trữ bản mã (Ciphertext). Kể cả người có quyền `root` trên VPS cũng không thể giải mã.
2. **Đóng Kín Cổng Internet Với Tailscale**:
   - Container Vaultwarden chỉ bind vào `127.0.0.1:8080`.
   - Truy cập từ điện thoại và laptop qua mạng nội bộ ảo **Tailscale** kèm chứng chỉ HTTPS chính thức miễn phí (`https://<ten-vps>.<tailnet>.ts.net`).

---

## 2. Cấu Trúc Thư Mục Repo `PersonalVault`

```text
PersonalVault/
├── docker-compose.yml       # Cấu hình container Vaultwarden siêu nhẹ (~35MB RAM)
├── .env.example             # Mẫu cấu hình biến môi trường an ninh
├── scripts/
│   ├── backup.sh            # Script nén & sao lưu dữ liệu mã hoá
│   └── restore.sh           # Script khôi phục dữ liệu trong 10 giây
└── README.md                # Hướng dẫn vận hành
```

---

## 3. Nội Dung File Cấu Hình Chuẩn

### `docker-compose.yml`
```yaml
services:
  vaultwarden:
    image: vaultwarden/server:latest
    container_name: personal-vault
    restart: unless-stopped
    security_opt:
      - no-new-privileges:true
    environment:
      - DOMAIN=${VAULT_DOMAIN:-https://localhost}
      - SIGNUPS_ALLOWED=${SIGNUPS_ALLOWED:-false}
      - INVITATIONS_ALLOWED=false
      - SHOW_PASSWORD_HINT=false
      - WEBSOCKET_ENABLED=true
      - LOG_LEVEL=warn
      - EXTENDED_LOGGING=true
    volumes:
      - ./vw-data:/data
    ports:
      - "127.0.0.1:8080:80"
    deploy:
      resources:
        limits:
          memory: 128M
          cpus: "0.50"
```

### `scripts/backup.sh`
```bash
#!/usr/bin/env bash
set -euo pipefail

BACKUP_DIR="./backups"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
OUT_FILE="${BACKUP_DIR}/vault_backup_${TIMESTAMP}.tar.gz"

mkdir -p "${BACKUP_DIR}"
tar -czf "${OUT_FILE}" ./vw-data
chmod 600 "${OUT_FILE}"

echo "[OK] Đã tạo bản sao lưu an toàn tại: ${OUT_FILE}"
```

### `scripts/restore.sh`
```bash
#!/usr/bin/env bash
set -euo pipefail

if [ $# -lt 1 ]; then
    echo "Cách dùng: ./scripts/restore.sh <duong_dan_file_backup.tar.gz>"
    exit 1
fi

BACKUP_FILE="$1"
docker compose down
rm -rf ./vw-data
tar -xzf "${BACKUP_FILE}"
docker compose up -d

echo "[OK] Đã khôi phục dữ liệu thành công và khởi động lại Vaultwarden!"
```

---

## 4. Quy Trình Khởi Tạo & Sao Lưu 2 Tầng

1. **Lần đầu khởi chạy**:
   - Đặt `SIGNUPS_ALLOWED=true` trong `.env`, chạy `docker compose up -d`.
   - Bật HTTPS trên Tailscale: `sudo tailscale serve --bg 8080`.
   - Mở trình duyệt vào `https://<ten-vps>.<tailnet>.ts.net`, tạo tài khoản cá nhân với **Master Password** mạnh và bật **2FA (Authenticator App)**.
   - Sửa lại `SIGNUPS_ALLOWED=false` trong `.env` và chạy `docker compose up -d` để khoá vĩnh viễn tính năng đăng ký mới.
2. **Chiến lược Backup 2 tầng**:
   - **Tầng 1 (Độc lập với VPS)**: Định kỳ vào App Bitwarden trên điện thoại/máy tính $\rightarrow$ **Settings $\rightarrow$ Export Vault $\rightarrow$ Encrypted JSON (Password Protected)** và lưu file `.json` lên Google Drive / iCloud / USB.
   - **Tầng 2 (Trên VPS)**: Chạy `./scripts/backup.sh` định kỳ để nén thư mục `./vw-data`.

