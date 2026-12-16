# Nâng cấp cấu trúc và giao diện (sau Lab 8)

## Cấu trúc thư mục mới
Vẫn giữ các thư mục theo đề (`components/`, `pages/`, `services/`, `context/`, `hooks/`, `types/`, `utils/`), nhưng chia nhỏ bên trong cho dễ tìm:

```
src/
├── components/
│   ├── layout/    Header, Footer, Layout, AdminNav – khung trang
│   ├── product/   ProductCard, ProductList, CategoryList, SearchBar, Banner – hiển thị sách
│   └── common/    Pagination, ProtectedRoute, EmptyState, ProductSkeleton, PasswordInput, ScrollToTop, BackToTop – dùng chung
├── pages/
│   ├── shop/      Trang chủ, danh mục, chi tiết sách, giới thiệu, 404
│   ├── order/     Giỏ hàng, đặt hàng, đặt hàng thành công, đơn của tôi
│   ├── account/   Đăng nhập, đăng ký, tài khoản
│   └── admin/     Quản trị sách, quản trị đơn hàng
├── context/       AuthContext, CartContext, ToastContext (mới)
├── hooks/         useAuth, useCart, useToast (mới)
├── styles/        CSS chia theo phần: base, header, home, footer, shop, polish, checkout, account, ux
└── index.css      Nạp các file trong styles/ theo đúng thứ tự
```

`App.css` 1.500 dòng được tách thành các file nhỏ trong `styles/` (giữ nguyên thứ tự nên giao diện không bị lệch).

## Nâng cấp trải nghiệm (UI/UX)
| Tính năng | Ở đâu |
|---|---|
| Thông báo nhỏ góc phải khi thêm sách vào giỏ, khi đăng xuất | `context/ToastContext.tsx`, `hooks/useToast.ts` |
| Khung xám nhấp nháy khi đang tải sách (thay cho chữ "Đang tải...") | `components/common/ProductSkeleton.tsx` |
| Màn hình trống thân thiện có icon và nút đi tiếp: giỏ trống, không tìm thấy sách, chưa có đơn, trang 404 | `components/common/EmptyState.tsx` |
| Sang trang mới tự lên đầu trang | `components/common/ScrollToTop.tsx` |
| Nút tròn "↑" lên đầu trang khi cuộn xa | `components/common/BackToTop.tsx` |
| Nút Hiện/Ẩn trong ô mật khẩu (đăng nhập, đăng ký, đổi mật khẩu) | `components/common/PasswordInput.tsx` |
| Tắt hiệu ứng chuyển động nếu máy người dùng đã tắt hiệu ứng | `styles/ux.css` |
