import { createContext, useCallback, useState } from "react";
import type { ReactNode } from "react";

export type ToastType = "success" | "info";

type ToastItem = {
  id: number;
  text: string;
  type: ToastType;
};

export type ToastContextValue = {
  show: (text: string, type?: ToastType) => void;
};

export const ToastContext = createContext<ToastContextValue | null>(null);

// Thông báo nhỏ ở góc màn hình, tự tắt sau 2,5 giây
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const show = useCallback((text: string, type: ToastType = "success") => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2500);
  }, []);

  return (
    <ToastContext value={{ show }}>
      {children}
      <div className="toast-stack" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`toast toast-${t.type}`}>
            <span className="toast-icon">{t.type === "success" ? "✓" : "i"}</span>
            {t.text}
          </div>
        ))}
      </div>
    </ToastContext>
  );
}
