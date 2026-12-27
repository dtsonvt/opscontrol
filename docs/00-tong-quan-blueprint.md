# Workspace Blueprint: Hệ Sinh Thái Quản Trị VPS Cá Nhân (OpsControl & PersonalVault)

Thư mục này chứa toàn bộ **Concept, Kiến trúc, Tech Stack, Kế hoạch triển khai (Implementation Plan), Kịch bản kiểm thử (Test & Security Plan), Quy tắc Agent (`AGENTS.md`) và Bộ kỹ năng (`.agents/skills/`)** đã được đóng gói hoàn chỉnh.

> **Cách sử dụng để tạo Workspace mới**:
> 1. Anh có thể copy toàn bộ thư mục `workspace-blueprint` này ra ngoài thành thư mục dự án mới (ví dụ: `./OpsControl` hoặc `./OpsControl`).
> 2. Mở thư mục mới đó bằng **Antigravity IDE**.
> 3. Agent trong workspace mới sẽ tự động nạp `AGENTS.md` và `.agents/skills/`, hiểu ngay 100% ngữ cảnh để bắt đầu code mà không cần giải thích lại từ đầu.

---

## 1. Cấu Trúc Thư Mục Blueprint

```text
workspace-blueprint/
├── AGENTS.md                                  # Quy tắc bắt buộc cho AI Agent (Kiến trúc + SonarQube Go/TS)
├── README.md                                  # Tổng quan Blueprint & Hướng dẫn bắt đầu nhanh
├── docs/
│   ├── 01-concept-va-techstack.md             # Concept cốt lõi, Thành phần hệ thống & Tech Stack
│   ├── 02-ke-hoach-trien-khai.md              # Lộ trình triển khai 4 Phase & Thiết kế UI/UX Dashboard
│   ├── 03-ke-hoach-test-va-sonarqube.md       # Test Cases, Edge Cases, Security Bugs & SonarQube Matrix
│   ├── 04-setup-personal-vault.md             # Thiết kế & Cấu hình Repo 2: Kho mật khẩu Vaultwarden
│   └── sonarqube/                             # Bộ catalog quy chuẩn SonarQube (Go, TS, JS, HTML, CSS)
└── .agents/
    └── skills/
        ├── ops-release-engineer/
        │   └── SKILL.md                       # Skill triển khai Docker API, Rolling Release & Rollback
        ├── ui-dashboard-designer/
        │   └── SKILL.md                       # Skill thiết kế UI/UX Modern Cloud/Material Dashboard
        └── security-sonarqube-auditor/
            └── SKILL.md                       # Skill kiểm thử bảo mật & rà soát SonarQube Blocker/High
```

---

## 2. Tóm Tắt Nhanh 2 Dự Án Mục Tiêu

### Dự án 1: OpsControl (Ứng dụng trung gian quản lý Release & Tài nguyên VPS)
- **Mục tiêu**: Thay thế các công cụ nặng nề (Kubernetes, Portainer) bằng một Single Binary siêu nhẹ (~15–25MB RAM) chạy trên VPS, giúp:
  1. **Release linh hoạt**: Nhận Webhook từ GitLab/GitHub hoặc bấm nút trên Web UI $\rightarrow$ Kéo Docker Image mới $\rightarrow$ Kiểm tra Healthcheck Gate $\rightarrow$ Chuyển lưu lượng không gián đoạn (Zero-downtime).
  2. **Rollback tức thì**: Lưu lịch sử các bản phát hành (`release_history`), cho phép **1-Click Rollback** về bất kỳ phiên bản image cũ nào trong $\le 5$ giây.
  3. **Kiểm soát tài nguyên chủ động**: Giám sát realtime CPU, RAM, Disk, I/O của VPS và từng container; ép trần RAM/CPU (`Memory`, `NanoCPUs`); tự động dọn rác (`docker image prune`) khi ổ đĩa đầy > 85%; cảnh báo qua Telegram.
  4. **UI/UX hiện đại**: Phong cách **Modern Cloud Dashboard / Material 3** (Dark/Light Slate, biểu đồ trực quan, gọn gàng, miễn phí 100%).

### Dự án 2: PersonalVault (Kho quản lý mật khẩu cá nhân an toàn trên VPS)
- **Mục tiêu**: Quản lý toàn bộ mật khẩu cá nhân trên VPS với kiến trúc **Zero-Knowledge Encryption** (mã hóa đầu-cuối tại thiết bị bằng **AES-256 + Argon2id**).
- **Đặc điểm**:
  - Sử dụng **Vaultwarden** (Rust, chỉ tốn ~35MB RAM) chạy độc lập trong Docker.
  - Kết nối qua mạng nội bộ ảo **Tailscale** (đóng kín 100% cổng VPS với Internet, có sẵn HTTPS miễn phí).
  - Chiến lược **Backup 2 tầng** (Export Encrypted JSON từ App + Sao lưu tự động thư mục `./vw-data`).

---

## 3. Câu Lệnh Mở Đầu Khi Sang Workspace Mới

Khi anh mở Workspace mới trên IDE, anh chỉ cần nhắn cho Agent câu đầu tiên:
> *"Đọc AGENTS.md và các tài liệu trong thư mục docs/, sau đó bắt đầu thực hiện Giai đoạn 1 theo kế hoạch."*

