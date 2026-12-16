# Lab 7 – Ghép BookMini: React gọi API Express

Web BookMini (`shop-mini-client`) giờ lấy sách từ MySQL qua API của `shop-mini-server` và đặt hàng thật.

## Cách chạy (2 terminal)
1. XAMPP → Start **MySQL**.
2. Terminal 1 – `shop-mini-server`: `npm run dev` (cổng 4000). File `.env` có `CLIENT_URL=http://localhost:5173`.
3. Terminal 2 – `shop-mini-client`: tạo file `.env` từ `.env.example` (`VITE_API_URL=http://localhost:4000/api`), rồi `npm install` và `npm run dev` (cổng 5173).

## Đã làm
| Bước | Nội dung |
|---|---|
| 1 | Server: CORS chỉ cho `CLIENT_URL`. Client: `axios`, `.env` (`VITE_API_URL`), `src/services/api.ts` (một axios instance + `getErrorMessage`). Xóa `public/data/` |
| 2 | `src/types/api.ts`; `productService` gọi `/products`, `/products/:id`, `/categories`; `SearchBar` dùng danh mục `{ id, name }`; `Pagination`; trang chủ lọc, sắp xếp, phân trang **ở server**, debounce 400 ms; ảnh dự phòng trong `ProductCard` |
| 3 | Trang chi tiết bắt lỗi 404 từ server, hiện câu thông báo của server |
| 4 | `orderService`; trang `/checkout` (form có kiểm soát, kiểm tra ở client, hiện lỗi server, xóa giỏ rồi chuyển trang); trang `/orders/:id` (mã đơn, người nhận, bảng sách với đơn giá, tổng tiền); nút "Đặt hàng" trong giỏ |
| Thêm | Server: `GET /categories` trả kèm `productCount` để khu "Danh mục" hiện số cuốn; bấm danh mục thì lọc trang chủ |

### Bài tập về nhà
1. Bộ lọc nằm trên URL bằng `useSearchParams` (`/?keyword=mat biec&categoryId=2&sort=price_asc&page=2`): gửi link cho người khác vẫn thấy đúng trang, nút Back của trình duyệt vẫn đúng.
2. Trang chi tiết có "Sách tương tự" gọi `getProducts({ categoryId, limit: 4 })` (bỏ cuốn đang xem).

## Kết quả kiểm thử (CSDL sạch: chạy lại schema.sql + seed.sql)
| Kiểm tra | Kết quả |
|---|---|
| Trang chủ | 8 sách mới nhất, "Trang 1/2"; bấm "Sau →" ra 4 cuốn còn lại |
| Chọn danh mục "Văn học" | 4 cuốn |
| Gõ "mat biec" | chỉ còn Mắt Biếc; DevTools → Network chỉ có **1** request `/products?keyword=...` |
| `/products/999` | "Không tìm thấy sản phẩm" (câu của server) |
| Đặt hàng với form trống | 3 dòng lỗi đỏ |
| 2 Đắc Nhân Tâm + 1 Clean Code | Sang "Đặt hàng thành công", tổng **567.000 đ**, Header "Giỏ hàng 0" |
| MySQL | `SELECT stock FROM products WHERE id = 1;` → 23 (25 − 2); Clean Code 7 → 6 |
| Đặt 5 cuốn The Pragmatic Programmer | Hiện lỗi server: "The Pragmatic Programmer" chỉ còn 2 sản phẩm |
| Tắt back-end, tải lại trang chủ | "Không kết nối được máy chủ. Back-end đã chạy chưa?" |

## Nộp bài
- Link commit Lab 7 của **hai** repo: `shop-mini-client` và `shop-mini-server`.
- Ảnh trang "Đặt hàng thành công".
- Ảnh bảng `orders` trong phpMyAdmin có đơn vừa đặt.

> Sau Lab 8, cấu trúc thư mục đã được chia nhỏ hơn – xem `NANG-CAP.md`.
