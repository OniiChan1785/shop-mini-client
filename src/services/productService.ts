import { api } from "./api";
import type { Product } from "../data/products";
import type { Category, ProductPage, ProductQuery } from "../types/api";

// Lab 7: đọc sách từ API của back-end (MySQL) thay cho file JSON tĩnh.
// Lọc, sắp xếp, phân trang đều do server làm; client chỉ gửi điều kiện.

export async function getProducts(query: ProductQuery = {}): Promise<ProductPage> {
  const res = await api.get<ProductPage>("/products", { params: query });
  return res.data;
}

export async function getProductById(id: number): Promise<Product> {
  const res = await api.get<Product>(`/products/${id}`);
  return res.data;
}

export async function getCategories(): Promise<Category[]> {
  const res = await api.get<Category[]>("/categories");
  return res.data;
}

// ===================== Lab 8: dành cho admin =====================
export type ProductInput = {
  name: string;
  author: string;
  price: number;
  oldPrice: number | null;
  stock: number;
  categoryId: number;
  image: string;
  description: string;
};

export async function createProduct(input: ProductInput): Promise<Product> {
  const res = await api.post<Product>("/products", input);
  return res.data;
}

export async function updateProduct(id: number, input: ProductInput): Promise<Product> {
  const res = await api.put<Product>(`/products/${id}`, input);
  return res.data;
}

export async function deleteProduct(id: number): Promise<void> {
  await api.delete(`/products/${id}`);
}
