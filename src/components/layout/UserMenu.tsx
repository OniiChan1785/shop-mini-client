import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../../hooks/useAuth";
import { useToast } from "../../hooks/useToast";
import { can, isStaff, ROLE_LABELS } from "../../utils/permissions";

// Nút tài khoản: chưa đăng nhập thì mở menu Đăng nhập/Đăng ký,
// đã đăng nhập thì hiện chữ cái đầu tên và menu tài khoản
export default function UserMenu() {
  const { user, logout } = useAuth();
  const { show } = useToast();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  // Bấm ra ngoài menu thì đóng
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const close = () => setOpen(false);

  const handleLogout = () => {
    close();
    logout();
    show("Đã đăng xuất. Hẹn gặp lại!", "info");
    navigate("/");
  };

  const initial = user ? user.fullName.trim().charAt(0).toUpperCase() || "U" : "";

  return (
    <div className="user-menu" ref={boxRef}>
      <button
        type="button"
        className="hd-action"
        onClick={() => setOpen(!open)}
        aria-label="Tài khoản"
        aria-expanded={open}
      >
        {user ? <span className="avatar">{initial}</span> : <span className="hd-action-icon">👤</span>}
        <span className="hd-action-text">
          <small>{user ? "Xin chào" : "Tài khoản"}</small>
          <strong>{user ? user.fullName : "Đăng nhập"}</strong>
        </span>
      </button>

      {open && (
        <div className="user-panel">
          {user ? (
            <>
              <div className="user-head">
                <span className="avatar avatar-lg">{initial}</span>
                <div>
                  <p className="user-name">{user.fullName}</p>
                  <span className="user-role">
                    {isStaff(user.role) ? ROLE_LABELS[user.role] : "Thành viên BookMini"}
                  </span>
                </div>
              </div>
              <Link to="/account" onClick={close}>
                👤 Tài khoản của tôi
              </Link>
              <Link to="/my-orders" onClick={close}>
                📦 Đơn hàng của tôi
              </Link>
              <Link to="/wishlist" onClick={close}>
                ❤️ Sách yêu thích
              </Link>
              {isStaff(user.role) && (
                <>
                  <Link to="/admin/products" onClick={close}>
                    🛠️ Quản lý sách
                  </Link>
                  <Link to="/admin/orders" onClick={close}>
                    🧾 Quản lý đơn hàng
                  </Link>
                  {can(user.role, "user.manage") && (
                    <Link to="/admin/users" onClick={close}>
                      👥 Quản lý tài khoản
                    </Link>
                  )}
                  {can(user.role, "backup.manage") && (
                    <Link to="/admin/backups" onClick={close}>
                      💾 Sao lưu dữ liệu
                    </Link>
                  )}
                </>
              )}
              <button type="button" className="user-logout" onClick={handleLogout}>
                ↩ Đăng xuất
              </button>
            </>
          ) : (
            <div className="user-guest">
              <p>Đăng nhập để đặt hàng và theo dõi đơn của bạn.</p>
              <Link to="/login" className="btn btn-block" onClick={close}>
                Đăng nhập
              </Link>
              <Link to="/register" className="btn btn-outline btn-block" onClick={close}>
                Tạo tài khoản
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
