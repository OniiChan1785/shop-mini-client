import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { useCart } from "../../hooks/useCart";
import { formatPrice } from "../../utils/format";

// Giỏ hàng nhỏ trượt ra từ bên phải khi bấm icon giỏ trên header
export default function CartDrawer() {
  const { items, total, count, isOpen, closeCart, changeQuantity, remove } = useCart();
  const panelRef = useRef<HTMLDivElement>(null);

  // Khi mở: đưa focus vào giỏ, Esc để đóng, Tab chỉ chạy vòng trong giỏ.
  // Khi đóng: trả focus về nút đã bấm mở giỏ.
  useEffect(() => {
    if (!isOpen) return;
    const panel = panelRef.current;
    const opener = document.activeElement as HTMLElement | null;
    const focusables = () =>
      Array.from(
        panel?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
        ) ?? []
      );
    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeCart();
        return;
      }
      if (e.key !== "Tab") return;
      const list = focusables();
      if (list.length === 0) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [isOpen, closeCart]);

  return (
    <>
      <div className={isOpen ? "drawer-backdrop show" : "drawer-backdrop"} onClick={closeCart} />
      <div
        ref={panelRef}
        className={isOpen ? "cart-drawer open" : "cart-drawer"}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        inert={!isOpen}
      >
        <div className="drawer-head">
          <h3 id="cart-drawer-title">
            Giỏ hàng <small>({count} cuốn)</small>
          </h3>
          <button type="button" className="drawer-close" onClick={closeCart} aria-label="Đóng giỏ hàng">
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <div className="drawer-empty">
            <span className="drawer-empty-icon">🛒</span>
            <p>Giỏ hàng đang trống</p>
            <button type="button" className="btn" onClick={closeCart}>
              Tiếp tục chọn sách
            </button>
          </div>
        ) : (
          <>
            <ul className="drawer-list">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="drawer-item">
                  <img src={product.image} alt={product.name} />
                  <div className="drawer-item-info">
                    <Link to={`/products/${product.id}`} onClick={closeCart}>{product.name}</Link>
                    <small>{product.author}</small>
                    <span className="drawer-price">{formatPrice(product.price)}</span>
                    <div className="drawer-qty">
                      <button
                        type="button"
                        onClick={() => changeQuantity(product.id, quantity - 1)}
                        aria-label="Bớt một cuốn"
                      >
                        −
                      </button>
                      <span>{quantity}</span>
                      <button
                        type="button"
                        onClick={() => changeQuantity(product.id, quantity + 1)}
                        disabled={quantity >= product.stock}
                        aria-label="Thêm một cuốn"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="drawer-remove"
                    onClick={() => remove(product.id)}
                    aria-label={`Xóa ${product.name}`}
                  >
                    🗑
                  </button>
                </li>
              ))}
            </ul>
            <div className="drawer-foot">
              <p className="drawer-total">
                Tạm tính <strong>{formatPrice(total)}</strong>
              </p>
              <Link to="/checkout" className="btn btn-block" onClick={closeCart}>
                Thanh toán
              </Link>
              <Link to="/cart" className="btn btn-outline btn-block" onClick={closeCart}>
                Xem giỏ hàng
              </Link>
            </div>
          </>
        )}
      </div>
    </>
  );
}
