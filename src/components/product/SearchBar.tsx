import type { Category, ProductSort } from "../../types/api";

type Props = {
  keyword: string;
  categoryId: string;
  sort: ProductSort;
  categories: Category[];
  onClearKeyword: () => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: ProductSort) => void;
};

// Thanh lọc phía trên danh sách sách. Ô tìm kiếm chính nằm trên header,
// ở đây chỉ còn lọc danh mục, sắp xếp và các "chip" cho điều kiện đang bật.
export default function SearchBar(props: Props) {
  const categoryName = props.categories.find((c) => String(c.id) === props.categoryId)?.name;
  const hasFilter = Boolean(props.keyword || categoryName);

  return (
    <div className="container search-bar filter-bar">
      <div className="filter-chips">
        {!hasFilter && <span className="filter-hint">Lọc và sắp xếp sách</span>}
        {props.keyword && (
          <button
            type="button"
            className="filter-chip"
            onClick={props.onClearKeyword}
            aria-label={`Bỏ từ khóa ${props.keyword}`}
          >
            🔍 “{props.keyword}” <span aria-hidden="true">✕</span>
          </button>
        )}
        {categoryName && (
          <button
            type="button"
            className="filter-chip"
            onClick={() => props.onCategoryChange("")}
            aria-label={`Bỏ lọc danh mục ${categoryName}`}
          >
            {categoryName} <span aria-hidden="true">✕</span>
          </button>
        )}
      </div>
      <div className="filter-controls">
        <select
          value={props.categoryId}
          onChange={(e) => props.onCategoryChange(e.target.value)}
          aria-label="Lọc theo danh mục"
        >
          <option value="">Tất cả danh mục</option>
          {props.categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <select
          value={props.sort}
          onChange={(e) => props.onSortChange(e.target.value as ProductSort)}
          aria-label="Sắp xếp"
        >
          <option value="newest">Mới nhất</option>
          <option value="price_asc">Giá tăng dần</option>
          <option value="price_desc">Giá giảm dần</option>
        </select>
      </div>
    </div>
  );
}
