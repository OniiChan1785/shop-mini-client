import { useEffect, useState } from "react";
import Banner from "../components/Banner";
import CategoryList from "../components/CategoryList";
import SearchBar from "../components/SearchBar";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";
import { filterProducts, getCategories } from "../utils/product";
import type { SortOrder } from "../utils/product";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<SortOrder | "">("");
  const [inStockOnly, setInStockOnly] = useState(false); // bài tập về nhà Lab 3

  // Gọi dữ liệu một lần khi trang được hiển thị (mảng phụ thuộc rỗng)
  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="container status">Đang tải sách...</p>;
  if (error) return <p className="container status error">{error}</p>;

  const filtered = filterProducts(products, {
    keyword,
    category: category || undefined,
    sort: sort || undefined,
  });
  const visible = inStockOnly ? filtered.filter((p) => p.stock > 0) : filtered;

  // Các khu sách từ Lab 2
  const cheapProducts = filterProducts(products, { maxPrice: 300000, sort: "asc" });
  const literature = filterProducts(products, { category: "Văn học" });
  const lowStock = products.filter((p) => p.stock >= 1 && p.stock <= 5);

  return (
    <>
      <Banner />
      <CategoryList items={products} />
      <SearchBar
        keyword={keyword}
        category={category}
        sort={sort}
        inStockOnly={inStockOnly}
        categories={getCategories(products)}
        onKeywordChange={setKeyword}
        onCategoryChange={setCategory}
        onSortChange={setSort}
        onInStockOnlyChange={setInStockOnly}
      />
      <ProductList id="sach-noi-bat" title="Tất cả sách" items={visible} />
      <ProductList title="Giá dưới 300.000 đ" items={cheapProducts} />
      <ProductList title="Sách văn học" items={literature} />
      <ProductList title="Sách sắp hết hàng" items={lowStock} />
    </>
  );
}
