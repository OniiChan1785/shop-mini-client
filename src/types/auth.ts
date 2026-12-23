// customer = khách hàng, admin = admin con (nhân viên), superadmin = Siêu Admin
export type Role = "customer" | "admin" | "superadmin";

export type User = {
  id: number;
  fullName: string;
  email: string;
  role: Role;
  isActive?: boolean;
};

export type AuthResponse = {
  user: User;
  token: string;
};
