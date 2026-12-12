"use client";

import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { toCartItem } from "@/lib/cartItem";
import WishlistButton from "./WishlistButton";

// Buttons that sit on top of a product card's photo:
// heart (top-right) and "Add to cart" (bottom, appears on hover on desktop; always shown on phones).
// "relative z-10" keeps them above the card's full-size link.
export default function ProductCardActions({ product }) {
  const { addItem, getQuantity } = useCart();
  const inStock = product.stockQuantity > 0;
  const atLimit = getQuantity(product.slug) >= product.stockQuantity;

  return (
    <>
      <WishlistButton product={product} className="absolute right-3 top-3 z-10" />

      {inStock && (
        <button
          type="button"
          onClick={() => addItem(toCartItem(product), 1)}
          disabled={atLimit}
          aria-label={atLimit ? `All available ${product.name} are in your cart` : `Add ${product.name} to cart`}
          className="absolute bottom-3 right-3 z-10 flex h-10 items-center gap-2 rounded-full bg-ink px-3 text-sm font-semibold text-white shadow-lg shadow-ink/25 transition-all duration-200 hover:bg-brand hover:shadow-brand/40 disabled:bg-ship-gray lg:left-3 lg:right-3 lg:justify-center lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100"
        >
          <ShoppingBag size={16} strokeWidth={2} aria-hidden="true" />
          <span className="hidden lg:inline">{atLimit ? "In your cart" : "Add to Cart"}</span>
        </button>
      )}
    </>
  );
}
