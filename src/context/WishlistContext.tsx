import { createContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Product } from "../data/products";

// Sách yêu thích: lưu trong localStorage giống giỏ hàng, F5 không mất
export type WishlistContextValue = {
  items: Product[];
  count: number;
  has: (productId: number) => boolean;
  toggle: (product: Product) => boolean; // trả về true nếu vừa thêm, false nếu vừa bỏ
  remove: (productId: number) => void;
};

export const WishlistContext = createContext<WishlistContextValue | null>(null);

const STORAGE_KEY = "shopmini-wishlist";

function loadWishlist(): Product[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Product[]>(loadWishlist);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const has = (productId: number) => items.some((p) => p.id === productId);

  const value: WishlistContextValue = {
    items,
    count: items.length,
    has,
    toggle: (product) => {
      const added = !has(product.id);
      setItems((prev) =>
        added ? [...prev, product] : prev.filter((p) => p.id !== product.id)
      );
      return added;
    },
    remove: (productId) => setItems((prev) => prev.filter((p) => p.id !== productId)),
  };

  return <WishlistContext value={value}>{children}</WishlistContext>;
}
