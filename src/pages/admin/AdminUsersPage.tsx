import { useCallback, useEffect, useState } from "react";
import type { FormEvent } from "react";
import AdminNav from "../../components/layout/AdminNav";
import PasswordInput from "../../components/common/PasswordInput";
import { createStaff, getUsers, updateUser } from "../../services/adminService";
import type { AdminUser } from "../../services/adminService";
import { getErrorMessage } from "../../services/api";
import { useAuth } from "../../hooks/useAuth";
import { can, PERMISSION_ROWS, ROLE_LABELS } from "../../utils/permissions";

const EMPTY_FORM = { fullName: "", email: "", password: "" };

const ROLE_TABS = ["", "superadmin", "admin", "customer"] as const;

// Chỉ Siêu Admin: tạo admin con, khóa/mở khóa tài khoản, đổi vai trò
export default function AdminUsersPage() {
  const { user: me } = useAuth();
  const [users, setUsers] = useState<AdminUser[] | null>(null);
  const [roleTab, setRoleTab] = useState<string>("");
  const [keyword, setKeyword] = useState("");
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const load = useCallback(() => {
    getUsers()
      .then(setUsers)
      .catch((err) => setError(getErrorMessage(err)));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setSaving(true);
    try {
      const created = await createStaff(form);
      setMessage(`Đã tạo admin con ${created.email}`);
      setForm(EMPTY_FORM);
      load();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const change = async (u: AdminUser, patch: { role?: "customer" | "admin"; isActive?: boolean }, text: string) => {
    if (!confirm(`${text} cho ${u.email}?`)) return;
    setError("");
    setMessage("");
    setBusyId(u.id);
    try {
      await updateUser(u.id, patch);
      setMessage(`Đã ${text.toLowerCase()} cho ${u.email}`);
      load();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusyId(null);
    }
  };

  const all = users ?? [];
  const countOf = (r: string) => (r ? all.filter((u) => u.role === r).length : all.length);
  const kw = keyword.trim().toLowerCase();
  const shown = all.filter(
    (u) =>
      (!roleTab || u.role === roleTab) &&
      (!kw || u.fullName.toLowerCase().includes(kw) || u.email.toLowerCase().includes(kw))
  );

  return (
    <div className="container page-block admin-page">
      <AdminNav />

      <div className="admin-stats">
        <div className="stat-card">
          <span className="stat-icon purple">👑</span>
          <div>
            <strong>{countOf("superadmin")}</strong>
            <span>Siêu Admin</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon blue">🧑‍💼</span>
          <div>
            <strong>{countOf("admin")}</strong>
            <span>Admin con</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon green">👤</span>
          <div>
            <strong>{countOf("customer")}</strong>
            <span>Khách hàng</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon orange">🔒</span>
          <div>
            <strong>{all.filter((u) => !u.isActive).length}</strong>
            <span>Tài khoản bị khóa</span>
          </div>
        </div>
      </div>

      <div className="admin-two-col">
        <form className="admin-card admin-editor" onSubmit={handleCreate} noValidate>
          <div className="admin-card-head">
            <div>
              <h3>Tạo tài khoản admin con</h3>
              <p>Admin con đăng nhập ở trang Đăng nhập như bình thường.</p>
            </div>
          </div>
          <div className="admin-grid staff-grid">
            <label className="span-4">
              Họ tên
              <input
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Nguyễn Văn Nhân Viên"
              />
            </label>
            <label className="span-4">
              Email
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="nhanvien@bookmini.vn"
                autoComplete="off"
              />
            </label>
            <label className="span-4">
              Mật khẩu (ít nhất 8 ký tự, có chữ và số)
              <PasswordInput
                value={form.password}
                onChange={(v) => setForm({ ...form, password: v })}
                autoComplete="new-password"
              />
            </label>
          </div>
          <div className="form-actions">
            <button className="btn" type="submit" disabled={saving}>
              {saving ? "Đang tạo..." : "＋ Tạo admin con"}
            </button>
          </div>
        </form>

        <section className="admin-card">
          <div className="admin-card-head">
            <div>
              <h3>Phân quyền</h3>
              <p>Admin con lo việc hằng ngày; việc khó hoàn tác chỉ Siêu Admin làm.</p>
            </div>
          </div>
          <table className="perm-table">
            <thead>
              <tr>
                <th>Chức năng</th>
                <th>Admin con</th>
                <th>Siêu Admin</th>
              </tr>
            </thead>
            <tbody>
              {PERMISSION_ROWS.map((row) => (
                <tr key={row.permission}>
                  <td>{row.label}</td>
                  <td>{can("admin", row.permission) ? <span className="perm-yes">✔</span> : <span className="perm-no">✕</span>}</td>
                  <td>{can("superadmin", row.permission) ? <span className="perm-yes">✔</span> : <span className="perm-no">✕</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>

      <section className="admin-card">
        <div className="admin-card-head">
          <div>
            <h3>Danh sách tài khoản</h3>
            <p>{users ? `${shown.length} tài khoản đang hiển thị` : "Đang tải..."}</p>
          </div>
          <div className="admin-filters">
            <input
              type="search"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="🔍 Tên hoặc email..."
            />
          </div>
        </div>

        <div className="status-tabs" role="tablist" aria-label="Lọc theo vai trò">
          {ROLE_TABS.map((r) => (
            <button
              key={r || "all"}
              type="button"
              role="tab"
              aria-selected={roleTab === r}
              className={roleTab === r ? "status-tab active" : "status-tab"}
              onClick={() => setRoleTab(r)}
            >
              {r ? ROLE_LABELS[r] : "Tất cả"}
              <span className="tab-count">{countOf(r)}</span>
            </button>
          ))}
        </div>

        {message && <p className="admin-alert success">{message}</p>}
        {error && <p className="admin-alert error">{error}</p>}

        {!users ? (
          <p className="status">Đang tải tài khoản...</p>
        ) : (
          <div className="table-wrap">
            <table className="admin-table pretty">
              <thead>
                <tr>
                  <th>Tài khoản</th>
                  <th>Vai trò</th>
                  <th>Trạng thái</th>
                  <th>Số đơn</th>
                  <th>Ngày tạo</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((u) => {
                  const locked = u.role === "superadmin" || u.id === me?.id;
                  return (
                    <tr key={u.id} className={u.isActive ? "" : "is-cancelled"}>
                      <td>
                        <div className="customer-cell">
                          <span className="customer-avatar">{u.fullName.trim().charAt(0).toUpperCase()}</span>
                          <div>
                            <strong>
                              {u.fullName}
                              {u.id === me?.id && <em className="me-tag"> (bạn)</em>}
                            </strong>
                            <small>{u.email}</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className={`role-badge role-${u.role}`}>{ROLE_LABELS[u.role]}</span>
                      </td>
                      <td>
                        <span className={u.isActive ? "status-pill status-done" : "status-pill status-cancelled"}>
                          {u.isActive ? "Đang hoạt động" : "Đã khóa"}
                        </span>
                      </td>
                      <td>{u.orderCount}</td>
                      <td>
                        <span className="cell-date">{new Date(u.createdAt).toLocaleDateString("vi-VN")}</span>
                      </td>
                      <td className="row-actions">
                        {locked ? (
                          <span className="done-note">—</span>
                        ) : (
                          <>
                            {u.role === "customer" ? (
                              <button
                                type="button"
                                className="icon-action edit"
                                disabled={busyId === u.id}
                                onClick={() => change(u, { role: "admin" }, "Nâng lên admin con")}
                              >
                                ⬆ Lên admin con
                              </button>
                            ) : (
                              <button
                                type="button"
                                className="icon-action edit"
                                disabled={busyId === u.id}
                                onClick={() => change(u, { role: "customer" }, "Hạ xuống khách hàng")}
                              >
                                ⬇ Về khách hàng
                              </button>
                            )}
                            <button
                              type="button"
                              className={u.isActive ? "icon-action del" : "icon-action edit"}
                              disabled={busyId === u.id}
                              onClick={() =>
                                change(u, { isActive: !u.isActive }, u.isActive ? "Khóa tài khoản" : "Mở khóa tài khoản")
                              }
                            >
                              {u.isActive ? "🔒 Khóa" : "🔓 Mở khóa"}
                            </button>
                          </>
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
