#!/usr/bin/env bash
# ==============================================================================
# OpsControl - One-Click VPS Fast Installer & Packager
# Tự động hóa 100% quy trình cài đặt và triển khai trên VPS mới tinh
# Hỗ trợ tùy chỉnh Cổng (Port) và cấu hình Tên Miền (Domain) với Reverse Proxy
# Hỗ trợ: Ubuntu, Debian, CentOS, Rocky Linux, AlmaLinux
# ==============================================================================
set -euo pipefail

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
BOLD='\033[1m'
NC='\033[0m' # No Color

INSTALL_DIR="/opt/opscontrol"
COMPOSE_FILE="${INSTALL_DIR}/docker-compose.yml"

log()   { printf "${BLUE}[INFO]${NC} %s\n" "$*"; }
ok()    { printf "${GREEN}[OK]${NC} %s\n" "$*"; }
warn()  { printf "${YELLOW}[WARN]${NC} %s\n" "$*"; }
err()   { printf "${RED}[ERR]${NC} %s\n" "$*" >&2; exit 1; }

echo -e "${CYAN}${BOLD}"
cat << 'EOF'
   ____             ______            __             __
  / __ \____  _____/ ____/___  ____  / /__________  / /
 / / / / __ \/ ___/ /   / __ \/ __ \/ __/ ___/ __ \/ / 
/ /_/ / /_/ (__  ) /___/ /_/ / / / / /_/ /  / /_/ / /  
\____/ .___/____/\____/\____/_/ /_/\__/_/   \____/_/   
    /_/                                                
   VPS Release & Resource Control Plane - Quick Installer
EOF
echo -e "${NC}"

# 1. Kiểm tra quyền Root
if [[ $EUID -ne 0 ]]; then
   err "Script yêu cầu quyền root. Vui lòng chạy lại với lệnh: sudo bash $0"
fi

