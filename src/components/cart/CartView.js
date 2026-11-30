"use client";

import { ShoppingBag } from "lucide-react";
import Button from "@/components/ui/Button";
import CartItemRow from "./CartItemRow";
import OrderSummary from "./OrderSummary";
import { useCart } from "@/context/CartContext";

// Everything on the Cart page that depends on the cart saved in the browser.
export default function CartView() {
  const { items, ready, clearCart } = useCart();

  // The saved cart is read right after the page loads; show a placeholder until then.
  if (!ready) {
    return (
      <div className="grid gap-8 lg:grid-cols-[1fr_380px]" aria-hidden="true">
        <div className="space-y-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-28 animate-pulse rounded-2xl bg-alabaster" />
          ))}
        </div>
        <div className="h-80 animate-pulse rounded-3xl bg-alabaster" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-3xl bg-alabaster px-6 py-20 text-center">
        <span className="grid h-20 w-20 place-items-center rounded-full bg-white text-brand shadow-sm">
          <ShoppingBag size={32} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h2 className="mt-6 text-2xl font-bold">Your cart is empty</h2>
        <p className="mt-2 max-w-sm text-ship-gray">Looks like you haven&apos;t added anything yet. Explore our latest gadgets.</p>
        <Button href="/shop" withArrow className="mt-8">
          Continue Shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px] lg:gap-12">
      <section aria-label="Cart items">
        <div className="flex items-center justify-between border-b border-ink/10 pb-4">
          <p className="text-sm font-semibold">
            {items.length} {items.length === 1 ? "product" : "products"}
          </p>
          <button
            type="button"
            onClick={clearCart}
            className="text-sm font-semibold text-ship-gray underline underline-offset-4 hover:text-brand"
          >
            Clear cart
          </button>
        </div>
        <ul className="divide-y divide-ink/10">
          {items.map((item) => (
            <CartItemRow key={item.slug} item={item} />
          ))}
        </ul>
        <Button href="/shop" variant="outline" className="mt-4">
          ← Continue Shopping
        </Button>
      </section>

      <OrderSummary />
    </div>
  );
}
