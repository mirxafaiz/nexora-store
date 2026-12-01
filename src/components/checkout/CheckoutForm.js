"use client";

import { useActionState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Lock, Wallet } from "lucide-react";
import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import FormMessage from "@/components/ui/FormMessage";
import { useCart } from "@/context/CartContext";
import { placeOrder } from "@/app/actions/checkout";
import { formatPrice } from "@/lib/format";

// Delivery form + order summary. On success the cart is emptied and the
// shopper is taken to the confirmation page.
export default function CheckoutForm({ profile }) {
  const router = useRouter();
  const { items, ready, subtotal, shipping, total, count, clearCart } = useCart();
  const [state, formAction, pending] = useActionState(placeOrder, null);

  useEffect(() => {
    if (state?.orderId) {
      clearCart();
      router.replace(`/checkout/success?order=${state.orderId}`);
    }
  }, [state, clearCart, router]);

  if (!ready) return <div className="h-96 animate-pulse rounded-3xl bg-alabaster" aria-hidden="true" />;

  if (items.length === 0 && !state?.orderId) {
    return (
      <div className="rounded-3xl bg-alabaster px-6 py-16 text-center">
        <h2 className="text-xl font-bold">Your cart is empty</h2>
        <p className="mt-2 text-sm text-ship-gray">Add some products before checking out.</p>
        <Button href="/shop" withArrow className="mt-6">
          Continue Shopping
        </Button>
      </div>
    );
  }

  const v = state?.values ?? {};
  const e = state?.errors ?? {};

  return (
    <form action={formAction} noValidate className="grid gap-8 lg:grid-cols-[1fr_400px] lg:gap-12">
      {/* Only slugs + quantities go to the server; prices are looked up there. */}
      <input type="hidden" name="items" value={JSON.stringify(items.map((i) => ({ slug: i.slug, quantity: i.quantity })))} />

      <section className="space-y-8">
        <FormMessage>{state?.message}</FormMessage>

        <fieldset className="rounded-2xl border border-ink/10 p-6 md:p-8">
          <legend className="px-2 text-lg font-bold">Delivery details</legend>
          <div className="mt-2 grid gap-5 sm:grid-cols-2">
            <FormField label="Full name" name="name" autoComplete="name" defaultValue={v.name ?? profile.fullName} error={e.name} />
            <FormField
              label="Phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+92 300 1234567"
              defaultValue={v.phone ?? profile.phone}
              error={e.phone}
            />
            <FormField
              label="Address"
              name="address"
              autoComplete="street-address"
              placeholder="House, street, area"
              defaultValue={v.address}
              error={e.address}
              className="sm:col-span-2"
            />
            <FormField label="City" name="city" autoComplete="address-level2" placeholder="e.g. Karachi" defaultValue={v.city} error={e.city} />
            <FormField
              label="Postal code (optional)"
              name="postalCode"
              inputMode="numeric"
              autoComplete="postal-code"
              defaultValue={v.postal_code}
              error={e.postalCode}
            />
            <FormField
              as="textarea"
              label="Delivery notes (optional)"
              name="notes"
              maxLength={300}
              placeholder="e.g. Call before delivery"
              defaultValue={v.notes}
              className="sm:col-span-2"
            />
          </div>
        </fieldset>

        <fieldset className="rounded-2xl border border-ink/10 p-6 md:p-8">
          <legend className="px-2 text-lg font-bold">Payment</legend>
          <label className="mt-2 flex items-center gap-4 rounded-xl border-2 border-ink p-4">
            <input type="radio" name="payment" value="cod" defaultChecked className="h-4 w-4 accent-brand" />
            <Wallet size={22} strokeWidth={1.75} className="text-brand" aria-hidden="true" />
            <span>
              <span className="block font-semibold">Cash on Delivery</span>
              <span className="block text-sm text-ship-gray">Pay in cash when your order arrives. (Demo store, no real payment.)</span>
            </span>
          </label>
        </fieldset>
      </section>

      <aside aria-label="Order summary" className="h-fit rounded-3xl bg-alabaster p-6 md:p-8 lg:sticky lg:top-24">
        <h2 className="text-lg font-bold">Your Order ({count})</h2>
        <ul className="mt-6 space-y-4">
          {items.map((item) => (
            <li key={item.slug} className="flex items-center gap-3">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-white">
                <Image src={item.image.url} alt="" fill sizes="56px" className="object-cover" />
                <span className="absolute right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[10px] font-bold text-white">
                  {item.quantity}
                </span>
              </div>
              <p className="line-clamp-2 min-w-0 flex-1 text-sm font-semibold">{item.name}</p>
              <p className="whitespace-nowrap text-sm font-bold">{formatPrice(item.price * item.quantity)}</p>
            </li>
          ))}
        </ul>
        <dl className="mt-6 space-y-3 border-t border-ink/10 pt-6 text-sm">
          <div className="flex justify-between">
            <dt className="text-ship-gray">Subtotal</dt>
            <dd className="font-semibold">{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-ship-gray">Delivery</dt>
            <dd className="font-semibold">{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
          </div>
          <div className="flex justify-between border-t border-ink/10 pt-4 text-base">
            <dt className="font-bold">Total</dt>
            <dd className="text-xl font-bold">{formatPrice(total)}</dd>
          </div>
        </dl>
        <button
          type="submit"
          disabled={pending || !!state?.orderId}
          className="mt-6 h-13 w-full rounded-full bg-brand text-base font-semibold text-white transition-all hover:brightness-95 disabled:opacity-60"
        >
          {pending || state?.orderId ? "Placing your order…" : `Place Order · ${formatPrice(total)}`}
        </button>
        <p className="mt-4 flex items-center justify-center gap-2 text-xs text-ship-gray">
          <Lock size={14} aria-hidden="true" /> Prices and stock are confirmed when you place the order.
        </p>
      </aside>
    </form>
  );
}
