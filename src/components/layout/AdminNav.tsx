import { NavLink } from "react-router";
import { useAuth } from "../../hooks/useAuth";
import { can, ROLE_LABELS } from "../../utils/permissions";

// Thanh chuyển giữa các trang quản trị: Siêu Admin thấy thêm Tài khoản và Sao lưu
export default function AdminNav() {
  const { user } = useAuth();
  const role = user?.role;

  return (
    <div className="admin-head">
      <h2 className="section-title">
        Quản trị BookMini
        {role && <span className={`role-badge role-${role}`}>{ROLE_LABELS[role]}</span>}
      </h2>
      <nav className="admin-tabs" aria-label="Trang quản trị">
        <NavLink to="/admin/products">📚 Sách</NavLink>
        <NavLink to="/admin/orders">🧾 Đơn hàng</NavLink>
        {can(role, "user.manage") && <NavLink to="/admin/users">👥 Tài khoản</NavLink>}
        {can(role, "backup.manage") && <NavLink to="/admin/backups">💾 Sao lưu</NavLink>}
      </nav>
    </div>
  );
}
