import { Route, Routes } from "react-router";
import Layout from "./components/layout/Layout";
import ProtectedRoute from "./components/common/ProtectedRoute";
import HomePage from "./pages/shop/HomePage";
import ProductDetailPage from "./pages/shop/ProductDetailPage";
import CategoryPage from "./pages/shop/CategoryPage";
import CartPage from "./pages/order/CartPage";
import CheckoutPage from "./pages/order/CheckoutPage";
import OrderSuccessPage from "./pages/order/OrderSuccessPage";
import LoginPage from "./pages/account/LoginPage";
import RegisterPage from "./pages/account/RegisterPage";
import MyOrdersPage from "./pages/order/MyOrdersPage";
import AccountPage from "./pages/account/AccountPage";
import AdminProductsPage from "./pages/admin/AdminProductsPage";
import AdminOrdersPage from "./pages/admin/AdminOrdersPage";
import AdminUsersPage from "./pages/admin/AdminUsersPage";
import AdminBackupPage from "./pages/admin/AdminBackupPage";
import AboutPage from "./pages/shop/AboutPage";
import WishlistPage from "./pages/shop/WishlistPage";
import NotFoundPage from "./pages/shop/NotFoundPage";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="products/:id" element={<ProductDetailPage />} />
        <Route path="category/:name" element={<CategoryPage />} /> {/* bài tập về nhà Lab 4 */}
        <Route path="cart" element={<CartPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="wishlist" element={<WishlistPage />} />

        {/* Lab 8: tài khoản */}
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />

        {/* Cần đăng nhập */}
        <Route path="checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
        <Route path="orders/:id" element={<ProtectedRoute><OrderSuccessPage /></ProtectedRoute>} />
        <Route path="my-orders" element={<MyOrdersPage />} /> {/* chưa đăng nhập: trang tự hiện lời nhắc */}
        <Route path="account" element={<ProtectedRoute><AccountPage /></ProtectedRoute>} />

        {/* Quản trị: admin con và Siêu Admin */}
        <Route
          path="admin/products"
          element={<ProtectedRoute permission="product.update"><AdminProductsPage /></ProtectedRoute>}
        />
        <Route
          path="admin/orders"
          element={<ProtectedRoute permission="order.view"><AdminOrdersPage /></ProtectedRoute>}
        />

        {/* Chỉ Siêu Admin */}
        <Route
          path="admin/users"
          element={<ProtectedRoute permission="user.manage"><AdminUsersPage /></ProtectedRoute>}
        />
        <Route
          path="admin/backups"
          element={<ProtectedRoute permission="backup.manage"><AdminBackupPage /></ProtectedRoute>}
        />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
