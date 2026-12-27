#!/usr/bin/env bash
# ==============================================================================
# OpsControl - Release Packaging Script (Linux / macOS / WSL)
# Đóng gói tự động dự án thành Docker Image và File Bundle để mang sang VPS
# ==============================================================================
set -euo pipefail

VERSION="${1:-v1.0.0}"
OUTPUT_DIR="dist-release"

echo "==> Bắt đầu đóng gói OpsControl phiên bản: ${VERSION}"
mkdir -p "${OUTPUT_DIR}"

# 1. Build frontend React
echo "==> 1. Kiểm tra và build Frontend React tĩnh..."
cd web
npm install --silent
npm run build
cd ..

# 2. Build Docker Image
echo "==> 2. Đóng gói Docker Image opscontrol:${VERSION}..."
docker build -t "opscontrol:${VERSION}" -t "opscontrol:latest" --build-arg VERSION="${VERSION}" .

# 3. Xuất file nén Docker Image (hữu ích cho VPS không có mạng ngoài hoặc chuyển trực tiếp)
echo "==> 3. Xuất Docker Image ra file nén opscontrol-${VERSION}.tar.gz..."
docker save "opscontrol:latest" | gzip > "${OUTPUT_DIR}/opscontrol-${VERSION}.tar.gz"

# 4. Copy các file triển khai vào thư mục Release
echo "==> 4. Chuẩn bị bộ cài đặt nhanh..."
cp docker-compose.yml "${OUTPUT_DIR}/"
cp deploy/quick-install.sh "${OUTPUT_DIR}/"

# 5. Tạo hướng dẫn nhanh đính kèm
cat > "${OUTPUT_DIR}/HUONG_DAN_CAI_DAT.txt" << 'EOF'
==============================================================================
HƯỚNG DẪN TRIỂN KHAI OPSCONTROL TRÊN VPS MỚI
==============================================================================

CÁCH 1: Triển khai từ file nén Docker Image (Nhanh nhất & Không cần mạng kéo image)
1. Copy thư mục dist-release lên VPS:
   scp -r dist-release/* user@ip_vps:/opt/opscontrol/

2. Đăng nhập vào VPS:
   ssh user@ip_vps
   cd /opt/opscontrol

3. Nạp Docker Image vào hệ thống:
   docker load < opscontrol-*.tar.gz

4. Khởi động hệ thống:
   docker compose up -d

5. Lấy Setup Token và hoàn tất:
   docker compose logs opscontrol | grep "setup_token"
   Truy cập: http://<IP_VPS>:8080

------------------------------------------------------------------------------
CÁCH 2: Triển khai 1-Click bằng Script tự động
   bash quick-install.sh
==============================================================================
EOF

echo "==> Đóng gói hoàn tất! Tất cả các file đã sẵn sàng trong thư mục: ${OUTPUT_DIR}/"
ls -lh "${OUTPUT_DIR}"
