"use client";

import { Lock, Truck } from "lucide-react";
import Button from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/shipping";

// Totals box on the right of the Cart page, with a free-delivery progress bar.
export default function OrderSummary() {
  const { subtotal, savings, shipping, total, count } = useCart();
  const remaining = Math.max(FREE_SHIPPING_THRESHOLD - subtotal, 0);
  const progress = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);

  return (
    <aside aria-label="Order summary" className="h-fit rounded-3xl bg-alabaster p-6 md:p-8 lg:sticky lg:top-24">
      <h2 className="text-lg font-bold">Order Summary</h2>

      <div className="mt-6 rounded-2xl bg-white p-4">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <Truck size={18} strokeWidth={1.75} className="text-brand" aria-hidden="true" />
          {remaining > 0 ? (
            <>Add {formatPrice(remaining)} more for free delivery</>
          ) : (
            <>You get free delivery!</>
          )}
        </p>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-alabaster" aria-hidden="true">
          <div className="h-full rounded-full bg-brand transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <dl className="mt-6 space-y-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-ship-gray">Subtotal ({count} {count === 1 ? "item" : "items"})</dt>
          <dd className="font-semibold">{formatPrice(subtotal)}</dd>
        </div>
        {savings > 0 && (
          <div className="flex justify-between">
            <dt className="text-ship-gray">You save</dt>
            <dd className="font-semibold text-brand">−{formatPrice(savings)}</dd>
          </div>
        )}
        <div className="flex justify-between">
          <dt className="text-ship-gray">Delivery</dt>
          <dd className="font-semibold">{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
        </div>
        <div className="flex justify-between border-t border-ink/10 pt-4 text-base">
          <dt className="font-bold">Total</dt>
          <dd className="text-xl font-bold">{formatPrice(total)}</dd>
        </div>
      </dl>

      <Button href="/checkout" size="lg" withArrow className="mt-6 w-full">
        Proceed to Checkout
      </Button>
      <p className="mt-4 flex items-center justify-center gap-2 text-xs text-ship-gray">
        <Lock size={14} aria-hidden="true" /> Cash on Delivery · Demo store, no real payment
      </p>
    </aside>
  );
}
