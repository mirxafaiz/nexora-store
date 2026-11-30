"use client";

import { Heart } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { toCartItem } from "@/lib/cartItem";

// Heart button. Filled orange when the product is saved.
// variant "icon": small round button (product cards); "full": big pill with text (product page).
export default function WishlistButton({ product, variant = "icon", className = "" }) {
  const { has, toggle } = useWishlist();
  const saved = has(product.slug);
  const label = saved ? "Remove from wishlist" : "Add to wishlist";

  if (variant === "full") {
    return (
      <button
        type="button"
        onClick={() => toggle(toCartItem(product))}
        aria-pressed={saved}
        aria-label={label}
        className={`grid h-13 w-13 shrink-0 place-items-center rounded-full border transition-colors ${
          saved ? "border-brand bg-brand/10 text-brand" : "border-ink/15 text-ink hover:border-ink"
        } ${className}`}
      >
        <Heart size={20} strokeWidth={1.75} className={saved ? "fill-brand" : ""} />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => toggle(toCartItem(product))}
      aria-pressed={saved}
      aria-label={label}
      className={`grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow-sm backdrop-blur transition-colors hover:bg-white ${
        saved ? "text-brand" : "text-ink"
      } ${className}`}
    >
      <Heart size={17} strokeWidth={1.75} className={saved ? "fill-brand" : ""} />
    </button>
  );
}
