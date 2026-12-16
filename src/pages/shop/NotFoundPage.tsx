import { Link } from "react-router";
import EmptyState from "../../components/common/EmptyState";

export default function NotFoundPage() {
  return (
    <div className="container">
      <EmptyState icon="🔍" title="404 – Không tìm thấy trang" text="Trang bạn tìm không tồn tại hoặc đã bị chuyển đi.">
        <Link to="/" className="btn">
          ← Về trang chủ
        </Link>
      </EmptyState>
    </div>
  );
}
