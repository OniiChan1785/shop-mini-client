import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import ProductList from "../../components/product/ProductList";
import type { Product } from "../../data/products";
import { getProductById, getProducts } from "../../services/productService";
import { formatPrice } from "../../utils/format";
import { getErrorMessage } from "../../services/api";
import { useCart } from "../../hooks/useCart";
import { useToast } from "../../hooks/useToast";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();
  const { show } = useToast();

  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState("");
  const [similar, setSimilar] = useState<Product[]>([]); // bài tập về nhà
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  // Chạy lại mỗi khi id trên URL thay đổi
  useEffect(() => {
    setLoading(true);
    setQuantity(1);
    // Lab 7: server trả 404 thì axios ném lỗi, ta hiện thông báo của server
    getProductById(Number(id))
      .then((p) => {
        setProduct(p);
        setError("");
      })
      .catch((err) => {
        setProduct(null);
        setError(getErrorMessage(err));
      })
      .finally(() => setLoading(false));
  }, [id]);

  // Bài tập về nhà Lab 7: sách cùng danh mục, nhờ server lọc theo categoryId (lấy 4, bỏ cuốn đang xem)
  useEffect(() => {
    if (!product?.categoryId) return;
    getProducts({ categoryId: product.categoryId, limit: 4 })
      .then((res) => setSimilar(res.items.filter((p) => p.id !== product.id).slice(0, 3)))
      .catch(() => setSimilar([]));
  }, [product]);

  if (loading) return <p className="container status">Đang tải...</p>;
  if (error || !product) {
    return (
      <div className="container status">
        <p className="error">{error || "Không tìm thấy sách"}</p>
        <Link to="/">← Về trang chủ</Link>
      </div>
    );
  }

  const handleBuy = () => {
    add(product, quantity);
    show(`Đã thêm ${quantity} cuốn "${product.name}" vào giỏ`);
    navigate("/cart");
  };

  return (
    <>
      <div className="container detail">
        <div className="detail-image">
          <img
            src={product.image || "https://placehold.co/400x560?text=BookMini"}
            alt={`Bìa sách ${product.name}`}
          />
        </div>
        <div className="detail-info">
          {/* Bài tập về nhà: link tới trang danh mục */}
          <Link to={`/category/${product.category}`} className="product-category">
            {product.category}
          </Link>
          <h1>{product.name}</h1>
          <p className="product-author">Tác giả: {product.author}</p>
          <div className="product-price-row">
            <span className="product-price detail-price">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="product-old-price">{formatPrice(product.oldPrice)}</span>
            )}
          </div>
          <p className="detail-desc">{product.description}</p>
          <p>Còn lại: {product.stock} cuốn</p>
          {product.stock > 0 ? (
            <div className="detail-actions">
              <input
                type="number"
                min={1}
                max={product.stock}
                value={quantity}
                onChange={(e) =>
                  setQuantity(Math.min(Math.max(1, Number(e.target.value) || 1), product.stock))
                }
              />
              <button className="btn" onClick={handleBuy}>
                Mua ngay
              </button>
            </div>
          ) : (
            <span className="badge-out-inline">Hết hàng</span>
          )}
        </div>
      </div>
      {similar.length > 0 && <ProductList title="Sách tương tự" items={similar} />}
    </>
  );
}
