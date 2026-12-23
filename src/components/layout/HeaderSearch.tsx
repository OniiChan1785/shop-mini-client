import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import type { Product } from "../../data/products";
import { getProducts } from "../../services/productService";
import { formatPrice } from "../../utils/format";

// Ô tìm kiếm trên header: gõ tới đâu gợi ý sách tới đó (tìm theo tên sách hoặc tác giả)
export default function HeaderSearch() {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const boxRef = useRef<HTMLFormElement>(null);

  // Debounce: chờ 300 ms sau lần gõ cuối mới gọi API
  useEffect(() => {
    const kw = keyword.trim();
    if (!kw) return; // ô trống: không gọi API (khung gợi ý cũng đã ẩn)
    const timer = setTimeout(() => {
      setLoading(true);
      getProducts({ keyword: kw, limit: 5 })
        .then((res) => {
          setResults(res.items);
          setTotal(res.total);
        })
        .catch(() => {
          setResults([]);
          setTotal(0);
        })
        .finally(() => setLoading(false));
    }, 300);
    return () => clearTimeout(timer);
  }, [keyword]);

  // Bấm ra ngoài ô tìm kiếm thì đóng gợi ý
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const close = () => {
    setOpen(false);
    setKeyword("");
  };

  // Enter: về trang chủ, lọc theo từ khóa (trang chủ đọc keyword trên URL)
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const kw = keyword.trim();
    if (!kw) return;
    navigate(`/?keyword=${encodeURIComponent(kw)}#sach-noi-bat`);
    close();
  };

  const kw = keyword.trim();

  return (
    <form className="hd-search" onSubmit={handleSubmit} ref={boxRef} role="search">
      <input
        type="search"
        placeholder="Tìm tên sách, tác giả..."
        value={keyword}
        onChange={(e) => {
          setKeyword(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
        aria-label="Tìm sách"
      />
      <button type="submit" className="hd-search-btn" aria-label="Tìm">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </button>

      {open && kw !== "" && (
        <div className="hd-suggest">
          {loading && <p className="hd-suggest-note">Đang tìm...</p>}
          {!loading && results.length === 0 && (
            <p className="hd-suggest-note">Không có sách nào khớp “{kw}”.</p>
          )}
          {!loading &&
            results.map((p) => (
              <Link key={p.id} to={`/products/${p.id}`} className="hd-suggest-item" onClick={close}>
                <img src={p.image} alt="" />
                <span className="hd-suggest-text">
                  <strong>{p.name}</strong>
                  <small>{p.author}</small>
                </span>
                <span className="hd-suggest-price">{formatPrice(p.price)}</span>
              </Link>
            ))}
          {!loading && total > results.length && (
            <button type="submit" className="hd-suggest-all">
              Xem tất cả {total} kết quả →
            </button>
          )}
        </div>
      )}
    </form>
  );
}
