# syntax=docker/dockerfile:1

# ---- 1. Build the React UI ----
FROM node:22-alpine AS web
WORKDIR /src/web
COPY web/package.json web/package-lock.json ./
RUN npm ci
COPY web/ ./
RUN npm run build

# ---- 2. Build the Go binary (CGO for SQLite) ----
FROM golang:1.24-alpine AS build
RUN apk add --no-cache gcc musl-dev
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
COPY --from=web /src/web/dist ./web/dist
ARG VERSION=dev
RUN CGO_ENABLED=1 go build -trimpath \
      -ldflags "-s -w -linkmode external -extldflags '-static' -X main.version=${VERSION}" \
      -o /out/opscontrol ./cmd/opscontrol

# ---- 3. Minimal runtime ----
FROM alpine:3.21
RUN apk add --no-cache ca-certificates tzdata wget \
 && adduser -D -H -u 10001 opscontrol \
 && mkdir /data && chown 10001:10001 /data
COPY --from=build /out/opscontrol /usr/local/bin/opscontrol
ENV OC_ADDR=:8080 OC_DATA_DIR=/data
# A new named volume inherits /data's ownership, so the non-root user can write.
VOLUME /data
USER 10001
EXPOSE 8080
# Docker access goes through docker-socket-proxy over TCP (see deploy/stack.yml),
# so the process never needs the raw socket or root.
HEALTHCHECK --interval=15s --timeout=3s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/api/healthz || exit 1
ENTRYPOINT ["/usr/local/bin/opscontrol"]
