"use client";

import { createContext, useCallback, useContext, useMemo } from "react";
import { useLocalStorageState } from "./useLocalStorageState";

const WishlistContext = createContext(null);

// Saved ("hearted") products, stored in the browser for now.
// In Step 8, logged-in users' wishlists also go to the database.
export function WishlistProvider({ children }) {
  const [items, setItems, ready] = useLocalStorageState("nexora-wishlist", []);

  const toggle = useCallback(
    (item) =>
      setItems((current) =>
        current.some((i) => i.slug === item.slug)
          ? current.filter((i) => i.slug !== item.slug)
          : [{ ...item, savedAt: Date.now() }, ...current]
      ),
    [setItems]
  );

  const remove = useCallback((slug) => setItems((current) => current.filter((i) => i.slug !== slug)), [setItems]);

  const value = useMemo(
    () => ({
      items,
      ready,
      count: items.length,
      has: (slug) => items.some((i) => i.slug === slug),
      toggle,
      remove,
    }),
    [items, ready, toggle, remove]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used inside <WishlistProvider>");
  return context;
}
