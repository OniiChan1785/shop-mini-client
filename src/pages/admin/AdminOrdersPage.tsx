import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router";
import AdminNav from "../../components/layout/AdminNav";
import { getAllOrders, updateOrderStatus } from "../../services/orderService";
import type { AdminOrder } from "../../services/orderService";
import { getErrorMessage } from "../../services/api";
import { formatPrice } from "../../utils/format";
import { STATUS_LABELS } from "../../utils/order";

// Trạng thái kế tiếp hợp lệ (pending → confirmed → shipping → done; chưa giao xong thì hủy được)
const NEXT_STATUS: Record<string, string[]> = {
  pending: ["confirmed", "cancelled"],
  confirmed: ["shipping", "cancelled"],
  shipping: ["done", "cancelled"],
  done: [],
  cancelled: [],
};

// Bài tập về nhà Lab 8: trang quản trị đơn hàng
export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[] | null>(null);
  const [status, setStatus] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const load = useCallback(() => {
    getAllOrders(status)
      .then(setOrders)
      .catch((err) => setError(getErrorMessage(err)));
  }, [status]);

  useEffect(() => {
    load();
  }, [load]);

  const changeStatus = async (order: AdminOrder, next: string) => {
    if (next === "cancelled" && !confirm(`Hủy đơn #${order.id}? Tồn kho sẽ được cộng lại.`)) return;
    setError("");
    setMessage("");
    try {
      await updateOrderStatus(order.id, next);
      setMessage(`Đơn #${order.id}: ${STATUS_LABELS[next]}`);
      load();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div className="container page-block">
      <AdminNav />

      <div className="admin-toolbar">
        <label>
          Lọc theo trạng thái{" "}
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">Tất cả</option>
            {Object.entries(STATUS_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        {message && <p className="success">{message}</p>}
        {error && <p className="error">{error}</p>}
      </div>

      {!orders ? (
        <p className="status">Đang tải đơn hàng...</p>
      ) : orders.length === 0 ? (
        <p className="empty">Không có đơn hàng nào.</p>
      ) : (
        <div className="table-wrap">
          <table className="cart-table admin-table">
            <thead>
              <tr>
                <th>Mã</th>
                <th>Khách hàng</th>
                <th>Ngày đặt</th>
                <th>Tổng tiền</th>
                <th>Trạng thái</th>
                <th>Xử lý</th>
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
                  <td>
                    {o.customerName}
                    <small className="cell-sub">
                      {o.phone}
                      {o.userEmail ? ` · ${o.userEmail}` : ""}
                    </small>
                  </td>
                  <td>{new Date(o.createdAt).toLocaleString("vi-VN")}</td>
                  <td className="cart-line-total">{formatPrice(o.total)}</td>
                  <td>
                    <span className={`status-pill status-${o.status}`}>
                      {STATUS_LABELS[o.status] ?? o.status}
                    </span>
                  </td>
                  <td className="row-actions">
                    {NEXT_STATUS[o.status]?.map((next) => (
                      <button
                        key={next}
                        className={`link-btn${next === "cancelled" ? " danger" : ""}`}
                        onClick={() => changeStatus(o, next)}
                      >
                        {next === "cancelled" ? "Hủy" : `→ ${STATUS_LABELS[next]}`}
                      </button>
                    ))}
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
