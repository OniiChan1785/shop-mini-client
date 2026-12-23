import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getMyOrders } from "../../services/orderService";
import type { OrderSummary } from "../../services/orderService";
import EmptyState from "../../components/common/EmptyState";
import { getErrorMessage } from "../../services/api";
import { formatPrice } from "../../utils/format";
import { STATUS_LABELS } from "../../utils/order";
import { useAuth } from "../../hooks/useAuth";

function MyOrdersList() {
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

// Khách chưa đăng nhập: giải thích vì sao cần đăng nhập thay vì chuyển thẳng sang trang đăng nhập
function GuestOrders() {
  return (
    <div className="container">
      <div className="guest-orders">
        <span className="guest-orders-icon" aria-hidden="true">📦</span>
        <h2>Tra cứu đơn hàng</h2>
        <p>
          Đơn hàng được lưu theo tài khoản. Bạn đăng nhập để xem lịch sử đơn đã đặt, trạng thái giao
          hàng và chi tiết từng đơn.
        </p>
        <div className="guest-orders-actions">
          <Link to="/login" state={{ from: "/my-orders" }} className="btn">
            Đăng nhập
          </Link>
          <Link to="/register" className="btn btn-outline">
            Tạo tài khoản
          </Link>
        </div>
        <small>Cần hỗ trợ gấp? Gọi hotline 1900 0000 (8:00 – 21:00).</small>
      </div>
    </div>
  );
}

export default function MyOrdersPage() {
  const { user, loading } = useAuth();
  if (loading) return <p className="container status">Đang kiểm tra đăng nhập...</p>;
  if (!user) return <GuestOrders />;
  return <MyOrdersList />;
}
