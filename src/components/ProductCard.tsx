import { Link } from "react-router";
import type { Product } from "../data/products";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const { add } = useCart();
  const outOfStock = product.stock === 0;
  const lowStock = product.stock > 0 && product.stock <= 5;
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;

  return (
    <article className={`product-card${outOfStock ? " is-out" : ""}`}>
      <div className="product-image">
        <Link to={`/products/${product.id}`}>
          <img
            src={product.image || "https://placehold.co/400x560?text=BookMini"}
            alt={`Bìa sách ${product.name}`}
            loading="lazy"
          />
        </Link>
        {outOfStock && <span className="badge badge-out">Hết hàng</span>}
        {!outOfStock && discount > 0 && (
          <span className="badge badge-sale">-{discount}%</span>
        )}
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
        <button className="btn" disabled={outOfStock} onClick={() => add(product)}>
          {outOfStock ? "Hết hàng" : "Thêm vào giỏ"}
        </button>
      </div>
    </article>
  );
}
