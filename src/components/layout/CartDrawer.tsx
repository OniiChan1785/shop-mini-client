import { useEffect } from "react";
import { Link } from "react-router";
import { useCart } from "../../hooks/useCart";
import { formatPrice } from "../../utils/format";

// Giỏ hàng nhỏ trượt ra từ bên phải khi bấm icon giỏ trên header
export default function CartDrawer() {
  const { items, total, count, isOpen, closeCart, changeQuantity, remove } = useCart();
  // Bấm Esc để đóng
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeCart]);

  return (
    <>
      <div className={isOpen ? "drawer-backdrop show" : "drawer-backdrop"} onClick={closeCart} />
      <aside className={isOpen ? "cart-drawer open" : "cart-drawer"} aria-hidden={!isOpen}>
        <div className="drawer-head">
          <h3>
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
      </aside>
    </>
  );
}
