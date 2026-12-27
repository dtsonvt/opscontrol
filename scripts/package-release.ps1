# ==============================================================================
# OpsControl - Release Packaging Script (Windows PowerShell)
# Đóng gói tự động dự án thành Docker Image và File Bundle để mang sang VPS
# ==============================================================================
param (
    [string]$Version = "v1.0.0"
)

$ErrorActionPreference = "Stop"
$OutputDir = "dist-release"

Write-Host "==> Bắt đầu đóng gói OpsControl phiên bản: $Version" -ForegroundColor Cyan

# Tạo thư mục output
if (-not (Test-Path $OutputDir)) {
    New-Item -ItemType Directory -Path $OutputDir | Out-Null
}

# 1. Build Frontend React
Write-Host "==> 1. Kiểm tra và build Frontend React tĩnh..." -ForegroundColor Yellow
Push-Location web
npm run build
Pop-Location

# 2. Build Docker Image (nếu Docker Desktop đang chạy)
if (Get-Command docker -ErrorAction SilentlyContinue) {
    Write-Host "==> 2. Đóng gói Docker Image opscontrol:$Version..." -ForegroundColor Yellow
    docker build -t "opscontrol:$Version" -t "opscontrol:latest" --build-arg VERSION="$Version" .
    
    Write-Host "==> 3. Xuất Docker Image ra file nén $OutputDir/opscontrol-$Version.tar.gz..." -ForegroundColor Yellow
    docker save opscontrol:latest | gzip > "$OutputDir/opscontrol-$Version.tar.gz"
} else {
    Write-Host "[!] Không tìm thấy Docker trên máy chủ, bỏ qua bước build Docker Image." -ForegroundColor DarkYellow
}

# 3. Copy các file triển khai vào thư mục Release
Write-Host "==> 4. Chuẩn bị bộ cài đặt nhanh..." -ForegroundColor Yellow
Copy-Item "docker-compose.yml" -Destination "$OutputDir/" -Force
Copy-Item "deploy/quick-install.sh" -Destination "$OutputDir/" -Force

# 4. Tạo file hướng dẫn
$GuideContent = @"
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
"@
Set-Content -Path "$OutputDir/HUONG_DAN_CAI_DAT.txt" -Value $GuideContent -Encoding UTF8

Write-Host "==> Đóng gói hoàn tất! Các file đã sẵn sàng trong thư mục: $OutputDir/" -ForegroundColor Green
Get-ChildItem -Path $OutputDir
