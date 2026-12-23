import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist phải được dùng bên trong <WishlistProvider>");
  return ctx;
}
