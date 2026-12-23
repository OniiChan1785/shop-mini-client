import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getCategories } from "../../services/productService";
import type { Category } from "../../types/api";

// Biểu tượng cho từng danh mục (tên lấy từ CSDL)
const ICONS: Record<string, string> = {
  "Công nghệ": "💻",
  "Kỹ năng sống": "🌱",
  "Thiếu nhi": "🧸",
  "Văn học": "📖",
};

// Nút "Danh mục sách" trên thanh menu: rê chuột vào (hoặc bấm) thì xổ danh sách,
// chọn xong một mục thì tự đóng
export default function CategoryMenu() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  return (
    <div
      className={open ? "cat-menu open" : "cat-menu"}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button type="button" className="cat-menu-btn" onClick={() => setOpen(true)} aria-expanded={open}>
        ☰ Danh mục sách
      </button>
      <div className="cat-menu-panel">
        {categories.map((c) => (
          <Link key={c.id} to={`/?categoryId=${c.id}#sach-noi-bat`} className="cat-menu-item" onClick={() => setOpen(false)}>
            <span className="cat-menu-icon">{ICONS[c.name] ?? "📚"}</span>
            <span className="cat-menu-name">{c.name}</span>
            <small>{c.productCount} cuốn</small>
          </Link>
        ))}
        <Link to="/#sach-noi-bat" className="cat-menu-all" onClick={() => setOpen(false)}>
          Xem tất cả sách →
        </Link>
      </div>
    </div>
  );
}
