import { useEffect } from "react";
import { useLocation } from "react-router";

// Sang trang mới thì cuộn lên đầu (mặc định trình duyệt giữ nguyên vị trí cuộn)
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // "instant": bỏ qua hiệu ứng cuộn mượt của trang, nhảy thẳng lên đầu
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
