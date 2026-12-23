import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router";
import AdminNav from "../../components/layout/AdminNav";
import { getAllOrders, updateOrderStatus } from "../../services/orderService";
import type { AdminOrder } from "../../services/orderService";
import { getErrorMessage } from "../../services/api";
import { formatPrice } from "../../utils/format";
import { STATUS_LABELS } from "../../utils/order";
import { useAuth } from "../../hooks/useAuth";
import { can } from "../../utils/permissions";

// Trạng thái kế tiếp hợp lệ (pending → confirmed → shipping → done; chưa giao xong thì hủy được)
const NEXT_STATUS: Record<string, string[]> = {
  pending: ["confirmed", "cancelled"],
  confirmed: ["shipping", "cancelled"],
  shipping: ["done", "cancelled"],
  done: [],
  cancelled: [],
};

// Chữ trên nút chuyển trạng thái
const NEXT_LABEL: Record<string, string> = {
  confirmed: "✔ Xác nhận",
  shipping: "🚚 Giao hàng",
  done: "📦 Đã giao",
  cancelled: "✕ Hủy",
};

// Các bước của một đơn, dùng cho thanh tiến trình nhỏ
const STEPS = ["pending", "confirmed", "shipping", "done"];

const TABS = ["", "pending", "confirmed", "shipping", "done", "cancelled"];

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return (parts[parts.length - 1]?.[0] ?? "?").toUpperCase();
}

// Thanh tiến trình: chấm xanh cho các bước đã qua
function OrderProgress({ status }: { status: string }) {
  if (status === "cancelled") return <span className="progress-cancel">Đơn đã hủy</span>;
  const current = STEPS.indexOf(status);
  return (
    <div className="order-progress" title={STATUS_LABELS[status]}>
      {STEPS.map((s, i) => (
        <span key={s} className={i <= current ? "dot on" : "dot"} />
      ))}
    </div>
  );
}

// Bài tập về nhà Lab 8: trang quản trị đơn hàng
export default function AdminOrdersPage() {
  const { user } = useAuth();
  const canCancel = can(user?.role, "order.cancel"); // hủy đơn: chỉ Siêu Admin
  const [orders, setOrders] = useState<AdminOrder[] | null>(null);
  const [status, setStatus] = useState("");
  const [keyword, setKeyword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<number | null>(null);

  // Tải toàn bộ đơn một lần; lọc theo trạng thái và từ khóa ngay trên trình duyệt
  const load = useCallback(() => {
    getAllOrders()
      .then(setOrders)
      .catch((err) => setError(getErrorMessage(err)));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const changeStatus = async (order: AdminOrder, next: string) => {
    if (next === "cancelled" && !confirm(`Hủy đơn #${order.id}? Tồn kho sẽ được cộng lại.`)) return;
    setError("");
    setMessage("");
    setBusyId(order.id);
    try {
      await updateOrderStatus(order.id, next);
      setMessage(`Đơn #${order.id} → ${STATUS_LABELS[next]}`);
      load();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusyId(null);
    }
  };

  const all = orders ?? [];
  const countOf = (s: string) => (s ? all.filter((o) => o.status === s).length : all.length);
  const revenue = all.filter((o) => o.status === "done").reduce((sum, o) => sum + o.total, 0);
  const pendingValue = all
    .filter((o) => o.status !== "done" && o.status !== "cancelled")
    .reduce((sum, o) => sum + o.total, 0);

  const kw = keyword.trim().toLowerCase();
  const shown = all.filter(
    (o) =>
      (!status || o.status === status) &&
      (!kw ||
        String(o.id) === kw.replace("#", "") ||
        o.customerName.toLowerCase().includes(kw) ||
        o.phone.includes(kw) ||
        (o.userEmail ?? "").toLowerCase().includes(kw))
  );

  return (
    <div className="container page-block admin-page">
      <AdminNav />

      <div className="admin-stats">
        <div className="stat-card">
          <span className="stat-icon blue">🧾</span>
          <div>
            <strong>{countOf("")}</strong>
            <span>Tổng đơn hàng</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon orange">⏳</span>
          <div>
            <strong>{countOf("pending")}</strong>
            <span>Chờ xác nhận</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon purple">🚚</span>
          <div>
            <strong>{formatPrice(pendingValue)}</strong>
            <span>Đơn đang xử lý</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon green">💰</span>
          <div>
            <strong>{formatPrice(revenue)}</strong>
            <span>Doanh thu (đã giao)</span>
          </div>
        </div>
      </div>

      <section className="admin-card">
        <div className="admin-card-head">
          <div>
            <h3>Danh sách đơn hàng</h3>
            <p>{orders ? `${shown.length} đơn đang hiển thị` : "Đang tải..."}</p>
          </div>
          <div className="admin-filters">
            <input
              type="search"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="🔍 Mã đơn, tên, SĐT, email..."
            />
          </div>
        </div>

        <div className="status-tabs" role="tablist" aria-label="Lọc theo trạng thái">
          {TABS.map((s) => (
            <button
              key={s || "all"}
              type="button"
              role="tab"
              aria-selected={status === s}
              className={status === s ? "status-tab active" : "status-tab"}
              onClick={() => setStatus(s)}
            >
              {s ? STATUS_LABELS[s] : "Tất cả"}
              <span className="tab-count">{countOf(s)}</span>
            </button>
          ))}
        </div>

        {message && <p className="admin-alert success">{message}</p>}
        {error && <p className="admin-alert error">{error}</p>}

        {!orders ? (
          <p className="status">Đang tải đơn hàng...</p>
        ) : shown.length === 0 ? (
          <div className="admin-empty">
            <span>📭</span>
            <p>Không có đơn hàng nào khớp điều kiện lọc.</p>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="admin-table pretty">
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
                {shown.map((o) => {
                  const date = new Date(o.createdAt);
                  return (
                    <tr key={o.id} className={o.status === "cancelled" ? "is-cancelled" : ""}>
                      <td>
                        <Link to={`/orders/${o.id}`} className="order-code">
                          #{o.id}
                        </Link>
                      </td>
                      <td>
                        <div className="customer-cell">
                          <span className="customer-avatar">{initials(o.customerName)}</span>
                          <div>
                            <strong>{o.customerName}</strong>
                            <small>
                              {o.phone}
                              {o.userEmail ? ` · ${o.userEmail}` : ""}
                            </small>
                            <small className="customer-address" title={o.address}>
                              📍 {o.address}
                            </small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <strong className="cell-date">{date.toLocaleDateString("vi-VN")}</strong>
                        <small className="cell-sub">
                          {date.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })}
                        </small>
                      </td>
                      <td>
                        <b className="cell-price">{formatPrice(o.total)}</b>
                      </td>
                      <td>
                        <span className={`status-pill status-${o.status}`}>
                          {STATUS_LABELS[o.status] ?? o.status}
                        </span>
                        <OrderProgress status={o.status} />
                      </td>
                      <td className="row-actions">
                        {NEXT_STATUS[o.status]?.some((s) => canCancel || s !== "cancelled") ? (
                          NEXT_STATUS[o.status]
                            .filter((next) => canCancel || next !== "cancelled")
                            .map((next) => (
                            <button
                              key={next}
                              type="button"
                              disabled={busyId === o.id}
                              className={next === "cancelled" ? "icon-action del" : "icon-action edit"}
                              onClick={() => changeStatus(o, next)}
                            >
                              {NEXT_LABEL[next]}
                            </button>
                          ))
                        ) : (
                          <span className="done-note">{o.status === "done" ? "Hoàn tất" : "—"}</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
