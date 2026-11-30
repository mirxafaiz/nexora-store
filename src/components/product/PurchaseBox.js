"use client";

import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import QuantitySelector from "@/components/ui/QuantitySelector";
import WishlistButton from "./WishlistButton";
import { useCart } from "@/context/CartContext";
import { toCartItem } from "@/lib/cartItem";

// Quantity + Add to Cart + Wishlist on the product page.
// You can never add more than the stock: what's already in the cart counts too.
export default function PurchaseBox({ product }) {
  const { addItem, getQuantity, ready } = useCart();
  const [quantity, setQuantity] = useState(1);

  const inCart = getQuantity(product.slug);
  const canStillAdd = Math.max(product.stockQuantity - inCart, 0);
  const soldOut = product.stockQuantity <= 0;

  const add = () => {
    addItem(toCartItem(product), Math.min(quantity, canStillAdd));
    setQuantity(1);
  };

  return (
    <div className="mt-8 border-t border-ink/10 pt-8">
      {/* One row: quantity | Add to Cart (fills the space) | heart */}
      <div className={`grid items-center gap-3 ${soldOut ? "grid-cols-[1fr_auto]" : "grid-cols-[auto_1fr_auto]"}`}>
        {!soldOut && (
          <QuantitySelector value={Math.min(quantity, Math.max(canStillAdd, 1))} onChange={setQuantity} max={Math.max(canStillAdd, 1)} />
        )}

        <button
          type="button"
          onClick={add}
          disabled={soldOut || canStillAdd === 0 || !ready}
          className="flex h-13 min-w-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand px-4 text-sm font-semibold text-white sm:px-5 sm:text-base transition-all hover:brightness-95 disabled:cursor-not-allowed disabled:bg-ship-gray"
        >
          <ShoppingBag size={18} strokeWidth={2} aria-hidden="true" className="hidden sm:block" />
          {soldOut ? "Out of Stock" : canStillAdd === 0 ? "All in your cart" : "Add to Cart"}
        </button>

        <WishlistButton product={product} variant="full" />
      </div>

      {inCart > 0 && (
        <p className="mt-3 text-sm text-ship-gray">
          {inCart} in your cart ·{" "}
          <Link href="/cart" className="font-semibold text-ink underline underline-offset-4 hover:text-brand">
            View cart
          </Link>
        </p>
      )}
    </div>
  );
}
