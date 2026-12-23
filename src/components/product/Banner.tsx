// Ba bìa sách xếp xòe như quạt bên phải banner
const featuredCovers = [
  { src: "/images/books/mat-biec.jpg", alt: "Bìa sách Mắt Biếc" },
  { src: "/images/books/atomic-habits.jpg", alt: "Bìa sách Atomic Habits" },
  { src: "/images/books/hoang-tu-be.jpg", alt: "Bìa sách Hoàng Tử Bé" },
];

const perks = [
  { icon: "🚚", text: "Freeship đơn từ 200.000 VND" },
  { icon: "🏷️", text: "Giảm đến 20%" },
  { icon: "📦", text: "Đóng gói cẩn thận" },
];

export default function Banner() {
  return (
    <section className="container">
      <div className="banner">
        <div className="banner-text">
          <span className="banner-tag">Hội sách cuối năm</span>
          <h1>
            Tìm cuốn sách <span className="banner-highlight">tiếp theo</span> của bạn
          </h1>
          <p>
            Văn học, kỹ năng sống, công nghệ, thiếu nhi – sách hay chọn lọc, giá tốt mỗi ngày.
          </p>
          <div className="banner-actions">
            <a href="#sach-noi-bat" className="btn btn-light">
              Mua ngay →
            </a>
            <a href="#tac-gia" className="btn btn-ghost">
              Tác giả nổi bật
            </a>
          </div>
          <ul className="banner-perks">
            {perks.map((p) => (
              <li key={p.text}>
                <span aria-hidden="true">{p.icon}</span> {p.text}
              </li>
            ))}
          </ul>
        </div>
        <div className="banner-books" aria-hidden="true">
          {featuredCovers.map((c, i) => (
            <img key={c.src} className={`banner-cover cover-${i + 1}`} src={c.src} alt={c.alt} />
          ))}
          <span className="banner-sticker">-20%</span>
        </div>
      </div>
    </section>
  );
}
