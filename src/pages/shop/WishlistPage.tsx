import { Link } from "react-router";
import ProductList from "../../components/product/ProductList";
import EmptyState from "../../components/common/EmptyState";
import { useWishlist } from "../../hooks/useWishlist";

// Sách yêu thích: bấm ♡ trên bìa sách để thêm hoặc bỏ
export default function WishlistPage() {
  const { items } = useWishlist();

  if (items.length === 0) {
    return (
      <div className="container section">
        <EmptyState
          icon="💝"
          title="Chưa có sách yêu thích"
          text="Bấm nút ♡ trên bìa sách để lưu lại, lúc nào rảnh vào đây xem."
        >
          <Link to="/" className="btn">
            Khám phá sách
          </Link>
        </EmptyState>
      </div>
    );
  }

  return <ProductList title="Sách yêu thích" items={items} />;
}
