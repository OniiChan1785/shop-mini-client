type Props = {
  count?: number;
};

// Khung xám nhấp nháy trong lúc chờ tải sách, thay cho dòng chữ "Đang tải..."
export default function ProductSkeleton({ count = 8 }: Props) {
  return (
    <section className="container section" aria-label="Đang tải sách">
      <div className="skeleton skeleton-title" />
      <div className="product-grid">
        {Array.from({ length: count }, (_, i) => (
          <div key={i} className="product-card skeleton-card" aria-hidden="true">
            <div className="skeleton skeleton-image" />
            <div className="product-body">
              <div className="skeleton skeleton-line short" />
              <div className="skeleton skeleton-line" />
              <div className="skeleton skeleton-line short" />
              <div className="skeleton skeleton-btn" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
