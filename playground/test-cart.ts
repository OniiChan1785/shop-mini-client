// Chạy: node playground/test-cart.ts
import { products } from "../src/data/products.ts";
import { addToCart, updateQuantity, removeFromCart, countItems, calcTotal } from "../src/utils/cart.ts";
import type { CartItem } from "../src/utils/cart.ts";
import { formatPrice } from "../src/utils/format.ts";
import {
  filterProducts,
  getCategories,
  searchByPriceRange,
  groupByCategory,
} from "../src/utils/product.ts";

let cart: CartItem[] = [];
cart = addToCart(cart, products[0]);      // Đắc Nhân Tâm x1
cart = addToCart(cart, products[0], 2);   // Đắc Nhân Tâm x3
cart = addToCart(cart, products[3]);      // Clean Code x1
console.log("Số sản phẩm:", countItems(cart));   // 4
console.log("Tổng tiền:", formatPrice(calcTotal(cart))); // 86.000 x 3 + 395.000 = 653.000 VND

cart = updateQuantity(cart, products[0].id, 1);
cart = removeFromCart(cart, products[3].id);
console.log(cart.map((i) => `${i.product.name} x${i.quantity}`));

console.log("Danh mục:", getCategories(products));
console.log(
  "Văn học, giá tăng dần:",
  filterProducts(products, { category: "Văn học", sort: "asc" }).map((p) => p.name)
);
console.log(
  "Tìm 'nhà', tối đa 300k:",
  filterProducts(products, { keyword: "nhà", maxPrice: 300000 }).map((p) => p.name)
);

// ---------- Bài tập về nhà ----------
console.log(
  "Giá từ 80k đến 250k:",
  searchByPriceRange(products, 80000, 250000).map((p) => p.name)
);
console.log("Số sách theo danh mục:", groupByCategory(products));
