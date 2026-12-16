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

export default function AdminProductsPage() {
  const [data, setData] = useState<ProductPage | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [page, setPage] = useState(1);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // Tải lại danh sách (sách mới nhất trước)
  const load = useCallback(() => {
    getProducts({ page, limit: 10, sort: "newest" })
      .then(setData)
      .catch((err) => setError(getErrorMessage(err)));
  }, [page]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  const handleChange = (name: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setForm(EMPTY);
    setEditingId(null);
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
      load();
    } catch (err) {
      setError(getErrorMessage(err)); // lỗi zod, 401, 403... đều hiện ở đây
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (p: Product) => {
    setForm(toForm(p));
    setEditingId(p.id);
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
      load();
    } catch (err) {
      setError(getErrorMessage(err)); // sách đã có trong đơn hàng: 409
    }
  };

  return (
    <div className="container page-block">
      <AdminNav />

      <form className="form admin-form" onSubmit={handleSubmit} noValidate>
        <h3>{editingId ? `Sửa sách #${editingId}` : "Thêm sách mới"}</h3>
        <div className="admin-grid">
          <label className="span-2">
            Tên sách
            <input value={form.name} onChange={(e) => handleChange("name", e.target.value)} />
          </label>
          <label>
            Tác giả
            <input value={form.author} onChange={(e) => handleChange("author", e.target.value)} />
          </label>
          <label>
            Danh mục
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
            Giá bán (đ)
            <input
              type="number"
              min={0}
              value={form.price}
              onChange={(e) => handleChange("price", e.target.value)}
            />
          </label>
          <label>
            Giá gốc (để trống nếu không giảm)
            <input
              type="number"
              min={0}
              value={form.oldPrice}
              onChange={(e) => handleChange("oldPrice", e.target.value)}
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
          <label className="span-2">
            Mô tả
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => handleChange("description", e.target.value)}
            />
          </label>
        </div>
        {error && <p className="error">{error}</p>}
        {message && <p className="success">{message}</p>}
        <div className="form-actions">
          <button className="btn" type="submit" disabled={saving}>
            {saving ? "Đang lưu..." : editingId ? "Lưu thay đổi" : "Thêm sách"}
          </button>
          {editingId && (
            <button type="button" className="link-btn" onClick={resetForm}>
              Hủy sửa
            </button>
          )}
        </div>
      </form>

      {!data ? (
        <p className="status">Đang tải danh sách sách...</p>
      ) : (
        <>
          <div className="table-wrap">
            <table className="cart-table admin-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Sách</th>
                  <th>Danh mục</th>
                  <th>Giá</th>
                  <th>Tồn kho</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((p) => (
                  <tr key={p.id} className={editingId === p.id ? "is-editing" : ""}>
                    <td>{p.id}</td>
                    <td>
                      <Link to={`/products/${p.id}`} className="cart-book">
                        <img src={p.image || "https://placehold.co/80x112?text=BM"} alt="" />
                        <span>
                          {p.name}
                          <small>{p.author}</small>
                        </span>
                      </Link>
                    </td>
                    <td>{p.category}</td>
                    <td>{formatPrice(p.price)}</td>
                    <td className={p.stock <= 5 ? "low-stock" : ""}>{p.stock}</td>
                    <td className="row-actions">
                      <button className="link-btn" onClick={() => handleEdit(p)}>
                        Sửa
                      </button>
                      <button className="link-btn danger" onClick={() => handleDelete(p)}>
                        Xóa
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination page={data.page} totalPages={data.totalPages} onChange={setPage} />
        </>
      )}
    </div>
  );
}
