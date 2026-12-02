type Props = {
  cartCount: number;
  onCartClick: () => void;
};

export default function Header({ cartCount, onCartClick }: Props) {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="/" className="logo" aria-label="BookMini – Trang chủ">
          <span className="logo-icon" aria-hidden="true">📚</span>
          <span>
            Book<span className="logo-accent">Mini</span>
          </span>
        </a>
        <nav className="nav" aria-label="Điều hướng chính">
          <a href="/" className="active">Trang chủ</a>
          <a href="/products">Sách</a>
          <a href="/about">Giới thiệu</a>
        </nav>
        <button className="cart-link" onClick={onCartClick}>
          <span aria-hidden="true">🛒</span>
          <span className="cart-text">Giỏ hàng</span>
          <span className="cart-count">{cartCount}</span>
        </button>
      </div>
    </header>
  );
}
