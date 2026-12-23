import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";
import ScrollToTop from "../common/ScrollToTop";
import BackToTop from "../common/BackToTop";

export default function Layout() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Outlet /> {/* Nội dung của từng trang được đặt vào đây */}
      </main>
      <Footer />
      <CartDrawer />
      <BackToTop />
    </>
  );
}