# 2. Lấy IP Công Cộng của VPS
log "Đang phát hiện địa chỉ IP của VPS..."
SERVER_IP=$(curl -4 -fsSL --connect-timeout 5 https://api.ipify.org 2>/dev/null || ip -4 route get 1.1.1.1 2>/dev/null | awk '{for(i=1;i<=NF;i++) if($i=="src"){print $(i+1); exit}}' || echo "127.0.0.1")
ok "Địa chỉ IP VPS: ${BOLD}${SERVER_IP}${NC}"

# 3. Kiểm tra cổng Host Port (Mặc định 8080, nếu bận thì tự đổi sang 8088 hoặc cổng người dùng chỉ định)
HOST_PORT="${OC_HOST_PORT:-8080}"
check_port() {
    local port=$1
    if command -v ss >/dev/null 2>&1; then
        ss -tuln | grep -q ":${port} "
    elif command -v netstat >/dev/null 2>&1; then
        netstat -tuln | grep -q ":${port} "
    elif command -v lsof >/dev/null 2>&1; then
        lsof -i :${port} >/dev/null 2>&1
    else
        return 1
    fi
}

if check_port "${HOST_PORT}"; then
    warn "Cổng ${HOST_PORT} trên VPS hiện ĐÃ BỊ CHIẾM bởi một ứng dụng khác!"
    if [[ -z "${OC_HOST_PORT:-}" ]]; then
        # Thử tìm cổng trống tiếp theo (8088, 9090, 8090)
        for alt_port in 8088 9090 8090 8888; do
            if ! check_port "${alt_port}"; then
                HOST_PORT="${alt_port}"
                break
            fi
        done
        warn "Hệ thống tự động chuyển cổng sang: ${BOLD}${HOST_PORT}${NC}"
    fi
fi
ok "Cổng host sử dụng cho OpsControl: ${BOLD}${HOST_PORT}${NC}"

# 4. Kiểm tra cấu hình Domain
PANEL_DOMAIN="${OC_DOMAIN:-}"
BIND_ADDR="0.0.0.0"
SECURE_COOKIES="false"

if [[ -n "${PANEL_DOMAIN}" ]]; then
    ok "Đã cấu hình tên miền: ${BOLD}https://${PANEL_DOMAIN}${NC}"
    # Khi dùng Domain với Reverse Proxy, chỉ bind nội bộ localhost để an toàn tuyệt đối
    BIND_ADDR="127.0.0.1"
    SECURE_COOKIES="true"
fi

# 5. Kiểm tra và Cài đặt Docker & Docker Compose
if ! command -v docker >/dev/null 2>&1; then
    log "Docker chưa được cài đặt. Đang tiến hành cài đặt Docker Engine chính thức..."
    curl -fsSL https://get.docker.com | sh
    systemctl enable --now docker
    ok "Cài đặt Docker thành công!"
else
    ok "Docker đã sẵn sàng: $(docker --version)"
fi

if ! docker compose version >/dev/null 2>&1; then
    log "Cài đặt Docker Compose Plugin..."
    if command -v apt-get >/dev/null 2>&1; then
        apt-get update -qq && apt-get install -y -qq docker-compose-plugin
    elif command -v dnf >/dev/null 2>&1; then
        dnf install -y docker-compose-plugin
    fi
    ok "Docker Compose đã sẵn sàng!"
fi

# 6. Cấu hình Docker Daemon Log Rotation (Tránh đầy ổ cứng do logs)
if [[ ! -f /etc/docker/daemon.json ]]; then
    log "Cấu hình Docker Daemon (giới hạn dung lượng log tối đa 20MB)..."
    mkdir -p /etc/docker
    cat > /etc/docker/daemon.json << 'EOF'
{
  "log-driver": "local",
  "log-opts": {
    "max-size": "20m",
    "max-file": "5"
  }
}
EOF
    systemctl restart docker
    ok "Đã cấu hình Docker log rotation!"
fi

# 7. Chuẩn bị thư mục triển khai /opt/opscontrol
log "Thiết lập thư mục triển khai tại: ${INSTALL_DIR}"
mkdir -p "${INSTALL_DIR}/data"
chown -R 10001:10001 "${INSTALL_DIR}/data"
chmod 700 "${INSTALL_DIR}/data" # Chỉ user non-root 10001 của container được đọc/ghi SQLite

# 8. Tạo file docker-compose.yml tại thư mục triển khai
cat > "${COMPOSE_FILE}" << EOF
services:
  socket-proxy:
    image: tecnativa/docker-socket-proxy:v0.4.2
    container_name: opscontrol-socket-proxy
    restart: unless-stopped
    environment:
      - VERSION=1
      - INFO=1
      - CONTAINERS=1
      - IMAGES=1
      - NETWORKS=1
      - VOLUMES=1
      - BUILD=1
      - PING=1
      - POST=1
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock:ro
    networks:
      - oc_internal

  opscontrol:
    image: opscontrol:latest
    container_name: opscontrol
    restart: unless-stopped
    ports:
      - "${BIND_ADDR}:${HOST_PORT}:8080"
    environment:
      - OC_ADDR=:8080
      - OC_DATA_DIR=/data
      - OC_DOCKER_HOST=tcp://socket-proxy:2375
      - OC_DISK_PATH=/data
      - OC_SECURE_COOKIES=${SECURE_COOKIES}
      - OC_TRUST_PROXY=true
    volumes:
      - ./data:/data:rw
    depends_on:
      - socket-proxy
    networks:
      - oc_internal
    healthcheck:
      test: ["CMD", "wget", "-qO-", "http://127.0.0.1:8080/api/healthz"]
      interval: 15s
      timeout: 3s
      start_period: 5s
      retries: 3

networks:
  oc_internal:
    driver: bridge
EOF
ok "Đã tạo cấu hình Docker Compose an toàn!"

# 9. Kiểm tra Image hoặc Build Image
if docker image inspect opscontrol:latest >/dev/null 2>&1; then
    ok "Đã tìm thấy image opscontrol:latest cục bộ!"
else
    # Kiểm tra nếu thư mục hiện tại có mã nguồn để build
    SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
    PARENT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
    if [[ -f "${PARENT_DIR}/Dockerfile" ]]; then
        log "Đang đóng gói và build image opscontrol:latest từ mã nguồn..."
        docker build -t opscontrol:latest -f "${PARENT_DIR}/Dockerfile" "${PARENT_DIR}"
        ok "Build image opscontrol:latest thành công!"
    else
        warn "Không tìm thấy mã nguồn cục bộ để build. Đảm bảo bạn đã build 'docker build -t opscontrol:latest .' hoặc tải image trước đó!"
    fi
fi

# 10. Cấu hình Tường lửa (UFW nếu có)
if [[ "${BIND_ADDR}" == "0.0.0.0" ]] && command -v ufw >/dev/null 2>&1; then
    if ufw status | grep -q "Status: active"; then
        log "Mở cổng ${HOST_PORT} trên tường lửa UFW..."
        ufw allow ${HOST_PORT}/tcp comment 'OpsControl Control Plane' >/dev/null 2>&1 || true
        ok "Đã mở cổng ${HOST_PORT} trên UFW!"
    fi
fi

# 11. Khởi chạy Dịch vụ OpsControl
log "Đang khởi động OpsControl qua Docker Compose..."
cd "${INSTALL_DIR}"
docker compose up -d

# 12. Chờ ứng dụng sẵn sàng và lấy Setup Token
log "Đang kiểm tra trạng thái sức khỏe của ứng dụng (Healthcheck Gate)..."
SETUP_TOKEN=""
for i in {1..20}; do
    if curl -fsSL "http://127.0.0.1:${HOST_PORT}/api/healthz" >/dev/null 2>&1; then
        ok "OpsControl đã khởi động thành công và vượt qua Healthcheck!"
        SETUP_TOKEN=$(docker logs opscontrol 2>&1 | grep -o '"setup_token":"[^"]*"' | tail -1 | cut -d'"' -f4 || true)
        if [[ -z "${SETUP_TOKEN}" ]]; then
            SETUP_TOKEN=$(docker logs opscontrol 2>&1 | grep -i "setup token" | tail -1 || true)
        fi
        break
    fi
    sleep 2
done

# 13. Hoàn tất & In Thông Tin Bàn Giao
echo ""
echo -e "${GREEN}==============================================================================${NC}"
echo -e "${GREEN}${BOLD}   🎉 CHÚC MỪNG BẠN! OPSCONTROL ĐÃ ĐƯỢC TRIỂN KHAI THÀNH CÔNG!${NC}"
echo -e "${GREEN}==============================================================================${NC}"
echo ""
if [[ -n "${PANEL_DOMAIN}" ]]; then
    echo -e "  🌐 ${BOLD}Địa chỉ truy cập Tên Miền:${NC}  https://${PANEL_DOMAIN}"
    echo -e "  🔗 ${BOLD}Cổng kết nối nội bộ (Proxy):${NC}  http://127.0.0.1:${HOST_PORT}"
else
    echo -e "  🌐 ${BOLD}Địa chỉ truy cập Web UI:${NC}    http://${SERVER_IP}:${HOST_PORT}"
fi

if [[ -n "${SETUP_TOKEN}" ]]; then
    echo -e "  🔑 ${BOLD}Mã khởi tạo (Setup Token):${NC}  ${YELLOW}${BOLD}${SETUP_TOKEN}${NC}"
fi
echo ""
echo -e "  📁 ${BOLD}Thư mục cài đặt:${NC}         ${INSTALL_DIR}"
echo -e "  📊 ${BOLD}Xem logs hệ thống:${NC}       cd ${INSTALL_DIR} && docker compose logs -f"
echo -e "  🔄 ${BOLD}Khởi động lại:${NC}           cd ${INSTALL_DIR} && docker compose restart"
echo -e "  🛑 ${BOLD}Dừng dịch vụ:${NC}            cd ${INSTALL_DIR} && docker compose down"
echo ""

if [[ -n "${PANEL_DOMAIN}" ]]; then
    echo -e "  ${CYAN}${BOLD}Hướng dẫn hoàn tất Domain với Nginx:${NC}"
    echo -e "  Tạo file /etc/nginx/sites-available/${PANEL_DOMAIN}.conf:"
    echo -e "    server { listen 80; server_name ${PANEL_DOMAIN}; return 301 https://\$host\$request_uri; }"
    echo -e "    server { listen 443 ssl http2; server_name ${PANEL_DOMAIN};"
    echo -e "      location / { proxy_pass http://127.0.0.1:${HOST_PORT}; proxy_set_header Host \$host; proxy_set_header X-Real-IP \$remote_addr; proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for; proxy_set_header X-Forwarded-Proto \$scheme; }"
    echo -e "    }"
    echo -e "  Kích hoạt và cấp SSL: certbot --nginx -d ${PANEL_DOMAIN}"
    echo ""
fi

echo -e "  ${CYAN}${BOLD}Bước tiếp theo:${NC}"
if [[ -n "${PANEL_DOMAIN}" ]]; then
    echo -e "  1. Mở trình duyệt và truy cập: ${BOLD}https://${PANEL_DOMAIN}${NC}"
else
    echo -e "  1. Mở trình duyệt và truy cập: ${BOLD}http://${SERVER_IP}:${HOST_PORT}${NC}"
fi
echo -e "  2. Nhập mã ${BOLD}Setup Token${NC} ở trên để tạo tài khoản Quản trị viên (Admin)."
echo -e "  3. Thêm Docker Registry và bắt đầu triển khai các ứng dụng của bạn!"
echo -e "${GREEN}==============================================================================${NC}"
echo ""
