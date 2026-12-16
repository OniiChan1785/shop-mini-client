import { useState } from "react";
import type { FormEvent } from "react";
import { useAuth } from "../hooks/useAuth";
import { changePassword } from "../services/authService";
import { getErrorMessage } from "../services/api";

// Bài tập về nhà Lab 8: xem thông tin tài khoản và đổi mật khẩu
export default function AccountPage() {
  const { user } = useAuth();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setMessage("");
    if (newPassword !== confirm) {
      setError("Hai mật khẩu mới không khớp nhau");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      setMessage(await changePassword(currentPassword, newPassword));
      setCurrentPassword("");
      setNewPassword("");
      setConfirm("");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container auth-page">
      <div className="account-card">
        <h2>Tài khoản của tôi</h2>
        <p>
          <span>Họ tên</span> {user?.fullName}
        </p>
        <p>
          <span>Email</span> {user?.email}
        </p>
        <p>
          <span>Vai trò</span> {user?.role === "admin" ? "Quản trị viên" : "Khách hàng"}
        </p>
      </div>
      <form className="form" onSubmit={handleSubmit}>
        <h3>Đổi mật khẩu</h3>
        <label>
          Mật khẩu hiện tại
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
        </label>
        <label>
          Mật khẩu mới
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            autoComplete="new-password"
            required
          />
        </label>
        <label>
          Nhập lại mật khẩu mới
          <input
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            autoComplete="new-password"
            required
          />
        </label>
        {error && <p className="error">{error}</p>}
        {message && <p className="success">{message}</p>}
        <button className="btn" type="submit" disabled={submitting}>
          {submitting ? "Đang lưu..." : "Đổi mật khẩu"}
        </button>
      </form>
    </div>
  );
}
