import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getMyOrders } from "../../services/orderService";
import type { OrderSummary } from "../../services/orderService";
import EmptyState from "../../components/common/EmptyState";
import { getErrorMessage } from "../../services/api";
import { formatPrice } from "../../utils/format";
import { STATUS_LABELS } from "../../utils/order";

export default function MyOrdersPage() {
  const [orders, setOrders] = useState<OrderSummary[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyOrders()
      .then(setOrders)
      .catch((err) => setError(getErrorMessage(err)));
  }, []);

  if (error) return <p className="container status error">{error}</p>;
  if (!orders) return <p className="container status">Đang tải đơn hàng...</p>;

  return (
    <div className="container page-block">
      <h2 className="section-title">Đơn hàng của tôi</h2>
      {orders.length === 0 ? (
        <EmptyState icon="📦" title="Bạn chưa có đơn hàng nào" text="Đơn hàng bạn đặt sẽ hiện ở đây.">
          <Link to="/" className="btn">
            Chọn sách ngay
          </Link>
        </EmptyState>
      ) : (
        <div className="table-wrap">
          <table className="cart-table">
            <thead>
              <tr>
                <th>Mã đơn</th>
                <th>Ngày đặt</th>
                <th>Tổng tiền</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>
                    <Link to={`/orders/${o.id}`} className="order-link">
                      #{o.id}
                    </Link>
                  </td>
                  <td>{new Date(o.createdAt).toLocaleString("vi-VN")}</td>
                  <td className="cart-line-total">{formatPrice(o.total)}</td>
                  <td>
                    <span className={`status-pill status-${o.status}`}>
                      {STATUS_LABELS[o.status] ?? o.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
