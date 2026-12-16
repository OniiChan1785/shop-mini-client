import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { getErrorMessage } from "../services/api";

type FormData = {
  fullName: string;
  email: string;
  password: string;
  confirm: string;
};

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from: string = location.state?.from || "/";

  const [form, setForm] = useState<FormData>({ fullName: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (name: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    // Kiểm tra hai mật khẩu khớp nhau ngay ở client; độ mạnh mật khẩu, email trùng do server báo
    if (form.password !== form.confirm) {
      setError("Hai mật khẩu không khớp nhau");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      await register(form.fullName, form.email, form.password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container auth-page">
      <form className="form" onSubmit={handleSubmit}>
        <h2>Tạo tài khoản</h2>
        <p className="form-sub">Mật khẩu tối thiểu 8 ký tự, có cả chữ và số.</p>
        <label>
          Họ tên
          <input
            value={form.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            autoComplete="name"
            required
          />
        </label>
        <label>
          Email
          <input
            type="email"
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
            autoComplete="email"
            required
          />
        </label>
        <label>
          Mật khẩu
          <input
            type="password"
            value={form.password}
            onChange={(e) => handleChange("password", e.target.value)}
            autoComplete="new-password"
            required
          />
        </label>
        <label>
          Nhập lại mật khẩu
          <input
            type="password"
            value={form.confirm}
            onChange={(e) => handleChange("confirm", e.target.value)}
            autoComplete="new-password"
            required
          />
        </label>
        {error && <p className="error">{error}</p>}
        <button className="btn btn-block" type="submit" disabled={submitting}>
          {submitting ? "Đang tạo tài khoản..." : "Đăng ký"}
        </button>
        <p className="form-foot">
          Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
        </p>
      </form>
    </div>
  );
}
