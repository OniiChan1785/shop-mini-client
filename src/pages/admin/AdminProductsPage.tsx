import { useCallback, useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router";
import AdminNav from "../../components/layout/AdminNav";
import Pagination from "../../components/common/Pagination";
import type { Product } from "../../data/products";
import type { Category, ProductPage } from "../../types/api";
import {
  createProduct,
  deleteProduct,
  getCategories,
  getProducts,
  updateProduct,
} from "../../services/productService";
import type { ProductInput } from "../../services/productService";
import { getErrorMessage } from "../../services/api";
import { formatPrice } from "../../utils/format";
import { useAuth } from "../../hooks/useAuth";
import { can } from "../../utils/permissions";

// Ô nhập luôn là chuỗi; đổi sang số khi gửi lên server
type FormState = {
  name: string;
  author: string;
  price: string;
  oldPrice: string;
  stock: string;
  categoryId: string;
  image: string;
  description: string;
};

const EMPTY: FormState = {
  name: "",
  author: "",
  price: "",
  oldPrice: "",
  stock: "0",
  categoryId: "",
  image: "",
  description: "",
};

const NO_COVER = "https://placehold.co/240x336?text=BookMini";
const LOW_STOCK = 5;

function toInput(f: FormState): ProductInput {
  return {
    name: f.name.trim(),
    author: f.author.trim(),
    price: Number(f.price),
    oldPrice: f.oldPrice ? Number(f.oldPrice) : null,
    stock: Number(f.stock),
    categoryId: Number(f.categoryId),
    image: f.image.trim(),
    description: f.description.trim(),
  };
}

function toForm(p: Product): FormState {
  return {
    name: p.name,
    author: p.author ?? "",
    price: String(p.price),
    oldPrice: p.oldPrice ? String(p.oldPrice) : "",
    stock: String(p.stock),
    categoryId: p.categoryId ? String(p.categoryId) : "",
    image: p.image ?? "",
    description: p.description ?? "",
  };
}

// Nhãn tồn kho có màu: hết hàng / sắp hết / còn hàng
function StockBadge({ stock }: { stock: number }) {
  if (stock === 0) return <span className="stock-badge out">Hết hàng</span>;
  if (stock <= LOW_STOCK) return <span className="stock-badge low">Còn {stock}</span>;
  return <span className="stock-badge ok">{stock} cuốn</span>;
}

export default function AdminProductsPage() {
  const { user } = useAuth();
  const canDelete = can(user?.role, "product.delete"); // xóa sách: chỉ Siêu Admin
  const [data, setData] = useState<ProductPage | null>(null);
  const [allBooks, setAllBooks] = useState<Product[]>([]);
  const [bookTotal, setBookTotal] = useState(0);
  const [categories, setCategories] = useState<Category[]>([]);
  const [page, setPage] = useState(1);
  const [keyword, setKeyword] = useState("");
  const [filterCat, setFilterCat] = useState("");
  const [form, setForm] = useState<FormState>(EMPTY);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [coverError, setCoverError] = useState(false);

  // Bảng sách: tìm kiếm + lọc danh mục làm ở server, chờ 300 ms sau lần gõ cuối
  const load = useCallback(() => {
    return getProducts({
      page,
      limit: 10,
      sort: "newest",
      keyword: keyword.trim() || undefined,
      categoryId: filterCat ? Number(filterCat) : undefined,
    })
      .then(setData)
      .catch((err) => setError(getErrorMessage(err)));
  }, [page, keyword, filterCat]);

  useEffect(() => {
    const timer = setTimeout(load, 300);
    return () => clearTimeout(timer);
  }, [load]);

  // Số liệu cho các thẻ thống kê
  const loadStats = useCallback(() => {
    getProducts({ limit: 50 })
      .then((res) => {
        setAllBooks(res.items);
        setBookTotal(res.total);
      })
      .catch(() => setAllBooks([]));
  }, []);

  useEffect(() => {
    loadStats();
    getCategories()
      .then(setCategories)
      .catch(() => setCategories([]));
  }, [loadStats]);

  const reloadAll = () => {
    load();
    loadStats();
  };

  const handleChange = (name: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (name === "image") setCoverError(false);
  };

  const resetForm = () => {
    setForm(EMPTY);
    setEditingId(null);
    setCoverError(false);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setSaving(true);
    try {
      if (editingId) {
        const p = await updateProduct(editingId, toInput(form));
        setMessage(`Đã cập nhật "${p.name}"`);
      } else {
        const p = await createProduct(toInput(form));
        setMessage(`Đã thêm "${p.name}" (mã #${p.id})`);
        setPage(1);
      }
      resetForm();
      reloadAll();
    } catch (err) {
      setError(getErrorMessage(err)); // lỗi zod, 401, 403... đều hiện ở đây
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (p: Product) => {
    setForm(toForm(p));
    setEditingId(p.id);
    setCoverError(false);
    setMessage("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (p: Product) => {
    if (!confirm(`Xóa sách "${p.name}"?`)) return;
    setError("");
    setMessage("");
    try {
      await deleteProduct(p.id);
      setMessage(`Đã xóa "${p.name}"`);
      if (editingId === p.id) resetForm();
      reloadAll();
    } catch (err) {
      setError(getErrorMessage(err)); // sách đã có trong đơn hàng: 409
    }
  };

  // Thống kê
  const lowCount = allBooks.filter((b) => b.stock > 0 && b.stock <= LOW_STOCK).length;
  const outCount = allBooks.filter((b) => b.stock === 0).length;
  const stockTotal = allBooks.reduce((sum, b) => sum + b.stock, 0);

  // Xem trước bìa sách
  const price = Number(form.price) || 0;
  const oldPrice = Number(form.oldPrice) || 0;
  const discount = oldPrice > price && price > 0 ? Math.round((1 - price / oldPrice) * 100) : 0;
  const catName = categories.find((c) => String(c.id) === form.categoryId)?.name;
  const coverSrc = form.image.trim() && !coverError ? form.image.trim() : NO_COVER;

  return (
    <div className="container page-block admin-page">
      <AdminNav />

      <div className="admin-stats">
        <div className="stat-card">
          <span className="stat-icon blue">📚</span>
          <div>
            <strong>{bookTotal}</strong>
            <span>Đầu sách</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon purple">🗂️</span>
          <div>
            <strong>{categories.length}</strong>
            <span>Danh mục</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon green">📦</span>
          <div>
            <strong>{stockTotal.toLocaleString("vi-VN")}</strong>
            <span>Cuốn trong kho</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon orange">⚠️</span>
          <div>
            <strong>
              {lowCount} <small>/ {outCount} hết</small>
            </strong>
            <span>Sắp hết hàng</span>
          </div>
        </div>
      </div>

      <form className="admin-card admin-editor" onSubmit={handleSubmit} noValidate>
        <div className="admin-card-head">
          <div>
            <h3>{editingId ? `Sửa sách #${editingId}` : "Thêm sách mới"}</h3>
            <p>
              {editingId
                ? "Chỉnh thông tin rồi bấm Lưu thay đổi."
                : "Điền thông tin sách, bìa sách sẽ hiện bên phải để xem trước."}
            </p>
          </div>
          {editingId && <span className="editing-tag">Đang sửa</span>}
        </div>

        <div className="admin-editor-body">
          <div className="admin-grid">
            <label className="span-2">
              <span>
                Tên sách <em>*</em>
              </span>
              <input
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="Ví dụ: Nhà Giả Kim"
              />
            </label>
            <label>
              Tác giả
              <input
                value={form.author}
                onChange={(e) => handleChange("author", e.target.value)}
                placeholder="Paulo Coelho"
              />
            </label>
            <label>
              <span>
                Danh mục <em>*</em>
              </span>
              <select value={form.categoryId} onChange={(e) => handleChange("categoryId", e.target.value)}>
                <option value="">-- Chọn danh mục --</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span>
                Giá bán (VND) <em>*</em>
              </span>
              <input
                type="number"
                min={0}
                value={form.price}
                onChange={(e) => handleChange("price", e.target.value)}
                placeholder="79000"
              />
            </label>
            <label>
              Giá gốc (VND)
              <input
                type="number"
                min={0}
                value={form.oldPrice}
                onChange={(e) => handleChange("oldPrice", e.target.value)}
                placeholder="Để trống nếu không giảm"
              />
            </label>
            <label>
              Tồn kho
              <input
                type="number"
                min={0}
                value={form.stock}
                onChange={(e) => handleChange("stock", e.target.value)}
              />
            </label>
            <label>
              Ảnh bìa (đường dẫn)
              <input
                value={form.image}
                onChange={(e) => handleChange("image", e.target.value)}
                placeholder="/images/books/... hoặc https://..."
              />
            </label>
            <label className="span-4">
              Mô tả
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => handleChange("description", e.target.value)}
                placeholder="Vài dòng giới thiệu nội dung sách"
              />
            </label>
          </div>

          <aside className="cover-preview" aria-label="Xem trước">
            <span className="cover-preview-label">Xem trước</span>
            <div className="cover-preview-img">
              <img src={coverSrc} alt="Bìa sách xem trước" onError={() => setCoverError(true)} />
              {discount > 0 && <span className="cover-discount">-{discount}%</span>}
            </div>
            <span className="cover-cat">{catName ?? "Chưa chọn danh mục"}</span>
            <strong className="cover-name">{form.name.trim() || "Tên sách"}</strong>
            <span className="cover-author">{form.author.trim() || "Tác giả"}</span>
            <div className="cover-price">
              <b>{price ? formatPrice(price) : "0 VND"}</b>
              {discount > 0 && <s>{formatPrice(oldPrice)}</s>}
            </div>
          </aside>
        </div>

        {error && <p className="admin-alert error">{error}</p>}
        {message && <p className="admin-alert success">{message}</p>}

        <div className="form-actions">
          <button className="btn" type="submit" disabled={saving}>
            {saving ? "Đang lưu..." : editingId ? "💾 Lưu thay đổi" : "＋ Thêm sách"}
          </button>
          {editingId ? (
            <button type="button" className="btn-ghost" onClick={resetForm}>
              Hủy sửa
            </button>
          ) : (
            <button type="button" className="btn-ghost" onClick={resetForm}>
              Xóa trắng form
            </button>
          )}
        </div>
      </form>

      <section className="admin-card">
        <div className="admin-card-head">
          <div>
            <h3>Danh sách sách</h3>
            <p>{data ? `${data.total} kết quả` : "Đang tải..."}</p>
          </div>
          <div className="admin-filters">
            <input
              type="search"
              value={keyword}
              onChange={(e) => {
                setKeyword(e.target.value);
                setPage(1);
              }}
              placeholder="🔍 Tìm theo tên sách..."
            />
            <select
              value={filterCat}
              onChange={(e) => {
                setFilterCat(e.target.value);
                setPage(1);
              }}
            >
              <option value="">Tất cả danh mục</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {!data ? (
          <p className="status">Đang tải danh sách sách...</p>
        ) : data.items.length === 0 ? (
          <p className="status">Không có sách nào khớp điều kiện lọc.</p>
        ) : (
          <>
            <div className="table-wrap">
              <table className="admin-table pretty">
                <thead>
                  <tr>
                    <th>Mã</th>
                    <th>Sách</th>
                    <th>Danh mục</th>
                    <th>Giá</th>
                    <th>Tồn kho</th>
                    <th>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {data.items.map((p) => (
                    <tr key={p.id} className={editingId === p.id ? "is-editing" : ""}>
                      <td className="cell-id">#{p.id}</td>
                      <td>
                        <Link to={`/products/${p.id}`} className="admin-book">
                          <img src={p.image || NO_COVER} alt="" />
                          <span>
                            {p.name}
                            <small>{p.author}</small>
                          </span>
                        </Link>
                      </td>
                      <td>
                        <span className="cat-chip">{p.category}</span>
                      </td>
                      <td>
                        <b className="cell-price">{formatPrice(p.price)}</b>
                        {p.oldPrice ? <s className="cell-old">{formatPrice(p.oldPrice)}</s> : null}
                      </td>
                      <td>
                        <StockBadge stock={p.stock} />
                      </td>
                      <td className="row-actions">
                        <button className="icon-action edit" onClick={() => handleEdit(p)} title="Sửa">
                          ✏️ Sửa
                        </button>
                        {canDelete && (
                          <button className="icon-action del" onClick={() => handleDelete(p)} title="Xóa">
                            🗑️ Xóa
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination page={data.page} totalPages={data.totalPages} onChange={setPage} />
          </>
        )}
      </section>
    </div>
  );
}
