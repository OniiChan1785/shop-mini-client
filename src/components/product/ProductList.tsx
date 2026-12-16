import ProductCard from "./ProductCard";
import type { Product } from "../../data/products";
import EmptyState from "../common/EmptyState";

type Props = {
  title: string;
  items: Product[];
  id?: string; // để link (ví dụ nút "Mua ngay") cuộn tới đúng khu
  total?: number; // Lab 7: tổng số sách (khi có phân trang, items chỉ là 1 trang)
};

export default function ProductList({ title, items, id, total }: Props) {
  return (
    <section className="container section" id={id}>
      <div className="section-head">
        <h2 className="section-title">{title}</h2>
        <span className="section-sub">{total ?? items.length} cuốn sách</span>
      </div>
      {items.length === 0 ? (
        <EmptyState
          icon="📚"
          title="Không tìm thấy sách phù hợp"
          text="Thử từ khóa khác hoặc bỏ bớt bộ lọc nhé."
        />
      ) : (
        <div className="product-grid">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}
