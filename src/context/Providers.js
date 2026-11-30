"use client";

import { CartProvider } from "./CartContext";
import { WishlistProvider } from "./WishlistContext";

// Wraps the whole site (in layout.js) so every page can use the cart and wishlist.
export default function Providers({ children }) {
  return (
    <CartProvider>
      <WishlistProvider>{children}</WishlistProvider>
    </CartProvider>
  );
}
