import { Link } from "react-router";
import type { Category } from "../../types/api";

type Props = {
  categories: Category[];
};

// Biểu tượng cho từng danh mục
const icons: Record<string, string> = {
  "Kỹ năng sống": "🌱",
  "Văn học": "📖",
  "Công nghệ": "💻",
  "Thiếu nhi": "🧸",
};

// Lab 7: danh mục lấy từ API; bấm vào thì lọc trang chủ qua URL (?categoryId=...)
export default function CategoryList({ categories }: Props) {
  if (categories.length === 0) return null;
  return (
    <section className="container section">
      <h2 className="section-title">Danh mục</h2>
      <div className="category-list">
        {categories.map((c) => (
          <Link key={c.id} to={`/?categoryId=${c.id}`} className="category-item">
            <span className="category-icon" aria-hidden="true">
              {icons[c.name] ?? "📚"}
            </span>
            <span className="category-name">{c.name}</span>
            <span className="category-count">{c.productCount} cuốn</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
