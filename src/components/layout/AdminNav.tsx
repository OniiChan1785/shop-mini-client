import { NavLink } from "react-router";

// Thanh chuyển giữa các trang quản trị
export default function AdminNav() {
  return (
    <div className="admin-head">
      <h2 className="section-title">Quản trị BookMini</h2>
      <nav className="admin-tabs" aria-label="Trang quản trị">
        <NavLink to="/admin/products">📚 Sách</NavLink>
        <NavLink to="/admin/orders">🧾 Đơn hàng</NavLink>
      </nav>
    </div>
  );
}
