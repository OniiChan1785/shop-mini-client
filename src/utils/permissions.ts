import type { Role } from "../types/auth";

// Bảng phân quyền giống hệt server (shop-mini-server/src/utils/permissions.js).
// Ở giao diện chỉ dùng để ẩn nút, trang; server mới là nơi chặn thật sự.
export const PERMISSIONS = {
  "product.create": ["admin", "superadmin"],
  "product.update": ["admin", "superadmin"],
  "product.delete": ["superadmin"],
  "order.view": ["admin", "superadmin"],
  "order.process": ["admin", "superadmin"],
  "order.cancel": ["superadmin"],
  "user.manage": ["superadmin"],
  "backup.manage": ["superadmin"],
} satisfies Record<string, Role[]>;

export type Permission = keyof typeof PERMISSIONS;

export function can(role: Role | undefined, permission: Permission): boolean {
  return role ? (PERMISSIONS[permission] as Role[]).includes(role) : false;
}

export const ROLE_LABELS: Record<Role, string> = {
  customer: "Khách hàng",
  admin: "Admin con",
  superadmin: "Siêu Admin",
};

export const isStaff = (role: Role | undefined) => role === "admin" || role === "superadmin";

// Mô tả quyền để hiện trên trang Quản lý tài khoản
export const PERMISSION_ROWS: { label: string; permission: Permission }[] = [
  { label: "Thêm sách mới", permission: "product.create" },
  { label: "Sửa sách, giá bán, tồn kho", permission: "product.update" },
  { label: "Xóa sách", permission: "product.delete" },
  { label: "Xem tất cả đơn hàng", permission: "order.view" },
  { label: "Xác nhận, giao hàng, hoàn tất đơn", permission: "order.process" },
  { label: "Hủy đơn hàng (cộng lại tồn kho)", permission: "order.cancel" },
  { label: "Tạo admin con, khóa tài khoản, đổi vai trò", permission: "user.manage" },
  { label: "Sao lưu dữ liệu, cấu hình sao lưu tự động", permission: "backup.manage" },
];
