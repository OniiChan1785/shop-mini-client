# Lab 4 – BookMini nhiều trang với React Router và Context

## Bước 1 – User story (vai trò: Khách hàng)

1. Là khách hàng, tôi muốn tìm sách theo tên để nhanh chóng thấy cuốn mình cần.
2. Là khách hàng, tôi muốn xem sách theo từng danh mục (Văn học, Kỹ năng sống, Công nghệ, Thiếu nhi) để dễ chọn sách cùng chủ đề.
3. Là khách hàng, tôi muốn mở trang chi tiết của một cuốn sách để đọc mô tả, tác giả, giá và số lượng còn lại trước khi mua.
4. Là khách hàng, tôi muốn chọn số lượng rồi bấm "Mua ngay" để thêm sách vào giỏ và chuyển thẳng tới trang giỏ hàng.
5. Là khách hàng, tôi muốn tăng, giảm hoặc xóa sách trong giỏ để điều chỉnh đơn hàng và thấy tổng tiền cập nhật ngay.
6. Là khách hàng, tôi muốn giỏ hàng vẫn còn khi tải lại trang để không phải chọn lại từ đầu.
7. Là khách hàng, tôi muốn thấy gợi ý sách tương tự ở trang chi tiết để khám phá thêm sách cùng chủ đề.

## Bước 1 – Sitemap

| URL | Trang | Component |
|---|---|---|
| `/` | Trang chủ | `HomePage` |
| `/products/:id` | Chi tiết sách | `ProductDetailPage` |
| `/category/:name` | Sách theo danh mục (bài về nhà) | `CategoryPage` |
| `/cart` | Giỏ hàng | `CartPage` |
| `/about` | Giới thiệu | `AboutPage` |
| `*` | Không tìm thấy (404) | `NotFoundPage` |

Tất cả dùng chung khung `Layout`: `Header` ở trên, `<Outlet />` ở giữa, `Footer` ở dưới.

```
Layout (Header + Footer)
├── /                  HomePage ──► bấm sách ──► /products/:id
│                         └─ bấm danh mục ──► /category/:name
├── /products/:id      ProductDetailPage ──► "Mua ngay" ──► /cart
├── /category/:name    CategoryPage
├── /cart              CartPage
├── /about             AboutPage
└── *                  NotFoundPage
```

## Đã làm gì (Bước 2 → 5)

| Bước | File | Việc đã làm |
|---|---|---|
| 2 | `package.json` | Cài `react-router` (bản 8, import từ `"react-router"`) |
| 2 | `src/components/Layout.tsx` (mới) | Khung chung Header + `<Outlet />` + Footer |
| 2 | `src/App.tsx` | Chỉ còn khai báo route (6 route, có `/category/:name`) |
| 2 | `src/main.tsx` | Bọc `<BrowserRouter>` và `<CartProvider>` |
| 2 | `src/components/Header.tsx` | Dùng `Link`/`NavLink`, số lượng giỏ lấy từ `useCart()` |
| 2 | `src/components/Footer.tsx`, `CategoryList.tsx` | Đổi `<a href>` thành `<Link to>`; danh mục link tới `/category/:name` |
| 3 | `public/data/products.json` (mới) | "API giả": 11 cuốn sách, có thêm `description` |
| 3 | `src/data/products.ts` | Thêm trường `description?` vào kiểu `Product` |
| 3 | `src/services/productService.ts` (mới) | `getProducts()`, `getProductById()` gọi `fetch` |
| 3 | `src/pages/HomePage.tsx` (mới) | `useEffect` tải dữ liệu, 3 trạng thái đang tải / lỗi / có dữ liệu; giữ banner, danh mục, tìm kiếm và các khu sách cũ |
| 4 | `src/context/CartContext.tsx` (mới) | Giỏ hàng dùng chung, lưu `localStorage` khóa `shopmini-cart` |
| 4 | `src/hooks/useCart.ts` (mới) | Hook lấy giỏ hàng, báo lỗi nếu quên `CartProvider` |
| 4 | `src/components/ProductCard.tsx` | Gọi `add()` từ Context; ảnh và tên sách là link tới trang chi tiết |
| 4 | `src/components/ProductList.tsx` | Bỏ prop `onAdd` |
| 4 | `src/components/CartPanel.tsx` | Đã xóa (thay bằng trang `/cart`) |
| 5 | `src/pages/ProductDetailPage.tsx` (mới) | `useParams` đọc id, chọn số lượng, "Mua ngay" → `/cart` |
| 5 | `src/pages/CartPage.tsx` (mới) | Bảng giỏ hàng: tăng/giảm/xóa, thành tiền, tổng cộng |
| 5 | `src/pages/AboutPage.tsx`, `NotFoundPage.tsx` (mới) | Trang giới thiệu và trang 404 |
| 5 | `src/App.css` | Bỏ CSS khung giỏ hàng nổi của Lab 3; thêm CSS Lab 4 (chi tiết 2 cột, bảng giỏ hàng, thông báo) |
| – | `vite.config.ts` | Luôn chạy cổng 5173 (`strictPort`) |

### Bài tập về nhà
1. Route `/category/:name` (`CategoryPage.tsx`); trang chi tiết có link danh mục.
2. Trang chi tiết có khu "Sách tương tự": tối đa 3 cuốn cùng danh mục, không gồm cuốn đang xem.
3. Trang giỏ hàng có nút "Xóa hết" dùng `clear()` của Context.

## Kiểm tra trước khi nộp
- [ ] Trang chủ hiện "Đang tải sách..." rất nhanh rồi ra 11 cuốn.
- [ ] Bấm tên "Đắc Nhân Tâm" → URL `/products/1`; chọn số lượng 2, bấm "Mua ngay" → sang `/cart`, tổng 172.000 đ.
- [ ] Nhấn F5 ở trang giỏ hàng: dữ liệu vẫn còn. DevTools → Application → Local Storage có khóa `shopmini-cart`.
- [ ] Mở `/products/999` → "Không tìm thấy sách."; mở `/abc` → "404 – Không tìm thấy trang".
- [ ] Bấm link không bị tải lại cả trang.

**Nộp:** link commit GitHub + ảnh chụp file này (user story/sitemap) + ảnh chụp trang giỏ hàng sau khi nhấn F5.
