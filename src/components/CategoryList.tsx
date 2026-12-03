import { Link } from "react-router";
import type { Product } from "../data/products";
import { getCategories, groupByCategory } from "../utils/product";

type Props = {
  items: Product[];
};

// Biểu tượng cho từng danh mục
const icons: Record<string, string> = {
  "Kỹ năng sống": "🌱",
  "Văn học": "📖",
  "Công nghệ": "💻",
  "Thiếu nhi": "🧸",
};

export default function CategoryList({ items }: Props) {
  // Dùng hàm trong utils (Lab 2): danh mục không trùng lặp và số sách mỗi danh mục
  const categories = getCategories(items);
  const counts = groupByCategory(items);

  return (
    <section className="container section">
      <h2 className="section-title">Danh mục</h2>
      <div className="category-list">
        {categories.map((c) => {
          const count = counts[c];
          return (
            <Link key={c} to={`/category/${c}`} className="category-item">
              <span className="category-icon" aria-hidden="true">
                {icons[c] ?? "📚"}
              </span>
              <span className="category-name">{c}</span>
              <span className="category-count">{count} cuốn</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
