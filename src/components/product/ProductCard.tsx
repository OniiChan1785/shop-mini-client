import { Link } from "react-router";
import type { Product } from "../../data/products";
import { formatPrice } from "../../utils/format";
import { useCart } from "../../hooks/useCart";
import { useToast } from "../../hooks/useToast";
import { useWishlist } from "../../hooks/useWishlist";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const { add } = useCart();
  const { show } = useToast();
  const wishlist = useWishlist();
  const liked = wishlist.has(product.id);
  const outOfStock = product.stock === 0;
  const lowStock = product.stock > 0 && product.stock <= 5;
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;

  const handleAdd = () => {
    add(product);
    show(`Đã thêm "${product.name}" vào giỏ`);
  };

  // Bấm ♡: thêm hoặc bỏ khỏi danh sách yêu thích
  const handleLike = () => {
    const added = wishlist.toggle(product);
    show(added ? `Đã thêm "${product.name}" vào yêu thích` : "Đã bỏ khỏi yêu thích", "info");
  };

  return (
    <article className={`product-card cat-${product.categoryId ?? 0}${outOfStock ? " is-out" : ""}`}>
      <div className="product-image">
        <Link to={`/products/${product.id}`}>
          <span className="book-cover">
            <img
              src={product.image || "https://placehold.co/400x560?text=BookMini"}
              alt={`Bìa sách ${product.name}`}
              loading="lazy"
            />
          </span>
          <span className="quick-view">Xem chi tiết</span>
        </Link>
        <button
          type="button"
          className={liked ? "wish-btn liked" : "wish-btn"}
          onClick={handleLike}
          aria-label={liked ? "Bỏ yêu thích" : "Thêm vào yêu thích"}
          title={liked ? "Bỏ yêu thích" : "Thêm vào yêu thích"}
        >
          {liked ? "♥" : "♡"}
        </button>
        <div className="badges">
          {outOfStock && <span className="badge badge-out">Hết hàng</span>}
          {!outOfStock && discount > 0 && <span className="badge badge-sale">-{discount}%</span>}
          {lowStock && <span className="badge badge-low">Sắp hết</span>}
        </div>
      </div>
      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <Link to={`/products/${product.id}`}>
          <h3 className="product-name" title={product.name}>
            {product.name}
          </h3>
        </Link>
        <p className="product-author">{product.author}</p>
        <div className="product-price-row">
          <span className="product-price">{formatPrice(product.price)}</span>
          {product.oldPrice && (
            <span className="product-old-price">{formatPrice(product.oldPrice)}</span>
          )}
        </div>
        <p className={`product-stock${lowStock ? " low" : ""}${outOfStock ? " out" : ""}`}>
          {outOfStock
            ? "Tạm hết hàng"
            : lowStock
              ? `Chỉ còn ${product.stock} cuốn`
              : "Còn hàng"}
        </p>
        <button className="btn btn-cart" disabled={outOfStock} onClick={handleAdd}>
          {outOfStock ? "Hết hàng" : "🛒 Thêm vào giỏ"}
        </button>
      </div>
    </article>
  );
}
