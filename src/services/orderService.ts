import { api } from "./api";
import type { Order, OrderInput } from "../types/api";

// Gửi đơn lên server: server tự tính tiền theo giá trong CSDL và trừ tồn kho
export async function createOrder(input: OrderInput): Promise<Order> {
  const res = await api.post<Order>("/orders", input);
  return res.data;
}

export async function getOrderById(id: number): Promise<Order> {
  const res = await api.get<Order>(`/orders/${id}`);
  return res.data;
}

// ===================== Lab 8 =====================
export type OrderSummary = { id: number; total: number; status: string; createdAt: string };

// Đơn của người đang đăng nhập
export async function getMyOrders(): Promise<OrderSummary[]> {
  const res = await api.get<OrderSummary[]>("/orders/my");
  return res.data;
}

// Bài tập về nhà – quản trị đơn hàng (chỉ admin)
export type AdminOrder = OrderSummary & {
  userEmail: string | null;
  customerName: string;
  phone: string;
  address: string;
};

export async function getAllOrders(status?: string): Promise<AdminOrder[]> {
  const res = await api.get<AdminOrder[]>("/orders", { params: { status: status || undefined } });
  return res.data;
}

export async function updateOrderStatus(id: number, status: string): Promise<Order> {
  const res = await api.patch<Order>(`/orders/${id}/status`, { status });
  return res.data;
}
