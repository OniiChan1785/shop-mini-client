import { useEffect } from "react";
import { useLocation } from "react-router";

// Sang trang mới thì cuộn lên đầu (mặc định trình duyệt giữ nguyên vị trí cuộn).
// Link có dấu # (ví dụ /?categoryId=2#sach-noi-bat) thì cuộn tới đúng khu đó.
export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    // "instant": bỏ qua hiệu ứng cuộn mượt của trang, nhảy thẳng lên đầu
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  useEffect(() => {
    if (!hash) return;
    // Khu cần tới có thể chưa vẽ xong (đang tải sách): thử lại mỗi 100 ms, tối đa 2 giây
    let tries = 0;
    const timer = setInterval(() => {
      const el = document.getElementById(hash.slice(1));
      tries++;
      if (el || tries > 20) {
        clearInterval(timer);
        el?.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
    return () => clearInterval(timer);
  }, [hash, key]);

  return null;
}
