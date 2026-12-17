import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import Banner from "../../components/product/Banner";
import CategoryList from "../../components/product/CategoryList";
import FeaturedAuthors from "../../components/product/FeaturedAuthors";
import SearchBar from "../../components/product/SearchBar";
import ProductList from "../../components/product/ProductList";
import Pagination from "../../components/common/Pagination";
import ProductSkeleton from "../../components/common/ProductSkeleton";
import type { Category, ProductPage, ProductSort } from "../../types/api";
import { getCategories, getProducts } from "../../services/productService";
import { getErrorMessage } from "../../services/api";

const SORTS: ProductSort[] = ["newest", "price_asc", "price_desc"];
const PAGE_SIZE = 8;

export default function HomePage() {
  // Bài tập về nhà: bộ lọc nằm trên URL (/?page=2&categoryId=1), gửi link cho người khác vẫn đúng trang
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get("keyword") ?? "";
  const categoryId = searchParams.get("categoryId") ?? "";
  const sortParam = searchParams.get("sort") as ProductSort;
  const sort: ProductSort = SORTS.includes(sortParam) ? sortParam : "newest";
  const page = Math.max(1, Number(searchParams.get("page")) || 1);

  const [keywordInput, setKeywordInput] = useState(keyword); // chữ đang gõ trong ô tìm kiếm
  const [prevKeyword, setPrevKeyword] = useState(keyword);
  // Từ khóa trên URL đổi từ nơi khác (ví dụ bấm vào một tác giả): cập nhật lại ô tìm kiếm
  if (keyword !== prevKeyword) {
    setPrevKeyword(keyword);
    if (keywordInput.trim() !== keyword) setKeywordInput(keyword);
  }
  const [data, setData] = useState<ProductPage | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Đổi một điều kiện trên URL; đổi bộ lọc thì quay về trang 1
  const updateParams = (changes: Record<string, string>, resetPage = true) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        Object.entries(changes).forEach(([key, value]) => {
          if (value) next.set(key, value);
          else next.delete(key);
        });
        if (resetPage) next.delete("page");
        return next;
      },
      { replace: true }
    );
  };

  // Danh mục: tải một lần
  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  // Debounce: chờ 400 ms sau lần gõ cuối mới đưa từ khóa lên URL (và gọi API)
  useEffect(() => {
    if (keywordInput.trim() === keyword) return;
    const timer = setTimeout(() => updateParams({ keyword: keywordInput.trim() }), 400);
    // Hàm dọn dẹp: người dùng gõ tiếp thì hủy hẹn giờ cũ
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keywordInput]);

  // Sách: tải lại mỗi khi điều kiện trên URL thay đổi
  useEffect(() => {
    let ignore = false; // bỏ kết quả cũ nếu điều kiện đã đổi trước khi API trả về
    setLoading(true);
    getProducts({
      keyword: keyword || undefined,
      categoryId: categoryId ? Number(categoryId) : undefined,
      sort,
      page,
      limit: PAGE_SIZE,
    })
      .then((res) => {
        if (ignore) return;
        setData(res);
        setError("");
      })
      .catch((err) => !ignore && setError(getErrorMessage(err)))
      .finally(() => !ignore && setLoading(false));
    return () => {
      ignore = true;
    };
  }, [keyword, categoryId, sort, page]);

  const categoryName = categories.find((c) => String(c.id) === categoryId)?.name;
  const listTitle = keyword
    ? `Kết quả cho "${keyword}"`
    : categoryName
      ? `Sách ${categoryName.toLowerCase()}`
      : "Tất cả sách";

  return (
    <>
      <Banner />
      <CategoryList categories={categories} />
      <FeaturedAuthors />
      <SearchBar
        keyword={keywordInput}
        categoryId={categoryId}
        sort={sort}
        categories={categories}
        onKeywordChange={setKeywordInput}
        onCategoryChange={(v) => updateParams({ categoryId: v })}
        onSortChange={(v) => updateParams({ sort: v === "newest" ? "" : v })}
      />
      {error && <p className="container status error">{error}</p>}
      {loading && !data && !error && <ProductSkeleton />}
      {data && !error && (
        <div className={loading ? "loading-fade" : ""}>
          <ProductList
            id="sach-noi-bat"
            title={listTitle}
            items={data.items}
            total={data.total}
          />
          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            onChange={(p) => updateParams({ page: p > 1 ? String(p) : "" }, false)}
          />
        </div>
      )}
    </>
  );
}
