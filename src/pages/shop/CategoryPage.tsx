import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import ProductList from "../../components/product/ProductList";
import ProductSkeleton from "../../components/common/ProductSkeleton";
import type { Product } from "../../data/products";
import { getCategories, getProducts } from "../../services/productService";
import { getErrorMessage } from "../../services/api";

// /category/:name – Lab 7: tìm id danh mục theo tên rồi nhờ server lọc
export default function CategoryPage() {
  const { name = "" } = useParams();
  const [items, setItems] = useState<Product[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    getCategories()
      .then((list) => {
        const category = list.find((c) => c.name === name);
        if (!category) return [];
        return getProducts({ categoryId: category.id, limit: 50 }).then((res) => res.items);
      })
      .then((list) => {
        setItems(list);
        setError("");
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [name]);

  if (loading) return <ProductSkeleton count={4} />;
  if (error) return <p className="container status error">{error}</p>;

  if (!items || items.length === 0) {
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
