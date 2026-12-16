import type { ReactNode } from "react";
import { Link, Navigate, useLocation } from "react-router";
import { useAuth } from "../../hooks/useAuth";

type Props = {
  children: ReactNode;
  role?: "admin"; // không truyền: chỉ cần đăng nhập
};

// Chỉ giúp giao diện dễ dùng hơn; dữ liệu thật sự được bảo vệ bởi requireAuth / requireRole ở server
export default function ProtectedRoute({ children, role }: Props) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <p className="container status">Đang kiểm tra đăng nhập...</p>;
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  if (role && user.role !== role) {
    return (
      <div className="container status">
        <p className="error">Bạn không có quyền truy cập trang này.</p>
        <Link to="/">← Về trang chủ</Link>
      </div>
    );
  }
  return children;
}
