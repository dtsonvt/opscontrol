---
name: ui-dashboard-designer
description: Sử dụng skill này khi thiết kế, xây dựng hoặc nâng cấp giao diện Web Dashboard (React 19 + TypeScript + Tailwind CSS + Lucide Icons) theo phong cách Modern Cloud Dashboard / Material 3 thân thiện, gọn gàng, chỉn chu.
---

# Kỹ Năng: Thiết Kế Giao Diện Dashboard Quản Trị VPS (React + Tailwind CSS)

Khi phát triển hoặc chỉnh sửa giao diện người dùng trong thư mục `web/`, bắt buộc tuân thủ các tiêu chuẩn thẩm mỹ và kỹ thuật sau:

---

## 1. Hệ Thống Thiết Kế (Modern Cloud / Material 3 Design System)
- **Bảng màu chủ đạo (Slate & Indigo Theme)**:
  - **Dark Mode**: Nền chính `#0F172A` (`bg-slate-900`), Nền thẻ (Card) `#1E293B` (`bg-slate-800/90`), Viền `#334155` (`border-slate-700/60`), Chữ chính `#F8FAFC` (`text-slate-50`), Chữ phụ `#94A3B8` (`text-slate-400`).
  - **Light Mode**: Nền chính `#F8FAFC` (`bg-slate-50`), Nền thẻ `#FFFFFF` (`bg-white`), Viền `#E2E8F0` (`border-slate-200`), Chữ chính `#0F172A` (`text-slate-900`).
  - **Màu nhấn (Primary Accent)**: Indigo `#6366F1` (`bg-indigo-600 hover:bg-indigo-500`).
- **Màu ngữ nghĩa cho Trạng thái & Tài nguyên**:
  - **Healthy / Running (`< 75%`)**: Emerald `#10B981` (`text-emerald-400`, `bg-emerald-500/10`, `border-emerald-500/30`).
  - **Warning / High Load (`75% - 89%`)**: Amber `#F59E0B` (`text-amber-400`, `bg-amber-500/10`, `border-amber-500/30`).
  - **Critical / Failed / Overload (`>= 90%`)**: Rose `#F43F5E` (`text-rose-400`, `bg-rose-500/10`, `border-rose-500/30`).
  - **Deploying / Active Action**: Indigo `#6366F1` với hiệu ứng nhịp đập (`animate-pulse` hoặc `animate-spin`).

---

## 2. Nguyên Tắc Bố Cục & Trải Nghiệm Người Dùng (UX Principles)
1. **Gọn gàng & Phân cấp thị giác rõ ràng**:
   - Các thông số quan trọng nhất (CPU %, RAM Used/Total, Disk %, số Container Running) phải nằm ngay hàng đầu tiên dưới dạng thẻ `StatGaugeCard` có thanh tiến trình mượt mà (`transition-all duration-300`).
2. **Thao tác 1-Click có xác nhận an toàn**:
   - Nút **Rollback** trên dòng thời gian Release History phải nổi bật, hiển thị rõ tag phiên bản đích (ví dụ: *"Rollback về v0.2.1"*). Khi bấm phải mở `ConfirmDialog` tóm tắt tác động trước khi gọi API.
3. **Phản hồi tức thì (Zero-Confusion Feedback)**:
   - Mọi nút bấm gọi API đều phải có trạng thái `loading` (vô hiệu hoá nút + spinner nhỏ) và hiển thị thông báo `Toast` rõ ràng khi thành công hoặc thất bại.
4. **Responsive 100%**:
   - Dùng lưới đáp ứng (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4`) để anh có thể mở Dashboard từ trình duyệt điện thoại kiểm tra VPS và bấm Rollback dễ dàng bằng một tay.

