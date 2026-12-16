import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import type { Order } from "../../types/api";
import { getOrderById } from "../../services/orderService";
import { getErrorMessage } from "../../services/api";
import { formatPrice } from "../../utils/format";
import { STATUS_LABELS } from "../../utils/order";

export default function OrderSuccessPage() {
  const { id } = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    getOrderById(Number(id))
      .then((o) => {
        setOrder(o);
        setError("");
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="container status">Đang tải đơn hàng...</p>;
  if (error || !order) {
    return (
      <div className="container status">
        <p className="error">{error || "Không tìm thấy đơn hàng"}</p>
        <Link to="/">← Về trang chủ</Link>
      </div>
    );
  }

  return (
    <div className="container order-success">
      <div className="order-success-head">
        <span className="order-success-icon" aria-hidden="true">✓</span>
        <h2>Đặt hàng thành công!</h2>
        <p>
          Cảm ơn bạn đã mua sách tại BookMini. Mã đơn của bạn là <strong>#{order.id}</strong>.
        </p>
      </div>

      <div className="order-info">
        <p>
          <span>Người nhận</span> {order.customerName}
        </p>
        <p>
          <span>Điện thoại</span> {order.phone}
        </p>
        <p>
          <span>Địa chỉ</span> {order.address}
        </p>
        <p>
          <span>Trạng thái</span> {STATUS_LABELS[order.status] ?? order.status}
        </p>
      </div>

      <div className="table-wrap">
        <table className="cart-table">
          <thead>
            <tr>
              <th>Sách</th>
              <th>Đơn giá</th>
              <th>Số lượng</th>
              <th>Thành tiền</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item) => (
              <tr key={item.productId}>
                <td>
                  <Link to={`/products/${item.productId}`}>{item.name}</Link>
                </td>
                <td>{formatPrice(item.unitPrice)}</td>
                <td>{item.quantity}</td>
                <td className="cart-line-total">{formatPrice(item.unitPrice * item.quantity)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="order-total">
        Tổng cộng <strong>{formatPrice(order.total)}</strong>
      </p>
      <Link to="/" className="btn">
        ← Tiếp tục mua sắm
      </Link>
    </div>
  );
}
