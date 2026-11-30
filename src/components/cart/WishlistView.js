"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, X } from "lucide-react";
import Button from "@/components/ui/Button";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";

// Grid of saved products with "Move to cart" and remove buttons.
export default function WishlistView() {
  const { items, ready, remove } = useWishlist();
  const { addItem } = useCart();

  if (!ready) {
    return (
      <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="aspect-[3/4] animate-pulse rounded-2xl bg-alabaster" />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-3xl bg-alabaster px-6 py-20 text-center">
        <span className="grid h-20 w-20 place-items-center rounded-full bg-white text-brand shadow-sm">
          <Heart size={32} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h2 className="mt-6 text-2xl font-bold">No saved products yet</h2>
        <p className="mt-2 max-w-sm text-ship-gray">Tap the ♡ on any product to save it here for later.</p>
        <Button href="/shop" withArrow className="mt-8">
          Discover Products
        </Button>
      </div>
    );
  }

  const moveToCart = (item) => {
    addItem(item, 1);
    remove(item.slug);
  };

  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
      {items.map((item) => {
        const inStock = item.stockQuantity > 0;
        return (
          <li key={item.slug}>
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-alabaster">
              <Link href={`/product/${item.slug}`} aria-label={item.name}>
                <Image src={item.image.url} alt={item.image.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
              </Link>
              <button
                type="button"
                onClick={() => remove(item.slug)}
                aria-label={`Remove ${item.name} from wishlist`}
                className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow-sm hover:bg-white hover:text-brand"
              >
                <X size={17} strokeWidth={2} />
              </button>
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-ship-gray">{item.brand}</p>
            <Link href={`/product/${item.slug}`} className="mt-1 line-clamp-2 min-h-[2.5em] font-semibold leading-tight hover:text-brand">
              {item.name}
            </Link>
            <p className="mt-1 font-bold">{formatPrice(item.price)}</p>
            <button
              type="button"
              disabled={!inStock}
              onClick={() => moveToCart(item)}
              className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-white transition-colors hover:bg-brand disabled:bg-ship-gray"
            >
              <ShoppingBag size={16} strokeWidth={2} aria-hidden="true" />
              {inStock ? "Move to Cart" : "Out of Stock"}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
