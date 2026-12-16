import { api } from "./api";
import type { AuthResponse, User } from "../types/auth";

export async function login(email: string, password: string): Promise<AuthResponse> {
  const res = await api.post<AuthResponse>("/auth/login", { email, password });
  return res.data;
}

export async function register(fullName: string, email: string, password: string): Promise<AuthResponse> {
  const res = await api.post<AuthResponse>("/auth/register", { fullName, email, password });
  return res.data;
}

export async function getMe(): Promise<User> {
  const res = await api.get<User>("/auth/me");
  return res.data;
}

// Bài tập về nhà: đổi mật khẩu
export async function changePassword(currentPassword: string, newPassword: string): Promise<string> {
  const res = await api.put<{ message: string }>("/auth/password", { currentPassword, newPassword });
  return res.data.message;
}
