#!/usr/bin/env bash
# ==============================================================================
# OpsControl - One-Click VPS Quick Installer
# Automates Docker Compose deployment on a fresh Linux VPS.
# Supports custom host port (OC_HOST_PORT) and domain reverse proxy (OC_DOMAIN).
# Supported OS: Ubuntu, Debian, CentOS, Rocky Linux, AlmaLinux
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

log()   { printf "${BLUE}[INFO]${NC} %b\n" "$*"; }
ok()    { printf "${GREEN}[OK]${NC} %b\n" "$*"; }
warn()  { printf "${YELLOW}[WARN]${NC} %b\n" "$*"; }
err()   { printf "${RED}[ERR]${NC} %b\n" "$*" >&2; exit 1; }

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

# 1. Verify root privileges
if [[ $EUID -ne 0 ]]; then
   err "Root privileges are required. Please re-run with: sudo bash $0"
fi

# 2. Detect public IP address
log "Detecting VPS public IP address..."
SERVER_IP=$(curl -4 -fsSL --connect-timeout 5 https://api.ipify.org 2>/dev/null || ip -4 route get 1.1.1.1 2>/dev/null | awk '{for(i=1;i<=NF;i++) if($i=="src"){print $(i+1); exit}}' || echo "127.0.0.1")
ok "VPS IP address: ${BOLD}${SERVER_IP}${NC}"

# 3. Select host port (reuse existing OpsControl port on upgrades; auto-fallback if occupied by another app)
HOST_PORT="${OC_HOST_PORT:-8080}"
EXISTING_OC_PORT=""
if command -v docker >/dev/null 2>&1 && docker inspect opscontrol >/dev/null 2>&1; then
    EXISTING_OC_PORT="$(docker port opscontrol 8080/tcp 2>/dev/null | head -n1 | awk -F: '{print $NF}' || true)"
    if [[ -z "${OC_HOST_PORT:-}" && -n "${EXISTING_OC_PORT}" ]]; then
        HOST_PORT="${EXISTING_OC_PORT}"
    fi
fi

check_port() {
    local port=$1
    if command -v ss >/dev/null 2>&1; then
        ss -tuln | grep -qE "[:.]${port}[[:space:]]"
    elif command -v netstat >/dev/null 2>&1; then
        netstat -tuln | grep -qE "[:.]${port}[[:space:]]"
    elif command -v lsof >/dev/null 2>&1; then
        lsof -i ":${port}" >/dev/null 2>&1
    else
        return 1
    fi
}

if check_port "${HOST_PORT}"; then
    if [[ -n "${EXISTING_OC_PORT}" && "${HOST_PORT}" == "${EXISTING_OC_PORT}" ]]; then
        ok "Reusing existing OpsControl host port: ${BOLD}${HOST_PORT}${NC}"
    else
        warn "Host port ${HOST_PORT} is already in use by another process!"
        if [[ -z "${OC_HOST_PORT:-}" ]]; then
            for alt_port in 8088 9090 8090 8888; do
                if ! check_port "${alt_port}"; then
                    HOST_PORT="${alt_port}"
                    break
                fi
            done
            warn "Automatically switched host port to: ${BOLD}${HOST_PORT}${NC}"
        fi
    fi
fi
ok "Host port selected for OpsControl: ${BOLD}${HOST_PORT}${NC}"

# 4. Domain configuration (optional)
PANEL_DOMAIN="${OC_DOMAIN:-}"
BIND_ADDR="0.0.0.0"
SECURE_COOKIES="false"

if [[ -n "${PANEL_DOMAIN}" ]]; then
    ok "Domain configured: ${BOLD}https://${PANEL_DOMAIN}${NC}"
    # Bind to localhost only when running behind a TLS reverse proxy
    BIND_ADDR="127.0.0.1"
    SECURE_COOKIES="true"
fi

# 5. Install Docker & Docker Compose if missing
if ! command -v docker >/dev/null 2>&1; then
    log "Docker is not installed. Installing official Docker Engine..."
    curl -fsSL https://get.docker.com | sh
    systemctl enable --now docker
    ok "Docker installed successfully!"
else
    ok "Docker is ready: $(docker --version)"
fi

if ! docker compose version >/dev/null 2>&1; then
    log "Installing Docker Compose plugin..."
    if command -v apt-get >/dev/null 2>&1; then
        apt-get update -qq && apt-get install -y -qq docker-compose-plugin
    elif command -v dnf >/dev/null 2>&1; then
        dnf install -y docker-compose-plugin
    fi
    ok "Docker Compose plugin is ready!"
fi

# 6. Configure Docker daemon log rotation (prevents logs from filling disk)
if [[ ! -f /etc/docker/daemon.json ]]; then
    log "Configuring Docker log rotation (max 20MB x 5 files)..."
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
    ok "Docker log rotation configured!"
fi

# 7. Prepare data directory with strict ownership for non-root UID 10001
log "Preparing installation directory: ${INSTALL_DIR}"
mkdir -p "${INSTALL_DIR}/data"
chown -R 10001:10001 "${INSTALL_DIR}/data"
chmod 700 "${INSTALL_DIR}/data"

# 8. Generate docker-compose.yml using docker-socket-proxy
IMAGE_NAME="${OC_IMAGE:-opscontrol:latest}"
WT_URL=""
WT_TOKEN=""
COMPOSE_PROFILE=""

if [[ -n "${OC_IMAGE:-}" ]]; then
    if command -v openssl >/dev/null 2>&1; then
        WT_TOKEN="$(openssl rand -hex 24)"
    else
        WT_TOKEN="$(od -An -tx1 -N24 /dev/urandom | tr -d ' \n')"
    fi
    WT_URL="http://watchtower:8080"
    COMPOSE_PROFILE="autoupdate"
    umask 077
    cat > "${INSTALL_DIR}/.env" << ENVEOF
OC_IMAGE=${IMAGE_NAME}
OC_WATCHTOWER_URL=${WT_URL}
OC_WATCHTOWER_TOKEN=${WT_TOKEN}
ENVEOF
    ok "Enabled Watchtower sidecar for one-click UI self-updates!"
fi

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
    image: ${IMAGE_NAME}
    container_name: opscontrol
    restart: unless-stopped
    labels:
      - "com.centurylinklabs.watchtower.enable=true"
    ports:
      - "${BIND_ADDR}:${HOST_PORT}:8080"
    environment:
      - OC_ADDR=:8080
      - OC_DATA_DIR=/data
      - OC_DOCKER_HOST=tcp://socket-proxy:2375
      - OC_DISK_PATH=/data
      - OC_SECURE_COOKIES=${SECURE_COOKIES}
      - OC_TRUST_PROXY=true
      - OC_WATCHTOWER_URL=\${OC_WATCHTOWER_URL:-}
      - OC_WATCHTOWER_TOKEN=\${OC_WATCHTOWER_TOKEN:-}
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

  watchtower:
    image: nickfedor/watchtower:latest
    container_name: opscontrol-watchtower
    profiles: ["autoupdate"]
    restart: unless-stopped
    command: ["--http-api-update", "--label-enable", "--cleanup"]
    environment:
      - DOCKER_HOST=tcp://socket-proxy:2375
      - WATCHTOWER_HTTP_API_TOKEN=\${OC_WATCHTOWER_TOKEN:-}
    depends_on:
      - socket-proxy
    networks:
      - oc_internal

networks:
  oc_internal:
    driver: bridge
EOF
chmod 600 "${COMPOSE_FILE}"
ok "Generated Docker Compose configuration with socket-proxy!"

# 9. Pull configured registry image, verify local image, or build from source
if [[ -n "${OC_IMAGE:-}" ]]; then
    log "Pulling image ${OC_IMAGE}..."
    docker pull "${OC_IMAGE}"
    ok "Pulled ${OC_IMAGE} successfully!"
elif docker image inspect opscontrol:latest >/dev/null 2>&1; then
    ok "Found local image opscontrol:latest!"
else
    SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
    PARENT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
    if [[ -f "${PARENT_DIR}/Dockerfile" ]]; then
        log "Building image opscontrol:latest from source..."
        docker build -t opscontrol:latest -f "${PARENT_DIR}/Dockerfile" "${PARENT_DIR}"
        ok "Image opscontrol:latest built successfully!"
    else
        warn "Local source not found. Make sure opscontrol:latest is built or loaded before starting."
    fi
fi

# 10. Open UFW port if binding directly on public interface
if [[ "${BIND_ADDR}" == "0.0.0.0" ]] && command -v ufw >/dev/null 2>&1; then
    if ufw status | grep -q "Status: active"; then
        log "Allowing TCP port ${HOST_PORT} in UFW..."
        ufw allow "${HOST_PORT}/tcp" comment 'OpsControl Control Plane' >/dev/null 2>&1 || true
        ok "Allowed port ${HOST_PORT} in UFW!"
    fi
fi

# 11. Start services
log "Starting OpsControl via Docker Compose..."
cd "${INSTALL_DIR}"
if [[ -n "${COMPOSE_PROFILE}" ]]; then
    docker compose --profile "${COMPOSE_PROFILE}" up -d
else
    docker compose up -d
fi

# 12. Wait for healthcheck and retrieve first-run setup token
log "Waiting for healthcheck gate..."
SETUP_TOKEN=""
for _ in {1..20}; do
    if curl -fsSL "http://127.0.0.1:${HOST_PORT}/api/healthz" >/dev/null 2>&1; then
        ok "OpsControl is up and passed the healthcheck!"
        SETUP_TOKEN=$(docker logs opscontrol 2>&1 | grep -o '"setup_token":"[^"]*"' | tail -1 | cut -d'"' -f4 || true)
        if [[ -z "${SETUP_TOKEN}" ]]; then
            SETUP_TOKEN=$(docker logs opscontrol 2>&1 | grep -i "setup token" | tail -1 || true)
        fi
        break
    fi
    sleep 2
done

# 13. Print summary
echo ""
echo -e "${GREEN}==============================================================================${NC}"
echo -e "${GREEN}${BOLD}   OpsControl has been deployed successfully!${NC}"
echo -e "${GREEN}==============================================================================${NC}"
echo ""
if [[ -n "${PANEL_DOMAIN}" ]]; then
    echo -e "  Domain URL:            https://${PANEL_DOMAIN}"
    echo -e "  Local Proxy Upstream:  http://127.0.0.1:${HOST_PORT}"
else
    echo -e "  Web UI URL:            http://${SERVER_IP}:${HOST_PORT}"
fi

if [[ -n "${SETUP_TOKEN}" ]]; then
    echo -e "  Setup Token:           ${YELLOW}${BOLD}${SETUP_TOKEN}${NC}"
fi
echo ""
echo -e "  Install Directory:     ${INSTALL_DIR}"
echo -e "  Follow Logs:           cd ${INSTALL_DIR} && docker compose logs -f"
echo -e "  Restart:               cd ${INSTALL_DIR} && docker compose restart"
echo -e "  Stop:                  cd ${INSTALL_DIR} && docker compose down"
echo ""

if [[ -n "${PANEL_DOMAIN}" ]]; then
    echo -e "  ${CYAN}${BOLD}Finish Domain Setup with Nginx:${NC}"
    echo -e "  Create /etc/nginx/sites-available/${PANEL_DOMAIN}.conf:"
    echo -e "    server { listen 80; server_name ${PANEL_DOMAIN}; return 301 https://\$host\$request_uri; }"
    echo -e "    server { listen 443 ssl http2; server_name ${PANEL_DOMAIN};"
    echo -e "      location / { proxy_pass http://127.0.0.1:${HOST_PORT}; proxy_set_header Host \$host; proxy_set_header X-Real-IP \$remote_addr; proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for; proxy_set_header X-Forwarded-Proto \$scheme; }"
    echo -e "    }"
    echo -e "  Issue SSL certificate: certbot --nginx -d ${PANEL_DOMAIN}"
    echo ""
fi

echo -e "  ${CYAN}${BOLD}Next Steps:${NC}"
if [[ -n "${PANEL_DOMAIN}" ]]; then
    echo -e "  1. Open https://${PANEL_DOMAIN} in your browser."
else
    echo -e "  1. Open http://${SERVER_IP}:${HOST_PORT} in your browser."
fi
echo -e "  2. Enter the Setup Token above to create your admin account."
echo -e "  3. Add a Docker registry and start deploying your apps."
echo -e "${GREEN}==============================================================================${NC}"
echo ""
