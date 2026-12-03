import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";
import { filterProducts } from "../utils/product";

// Bài tập về nhà: /category/:name hiển thị sách theo danh mục
export default function CategoryPage() {
  const { name = "" } = useParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="container status">Đang tải sách...</p>;
  if (error) return <p className="container status error">{error}</p>;

  const items = filterProducts(products, { category: name });

  if (items.length === 0) {
    return (
      <div className="container status">
        <p>Không có danh mục “{name}”.</p>
        <Link to="/">← Về trang chủ</Link>
      </div>
    );
  }

  return (
    <>
      <div className="container breadcrumb">
        <Link to="/">Trang chủ</Link> / <span>{name}</span>
      </div>
      <ProductList title={`Danh mục: ${name}`} items={items} />
    </>
  );
}
