import { useEffect, useState } from "react";
import { Link } from "react-router";
import type { Product } from "../../data/products";
import { getProducts } from "../../services/productService";

// Tác giả nổi bật: tên dùng để tìm sách (server tìm theo tên sách hoặc tác giả)
const AUTHORS = [
  { name: "Nguyễn Nhật Ánh", note: "Nhà văn của tuổi học trò", color: "#16a34a" },
  { name: "Robert C. Martin", note: "\"Uncle Bob\" – mã sạch, kiến trúc sạch", color: "#1f5fd1" },
  { name: "Paulo Coelho", note: "Tác giả Nhà Giả Kim", color: "#d97706" },
  { name: "Tô Hoài", note: "Cha đẻ Dế Mèn phiêu lưu ký", color: "#db2777" },
];

type AuthorBooks = { total: number; covers: Product[] };

// Lấy chữ cái đầu của họ và tên, ví dụ "Nguyễn Nhật Ánh" -> "NA"
function initials(name: string) {
  const words = name.replace(/[^\p{L}\s]/gu, "").trim().split(/\s+/);
  return (words[0][0] + (words.length > 1 ? words[words.length - 1][0] : "")).toUpperCase();
}

export default function FeaturedAuthors() {
  const [books, setBooks] = useState<Record<string, AuthorBooks>>({});

  // Mỗi tác giả gọi API một lần: lấy tổng số sách và 3 bìa đầu tiên
  useEffect(() => {
    AUTHORS.forEach((a) => {
      getProducts({ keyword: a.name, limit: 3 })
        .then((res) =>
          setBooks((prev) => ({ ...prev, [a.name]: { total: res.total, covers: res.items } }))
        )
        .catch(() => {});
    });
  }, []);

  const scrollToBooks = () => {
    // Đợi trang chủ lọc xong rồi cuộn xuống danh sách sách
    setTimeout(() => document.getElementById("sach-noi-bat")?.scrollIntoView(), 300);
  };

  return (
    <section className="container section" id="tac-gia">
      <div className="section-head">
        <h2 className="section-title">Tác giả nổi bật</h2>
        <span className="section-sub">Bấm để xem sách của tác giả</span>
      </div>
      <div className="author-list">
        {AUTHORS.map((a) => {
          const info = books[a.name];
          return (
            <Link
              key={a.name}
              to={`/?keyword=${encodeURIComponent(a.name)}`}
              className="author-card"
              onClick={scrollToBooks}
            >
              <span className="author-avatar" style={{ background: a.color }}>
                {initials(a.name)}
              </span>
              <span className="author-name">{a.name}</span>
              <span className="author-note">{a.note}</span>
              <span className="author-covers" aria-hidden="true">
                {info?.covers.map((p) => (
                  <img key={p.id} src={p.image} alt="" loading="lazy" />
                ))}
              </span>
              <span className="author-count">
                {info ? `${info.total} cuốn sách →` : "Đang tải..."}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
