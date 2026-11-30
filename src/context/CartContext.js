"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { useLocalStorageState } from "./useLocalStorageState";
import { getShippingFee } from "@/lib/shipping";

const CartContext = createContext(null);

// Keeps quantity between 1 and the stock available.
const clamp = (qty, stock) => Math.max(1, Math.min(qty, Math.max(stock, 1)));

// Holds the cart for the whole site. Any component inside <CartProvider> can call useCart().
// Items look like: { slug, name, brand, image, price, originalPrice, stockQuantity, quantity }
export function CartProvider({ children }) {
  const [items, setItems, ready] = useLocalStorageState("nexora-cart", []);
  // The last product added: used by the "Added to cart" pop-up.
  const [lastAdded, setLastAdded] = useState(null);

  const addItem = useCallback(
    (item, quantity = 1) => {
      setItems((current) => {
        const existing = current.find((i) => i.slug === item.slug);
        if (existing) {
          return current.map((i) =>
            i.slug === item.slug ? { ...i, ...item, quantity: clamp(i.quantity + quantity, item.stockQuantity) } : i
          );
        }
        return [...current, { ...item, quantity: clamp(quantity, item.stockQuantity) }];
      });
      setLastAdded({ ...item, quantity, at: Date.now() });
    },
    [setItems]
  );

  const updateQuantity = useCallback(
    (slug, quantity) => {
      setItems((current) =>
        current.map((i) => (i.slug === slug ? { ...i, quantity: clamp(quantity, i.stockQuantity) } : i))
      );
    },
    [setItems]
  );

  const removeItem = useCallback(
    (slug) => setItems((current) => current.filter((i) => i.slug !== slug)),
    [setItems]
  );

  const clearCart = useCallback(() => setItems([]), [setItems]);

  const value = useMemo(() => {
    const count = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const savings = items.reduce((sum, i) => sum + (i.originalPrice - i.price) * i.quantity, 0);
    const shipping = getShippingFee(subtotal);
    return {
      items,
      ready,
      count,
      subtotal,
      savings,
      shipping,
      total: subtotal + shipping,
      lastAdded,
      dismissLastAdded: () => setLastAdded(null),
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      getQuantity: (slug) => items.find((i) => i.slug === slug)?.quantity ?? 0,
    };
  }, [items, ready, lastAdded, addItem, updateQuantity, removeItem, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside <CartProvider>");
  return context;
}
