import { Link } from "react-router";

// Trang giới thiệu: sứ mệnh, chính sách giao hàng – đổi trả, thông tin liên hệ
export default function AboutPage() {
  return (
    <div className="container about-page">
      <section className="about-hero">
        <h1>Về BookMini</h1>
        <p>
          BookMini là nhà sách online nhỏ dành cho người yêu sách: chọn lọc các đầu sách văn học, kỹ
          năng sống, công nghệ và thiếu nhi, giá rõ ràng, đặt hàng nhanh và giao tận nơi.
        </p>
      </section>

      <div className="about-grid">
        <article className="about-card">
          <span className="about-icon" aria-hidden="true">🎯</span>
          <h3>Sứ mệnh</h3>
          <p>
            Giúp mọi người tìm được cuốn sách phù hợp chỉ trong vài phút: tìm theo tên sách hoặc tác
            giả, lọc theo danh mục, xem tồn kho và đặt hàng ngay trên web.
          </p>
        </article>

        <article className="about-card">
          <span className="about-icon" aria-hidden="true">🚚</span>
          <h3>Giao hàng</h3>
          <ul>
            <li>Miễn phí giao hàng cho đơn từ 200.000 VND.</li>
            <li>Nội thành giao trong 1–2 ngày, tỉnh khác 3–5 ngày.</li>
            <li>Theo dõi trạng thái đơn trong mục “Đơn hàng của tôi”.</li>
          </ul>
        </article>

        <article className="about-card">
          <span className="about-icon" aria-hidden="true">🔄</span>
          <h3>Đổi trả</h3>
          <ul>
            <li>Đổi trả trong 7 ngày nếu sách lỗi in, rách hoặc giao nhầm.</li>
            <li>Sách đổi cần còn nguyên tem, không viết vẽ.</li>
            <li>Đơn chưa giao có thể hủy, tiền hàng không bị tính.</li>
          </ul>
        </article>

        <article className="about-card">
          <span className="about-icon" aria-hidden="true">📞</span>
          <h3>Liên hệ</h3>
          <ul>
            <li>Hotline: 1900 0000 (8:00 – 21:00 mỗi ngày)</li>
            <li>Email: hotro@bookmini.vn</li>
            <li>Địa chỉ: Thủ Dầu Một, Bình Dương</li>
          </ul>
        </article>
      </div>

      <p className="about-note">
        BookMini là đồ án học phần Công nghệ lập trình hiện đại, xây bằng React + TypeScript và
        Express + MySQL. <Link to="/">Xem sách ngay →</Link>
      </p>
    </div>
  );
}
