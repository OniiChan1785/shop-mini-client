import { Link } from "react-router";
import { useCart } from "../../hooks/useCart";
import { formatPrice } from "../../utils/format";
import EmptyState from "../../components/common/EmptyState";

export default function CartPage() {
  const { items, total, changeQuantity, remove, clear } = useCart();

  if (items.length === 0) {
    return (
      <div className="container">
        <EmptyState icon="🛒" title="Giỏ hàng đang trống" text="Chọn vài cuốn sách hay rồi quay lại đây nhé.">
          <Link to="/" className="btn">
            Khám phá sách
          </Link>
        </EmptyState>
      </div>
    );
  }

  return (
    <div className="container">
      <h2 className="section-title">Giỏ hàng</h2>
      <div className="table-wrap">
        <table className="cart-table">
          <thead>
            <tr>
              <th>Sách</th>
              <th>Đơn giá</th>
              <th>Số lượng</th>
              <th>Thành tiền</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.map(({ product, quantity }) => (
              <tr key={product.id}>
                <td>
                  <Link to={`/products/${product.id}`} className="cart-book">
                    <img src={product.image} alt={product.name} />
                    <span>{product.name}</span>
                  </Link>
                </td>
                <td>{formatPrice(product.price)}</td>
                <td>
                  <div className="qty">
                    <button onClick={() => changeQuantity(product.id, quantity - 1)}>−</button>
                    <span>{quantity}</span>
                    <button
                      onClick={() => changeQuantity(product.id, quantity + 1)}
                      disabled={quantity >= product.stock}
                    >
                      +
                    </button>
                  </div>
                </td>
                <td className="cart-line-total">{formatPrice(product.price * quantity)}</td>
                <td>
                  <button className="link-btn" onClick={() => remove(product.id)}>
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="cart-summary">
        {/* Bài tập về nhà: nút "Xóa hết" dùng clear() của Context */}
        <button className="link-btn" onClick={clear}>
          Xóa hết
        </button>
        <span>
          Tổng cộng: <strong>{formatPrice(total)}</strong>
        </span>
        {/* Lab 7: sang trang điền thông tin giao hàng (Lab 8: chưa đăng nhập sẽ được đưa tới /login) */}
        <Link to="/checkout" className="btn">
          Đặt hàng
        </Link>
      </div>
    </div>
  );
}
