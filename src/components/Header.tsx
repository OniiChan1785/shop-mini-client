import { Link, NavLink } from "react-router";
import { useCart } from "../hooks/useCart";

export default function Header() {
  const { count } = useCart();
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
        </nav>
        <Link to="/cart" className="cart-link">
          <span aria-hidden="true">🛒</span>
          <span className="cart-text">Giỏ hàng</span>
          <span className="cart-count">{count}</span>
        </Link>
      </div>
    </header>
  );
}
