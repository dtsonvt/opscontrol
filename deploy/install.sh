#!/usr/bin/env bash
# OpsControl bootstrap for a fresh VPS (Ubuntu 22.04/24.04, Debian 12).
#
#   sudo OC_DOMAIN=panel.example.com ACME_EMAIL=you@example.com \
#        OC_IMAGE=registry.example.com/group/opscontrol:v0.1.0 \
#        ./install.sh
#
# Optional: REGISTRY_HOST / REGISTRY_USER / REGISTRY_TOKEN to log in to a
# private (e.g. self-hosted GitLab) registry before pulling OC_IMAGE.
# Safe to re-run: every step checks before it changes anything.
set -euo pipefail

STACK_NAME="opscontrol"
INSTALL_DIR="/opt/opscontrol"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

log()  { printf '\033[1;34m==>\033[0m %s\n' "$*"; }
warn() { printf '\033[1;33m[!]\033[0m %s\n' "$*"; }
die()  { printf '\033[1;31m[x]\033[0m %s\n' "$*" >&2; exit 1; }

[[ $EUID -eq 0 ]] || die "Run as root (sudo)."

# ---- 1. Inputs ----
ask() { # ask VAR "prompt"
  local var=$1 prompt=$2
  if [[ -z "${!var:-}" ]]; then
    [[ -t 0 ]] || die "$var is required (non-interactive run)."
    read -r -p "$prompt: " "$var"
  fi
  [[ -n "${!var}" ]] || die "$var must not be empty."
  export "${var?}"
}
ask OC_DOMAIN  "Panel domain (DNS A record must point to this VPS)"
ask ACME_EMAIL "Email for Let's Encrypt"
ask OC_IMAGE   "OpsControl image (e.g. registry.example.com/group/opscontrol:v0.1.0)"

# ---- 2. OS check ----
. /etc/os-release
case "${ID}:${VERSION_ID}" in
  ubuntu:22.04|ubuntu:24.04|debian:12) log "OS: ${PRETTY_NAME}" ;;
  *) warn "Untested OS ${PRETTY_NAME}; continuing." ;;
esac

# ---- 3. Base packages + firewall ----
log "Installing base packages"
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y -qq ca-certificates curl ufw fail2ban unattended-upgrades >/dev/null

log "Configuring UFW (22, 80, 443)"
ufw allow 22/tcp >/dev/null
ufw allow 80/tcp >/dev/null
ufw allow 443/tcp >/dev/null
ufw --force enable >/dev/null
warn "Ports published by Docker bypass UFW; only Traefik publishes ports in this stack."

# ---- 4. Docker Engine ----
if ! command -v docker >/dev/null 2>&1; then
  log "Installing Docker Engine (official script)"
  curl -fsSL https://get.docker.com | sh
else
  log "Docker already installed: $(docker --version)"
fi
systemctl enable --now docker >/dev/null

# Log rotation so container logs cannot fill the disk.
if [[ ! -f /etc/docker/daemon.json ]]; then
  log "Setting Docker log rotation"
  cat >/etc/docker/daemon.json <<'JSON'
{ "log-driver": "local", "log-opts": { "max-size": "20m", "max-file": "5" } }
JSON
  systemctl restart docker
fi

# ---- 5. Swarm (single node) ----
if [[ "$(docker info --format '{{.Swarm.LocalNodeState}}')" != "active" ]]; then
  ADDR="$(ip -4 route get 1.1.1.1 | awk '{for(i=1;i<=NF;i++) if($i=="src"){print $(i+1); exit}}')"
  log "Initialising Docker Swarm on ${ADDR}"
  docker swarm init --advertise-addr "${ADDR}" >/dev/null
else
  log "Swarm already active"
fi

# ---- 6. Registry login (optional) ----
if [[ -n "${REGISTRY_HOST:-}" && -n "${REGISTRY_USER:-}" && -n "${REGISTRY_TOKEN:-}" ]]; then
  log "Logging in to ${REGISTRY_HOST}"
  printf '%s' "${REGISTRY_TOKEN}" | docker login "${REGISTRY_HOST}" -u "${REGISTRY_USER}" --password-stdin >/dev/null
fi

# ---- 7. Deploy the stack ----
mkdir -p "${INSTALL_DIR}"
if [[ -f "${SCRIPT_DIR}/stack.yml" ]]; then
  cp "${SCRIPT_DIR}/stack.yml" "${INSTALL_DIR}/stack.yml"
elif [[ -n "${OC_STACK_URL:-}" ]]; then
  curl -fsSL "${OC_STACK_URL}" -o "${INSTALL_DIR}/stack.yml"
else
  die "stack.yml not found next to install.sh and OC_STACK_URL not set."
fi

# Persist inputs so upgrades can re-run `docker stack deploy` with the same values.
umask 077
cat >"${INSTALL_DIR}/.env" <<EOF
OC_DOMAIN=${OC_DOMAIN}
ACME_EMAIL=${ACME_EMAIL}
OC_IMAGE=${OC_IMAGE}
EOF

log "Deploying stack '${STACK_NAME}'"
docker stack deploy -c "${INSTALL_DIR}/stack.yml" --with-registry-auth --prune "${STACK_NAME}"

# ---- 8. Wait for the panel ----
log "Waiting for OpsControl to become healthy (up to 3 minutes)"
for _ in $(seq 1 36); do
  if docker service ps "${STACK_NAME}_opscontrol" --filter desired-state=running \
       --format '{{.CurrentState}}' 2>/dev/null | grep -q '^Running'; then
    if curl -fsSk --resolve "${OC_DOMAIN}:443:127.0.0.1" "https://${OC_DOMAIN}/api/healthz" >/dev/null 2>&1; then
      log "Done. Open https://${OC_DOMAIN} and create the admin account."
      TOKEN="$(docker service logs --raw "${STACK_NAME}_opscontrol" 2>/dev/null \
        | grep -o '"setup_token":"[^"]*"' | tail -1 | cut -d'"' -f4 || true)"
      [[ -n "${TOKEN}" ]] && log "Setup token: ${TOKEN}"
      exit 0
    fi
  fi
  sleep 5
done
warn "Panel not healthy yet. Check: docker service ps ${STACK_NAME}_opscontrol --no-trunc"
warn "and: docker service logs ${STACK_NAME}_opscontrol"
exit 1
