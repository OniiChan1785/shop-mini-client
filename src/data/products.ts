export type Product = {
  id: number;
  name: string;
  author: string;
  price: number;
  oldPrice?: number | null; // giá gốc (nếu đang giảm giá); API trả null khi không giảm
  categoryId?: number; // Lab 7: API trả về trường này
  image: string;
  category: string;
  stock: number;
  description?: string; // Lab 4: mô tả hiện ở trang chi tiết
};

// Lab 4: trang web đọc dữ liệu từ public/data/products.json (qua productService).
// Mảng dưới đây vẫn giữ để chạy playground/test-cart.ts của Lab 2.

export const products: Product[] = [
  { id: 1, name: "Đắc Nhân Tâm", author: "Dale Carnegie", price: 86000, oldPrice: 108000, image: "/images/books/dac-nhan-tam.jpg", category: "Kỹ năng sống", stock: 25 },
  { id: 2, name: "Nhà Giả Kim", author: "Paulo Coelho", price: 79000, image: "/images/books/nha-gia-kim.jpg", category: "Văn học", stock: 18 },
  { id: 3, name: "Tôi Thấy Hoa Vàng Trên Cỏ Xanh", author: "Nguyễn Nhật Ánh", price: 125000, image: "/images/books/hoa-vang-co-xanh.jpg", category: "Văn học", stock: 0 },
  { id: 4, name: "Clean Code", author: "Robert C. Martin", price: 395000, oldPrice: 450000, image: "/images/books/clean-code.jpg", category: "Công nghệ", stock: 7 },
  { id: 5, name: "Dế Mèn Phiêu Lưu Ký", author: "Tô Hoài", price: 65000, image: "/images/books/de-men.jpg", category: "Thiếu nhi", stock: 30 },
  { id: 6, name: "Tư Duy Nhanh Và Chậm", author: "Daniel Kahneman", price: 239000, oldPrice: 299000, image: "/images/books/tu-duy-nhanh-cham.jpg", category: "Kỹ năng sống", stock: 3 },
  { id: 7, name: "Mắt Biếc", author: "Nguyễn Nhật Ánh", price: 110000, image: "/images/books/mat-biec.jpg", category: "Văn học", stock: 12 },
  { id: 8, name: "Cho Tôi Xin Một Vé Đi Tuổi Thơ", author: "Nguyễn Nhật Ánh", price: 95000, image: "/images/books/cho-toi-xin-mot-ve-di-tuoi-tho.jpg", category: "Văn học", stock: 4 },
  { id: 9, name: "Thói Quen Nguyên Tử (Atomic Habits)", author: "James Clear", price: 189000, oldPrice: 239000, image: "/images/books/atomic-habits.jpg", category: "Kỹ năng sống", stock: 20 },
  { id: 10, name: "The Pragmatic Programmer", author: "David Thomas, Andrew Hunt", price: 420000, image: "/images/books/pragmatic-programmer.jpg", category: "Công nghệ", stock: 2 },
  { id: 11, name: "Hoàng Tử Bé", author: "Antoine de Saint-Exupéry", price: 72000, image: "/images/books/hoang-tu-be.jpg", category: "Thiếu nhi", stock: 15 },
];
