# Lab 8 – Đăng nhập, phân quyền, trang quản trị (phía web)

Chạy server trước (xem `shop-mini-server/docs/LAB8.md`), rồi `npm run dev` ở thư mục này.

## Đã làm
| File | Nội dung |
|---|---|
| `src/types/auth.ts` | `User`, `AuthResponse` |
| `src/services/api.ts` | `TOKEN_KEY`; **request interceptor** tự gắn `Authorization: Bearer …` vào mọi request; **response interceptor** gặp 401 thì xóa token và về `/login?expired=1` (bài về nhà) |
| `src/services/authService.ts` | `login`, `register`, `getMe`, `changePassword` |
| `src/services/orderService.ts` | `getMyOrders`; admin: `getAllOrders`, `updateOrderStatus` |
| `src/services/productService.ts` | admin: `createProduct`, `updateProduct`, `deleteProduct` |
| `src/context/AuthContext.tsx`, `src/hooks/useAuth.ts` | Giữ người dùng đăng nhập; mở trang còn token thì gọi `/auth/me` (F5 vẫn đăng nhập) |
| `src/main.tsx` | `BrowserRouter > AuthProvider > CartProvider > App` |
| `src/components/common/ProtectedRoute.tsx` | Chưa đăng nhập → `/login` (nhớ trang đang muốn vào); sai vai trò → "Bạn không có quyền truy cập trang này." |
| `src/pages/account/LoginPage.tsx`, `RegisterPage.tsx` | Đăng nhập / đăng ký, xong quay về đúng trang (ví dụ `/checkout`) |
| `src/pages/order/MyOrdersPage.tsx` | Đơn của tôi, trạng thái có màu |
| `src/pages/account/AccountPage.tsx` | Thông tin tài khoản + đổi mật khẩu (bài về nhà) |
| `src/pages/admin/AdminProductsPage.tsx` | Form dùng chung thêm / sửa sách (tên, tác giả, danh mục, giá, giá gốc, tồn kho, ảnh, mô tả) + bảng có Sửa / Xóa, phân trang |
| `src/pages/admin/AdminOrdersPage.tsx` | Quản trị đơn hàng: lọc theo trạng thái, chuyển trạng thái, hủy đơn (bài về nhà) |
| `src/components/layout/Header.tsx` | Đăng nhập rồi: "Đơn của tôi", tên người dùng (vào trang tài khoản), "Đăng xuất"; admin thêm "Quản trị" |
| `src/App.tsx` | Route `/login`, `/register`; cần đăng nhập: `/checkout`, `/orders/:id`, `/my-orders`, `/account`; chỉ admin: `/admin/products`, `/admin/orders` |
| `src/pages/order/CheckoutPage.tsx` | Điền sẵn họ tên của tài khoản |

## Kiểm thử trên giao diện (đã chạy)
| Kiểm tra | Kết quả |
|---|---|
| Chưa đăng nhập, thêm sách vào giỏ, bấm Đặt hàng | Chuyển sang `/login`; đăng ký / đăng nhập xong quay lại `/checkout`, ô họ tên đã điền sẵn |
| Đăng ký mật khẩu `12345678` / hai mật khẩu khác nhau | "Mật khẩu phải có chữ" (server) / "Hai mật khẩu không khớp nhau" (client) |
| Đặt hàng xong vào "Đơn của tôi" | Thấy đơn vừa đặt |
| Nhấn F5 | Vẫn đăng nhập |
| Khách gõ tay `/admin/products` | "Bạn không có quyền truy cập trang này." |
| Đăng nhập admin | Có link "Quản trị"; thêm, sửa, xóa sách được, trang chủ đổi theo ngay |
| Admin xóa sách đã có trong đơn | Hiện lỗi 409 của server |
| Admin đổi trạng thái đơn, hủy đơn | Chờ xác nhận → Đã xác nhận → Đang giao → Đã hủy; tồn kho được cộng lại |
| Token hết hạn giữa chừng | Tự đăng xuất, về trang đăng nhập với thông báo "Phiên đăng nhập đã hết hạn" |
| DevTools → Network | Request có header `Authorization: Bearer …` |

## Nộp bài
- Link commit Lab 8 của hai repo.
- Ảnh: trang đăng nhập, "Đơn của tôi", trang quản trị (đăng nhập admin), khách vào `/admin/products` bị chặn, kết quả `requests.http` (401 / 403 / 201), bảng `users` trong phpMyAdmin (cột `password_hash` dạng `$2b$10$…`).
