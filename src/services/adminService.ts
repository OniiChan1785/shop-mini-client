import { api } from "./api";
import type { Role } from "../types/auth";

// ===================== Siêu Admin: quản lý tài khoản =====================
export type AdminUser = {
  id: number;
  fullName: string;
  email: string;
  role: Role;
  isActive: boolean;
  createdAt: string;
  orderCount: number;
};

export async function getUsers(): Promise<AdminUser[]> {
  const res = await api.get<AdminUser[]>("/admin/users");
  return res.data;
}

export type StaffInput = { fullName: string; email: string; password: string };

export async function createStaff(input: StaffInput): Promise<AdminUser> {
  const res = await api.post<AdminUser>("/admin/users", input);
  return res.data;
}

export async function updateUser(
  id: number,
  change: { role?: "customer" | "admin"; isActive?: boolean }
): Promise<AdminUser> {
  const res = await api.patch<AdminUser>(`/admin/users/${id}`, change);
  return res.data;
}

// ===================== Siêu Admin: sao lưu =====================
export type BackupConfig = {
  autoEnabled: boolean;
  intervalHours: number;
  keep: number;
  lastAutoAt: string | null;
};

export type BackupFile = { name: string; size: number; createdAt: string; auto: boolean };

export async function getBackups(): Promise<{ config: BackupConfig; files: BackupFile[] }> {
  const res = await api.get("/admin/backups");
  return res.data;
}

export async function createBackup(): Promise<string> {
  const res = await api.post<{ name: string }>("/admin/backups");
  return res.data.name;
}

export async function saveBackupConfig(
  config: Omit<BackupConfig, "lastAutoAt">
): Promise<BackupConfig> {
  const res = await api.put<BackupConfig>("/admin/backups/config", config);
  return res.data;
}

export async function deleteBackup(name: string): Promise<void> {
  await api.delete(`/admin/backups/${name}`);
}

// Tải tệp về: phải gọi qua axios để có token, rồi tạo link tải tạm thời
export async function downloadBackup(name: string): Promise<void> {
  const res = await api.get(`/admin/backups/${name}`, { responseType: "blob" });
  const url = URL.createObjectURL(res.data);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}
