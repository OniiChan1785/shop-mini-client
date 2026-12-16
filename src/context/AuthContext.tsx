import { createContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { User } from "../types/auth";
import * as authService from "../services/authService";
import { TOKEN_KEY } from "../services/api";

export type AuthContextValue = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (fullName: string, email: string, password: string) => Promise<User>;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  // Đang kiểm tra token cũ: ProtectedRoute chờ, không đẩy sang trang đăng nhập vội
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem(TOKEN_KEY)));

  // Mở trang mà còn token thì hỏi server "tôi là ai"; token hết hạn thì xóa đi
  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) return;
    authService
      .getMe()
      .then(setUser)
      .catch(() => localStorage.removeItem(TOKEN_KEY))
      .finally(() => setLoading(false));
  }, []);

  const saveSession = (token: string, u: User) => {
    localStorage.setItem(TOKEN_KEY, token);
    setUser(u);
    return u;
  };

  const value: AuthContextValue = {
    user,
    loading,
    login: async (email, password) => {
      const { token, user: u } = await authService.login(email, password);
      return saveSession(token, u);
    },
    register: async (fullName, email, password) => {
      const { token, user: u } = await authService.register(fullName, email, password);
      return saveSession(token, u);
    },
    logout: () => {
      localStorage.removeItem(TOKEN_KEY);
      setUser(null);
    },
  };

  return <AuthContext value={value}>{children}</AuthContext>;
}
