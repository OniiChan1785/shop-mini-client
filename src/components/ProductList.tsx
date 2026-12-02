import ProductCard from "./ProductCard";
import type { Product } from "../data/products";

type Props = {
  title: string;
  items: Product[];
  onAdd: (product: Product) => void;
  id?: string; // để link (ví dụ nút "Mua ngay") cuộn tới đúng khu
};

export default function ProductList({ title, items, onAdd, id }: Props) {
  return (
    <section className="container section" id={id}>
      <div className="section-head">
        <h2 className="section-title">{title}</h2>
        <span className="section-sub">{items.length} cuốn sách</span>
      </div>
      {items.length === 0 ? (
        <p className="empty">Không tìm thấy sách phù hợp.</p>
      ) : (
        <div className="product-grid">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={onAdd} />
          ))}
        </div>
      )}
    </section>
  );
}
