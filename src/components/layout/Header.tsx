import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { useCart } from "../../hooks/useCart";
import { useWishlist } from "../../hooks/useWishlist";
import HeaderSearch from "./HeaderSearch";
import CategoryMenu from "./CategoryMenu";
import UserMenu from "./UserMenu";

export default function Header() {
  const { count, openCart } = useCart();
  const { count: wishCount } = useWishlist();
  const [menuOpen, setMenuOpen] = useState(false); // menu trên điện thoại
  const [scrolled, setScrolled] = useState(false);

  // Cuộn xuống thì header đổ bóng (trên điện thoại còn ẩn bớt ô tìm kiếm).
  // Hai ngưỡng khác nhau để header không nhấp nháy khi đứng gần ngưỡng.
  useEffect(() => {
    const onScroll = () => setScrolled((prev) => (prev ? window.scrollY > 40 : window.scrollY > 120));
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Dòng thông báo trên cùng */}
      <div className="topbar">
        <div className="container topbar-inner">
          <span>🚚 Miễn phí giao hàng cho đơn từ 200.000 VND</span>
          <span className="topbar-right">
            Hotline <strong>1900 0000</strong> · 8:00 – 21:00 mỗi ngày
          </span>
        </div>
      </div>

      <header className={scrolled ? "site-header scrolled" : "site-header"}>
        {/* Hàng 1: logo, ô tìm kiếm, các nút */}
        <div className="container hd-main">
          <button
            type="button"
            className="hd-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Mở menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <Link to="/" className="logo" aria-label="BookMini – Trang chủ">
            <span className="logo-icon" aria-hidden="true">📚</span>
            <span>
              Book<span className="logo-accent">Mini</span>
            </span>
          </Link>

          <HeaderSearch />

          <div className="hd-actions">
            <Link to="/wishlist" className="hd-action" aria-label="Sách yêu thích">
              <span className="hd-action-icon">
                ❤️
                {wishCount > 0 && <span className="hd-badge">{wishCount}</span>}
              </span>
              <span className="hd-action-text">
                <small>Yêu thích</small>
                <strong>{wishCount} cuốn</strong>
              </span>
            </Link>
            <UserMenu />
            <button type="button" className="hd-action hd-cart" onClick={openCart} aria-label="Giỏ hàng">
              <span className="hd-action-icon">
                🛒
                {count > 0 && <span className="hd-badge">{count > 99 ? "99+" : count}</span>}
              </span>
              <span className="hd-action-text">
                <small>Giỏ hàng</small>
                <strong>{count} cuốn</strong>
              </span>
            </button>
          </div>
        </div>

        {/* Hàng 2: menu điều hướng */}
        <nav
          className={menuOpen ? "hd-nav open" : "hd-nav"}
          aria-label="Điều hướng chính"
          // Bấm vào một link trong menu (điện thoại) thì đóng menu lại
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setMenuOpen(false);
          }}
        >
          <div className="container hd-nav-inner">
            <CategoryMenu />
            <NavLink to="/" end>
              Trang chủ
            </NavLink>
            <Link to="/#tac-gia">Tác giả nổi bật</Link>
            <NavLink to="/wishlist">Yêu thích</NavLink>
            <NavLink to="/my-orders">Tra cứu đơn hàng</NavLink>
            <NavLink to="/about">Giới thiệu</NavLink>
          </div>
        </nav>
      </header>
    </>
  );
}
