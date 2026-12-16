import { Link, NavLink, useNavigate } from "react-router";
import { useCart } from "../../hooks/useCart";
import { useAuth } from "../../hooks/useAuth";
import { useToast } from "../../hooks/useToast";

export default function Header() {
  const { count } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { show } = useToast();

  const handleLogout = () => {
    logout();
    show("Đã đăng xuất. Hẹn gặp lại!", "info");
    navigate("/");
  };

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo" aria-label="BookMini – Trang chủ">
          <span className="logo-icon" aria-hidden="true">📚</span>
          <span>
            Book<span className="logo-accent">Mini</span>
          </span>
        </Link>
        <nav className="nav" aria-label="Điều hướng chính">
          <NavLink to="/" end>
            Trang chủ
          </NavLink>
          <NavLink to="/about">Giới thiệu</NavLink>
          {/* Lab 8: link theo vai trò */}
          {user && <NavLink to="/my-orders">Đơn của tôi</NavLink>}
          {user?.role === "admin" && <NavLink to="/admin/products">Quản trị</NavLink>}
        </nav>
        <div className="header-actions">
          {user ? (
            <div className="user-box">
              <Link to="/account" className="hello" title="Tài khoản của tôi">
                👤 {user.fullName}
              </Link>
              <button className="logout-btn" onClick={handleLogout}>
                Đăng xuất
              </button>
            </div>
          ) : (
            <Link to="/login" className="login-link">
              Đăng nhập
            </Link>
          )}
          <Link to="/cart" className="cart-link">
            <span aria-hidden="true">🛒</span>
            <span className="cart-text">Giỏ hàng</span>
            <span className="cart-count">{count}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
