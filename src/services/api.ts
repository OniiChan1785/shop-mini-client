import axios from "axios";

// Một instance axios dùng chung cho cả ứng dụng: địa chỉ API đọc từ file .env
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
});

// Lấy câu thông báo lỗi dễ hiểu từ lỗi axios
export function getErrorMessage(err: unknown): string {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data;
    // Lỗi kiểm tra dữ liệu từ back-end: { message, errors: [{ field, message }] }
    if (data?.errors?.length) return data.errors.map((e: { message: string }) => e.message).join("; ");
    if (data?.message) return data.message;
    if (err.code === "ERR_NETWORK") return "Không kết nối được máy chủ. Back-end đã chạy chưa?";
    return err.message;
  }
  return "Đã có lỗi xảy ra";
}

// ===================== Lab 8 =====================
export const TOKEN_KEY = "shopmini-token";

// Tự gắn token vào MỌI request nếu đã đăng nhập: các service cũ không phải sửa gì
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Bài tập về nhà: token hết hạn (server trả 401) thì tự đăng xuất và về trang đăng nhập.
// Bỏ qua các request đăng nhập / kiểm tra phiên: 401 ở đó đã được trang tự xử lý.
const SKIP_AUTO_LOGOUT = ["/auth/login", "/auth/register", "/auth/me"];

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const url: string = err.config?.url ?? "";
    const hadToken = Boolean(err.config?.headers?.Authorization);
    if (err.response?.status === 401 && hadToken && !SKIP_AUTO_LOGOUT.includes(url)) {
      localStorage.removeItem(TOKEN_KEY);
      const from = window.location.pathname;
      window.location.assign(`/login?expired=1&from=${encodeURIComponent(from)}`);
    }
    return Promise.reject(err);
  }
);
