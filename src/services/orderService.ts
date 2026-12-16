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
