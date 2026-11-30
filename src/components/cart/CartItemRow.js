"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash } from "lucide-react";
import QuantitySelector from "@/components/ui/QuantitySelector";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";

// One product line on the Cart page: photo, name, price, quantity, remove.
export default function CartItemRow({ item }) {
  const { updateQuantity, removeItem } = useCart();
  const lineTotal = item.price * item.quantity;

  return (
    <li className="flex gap-4 py-6 sm:gap-6">
      <Link href={`/product/${item.slug}`} className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-alabaster sm:h-28 sm:w-28">
        <Image src={item.image.url} alt={item.image.alt} fill sizes="112px" className="object-cover" />
      </Link>

      {/* Name and price on top, controls underneath; side by side only on wide screens */}
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 xl:flex-row xl:items-center">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-widest text-ship-gray">{item.brand}</p>
          <Link href={`/product/${item.slug}`} className="mt-1 line-clamp-2 font-semibold leading-snug hover:text-brand">
            {item.name}
          </Link>
          <p className="mt-1 text-sm text-ship-gray">
            {formatPrice(item.price)}
            {item.originalPrice > item.price && (
              <span className="ml-2 line-through">{formatPrice(item.originalPrice)}</span>
            )}
          </p>
          {item.quantity >= item.stockQuantity && (
            <p className="mt-1 text-xs font-semibold text-brand">Maximum available: {item.stockQuantity}</p>
          )}
        </div>

        <div className="flex items-center justify-between gap-4 xl:justify-end xl:gap-6">
          <QuantitySelector
            size="sm"
            value={item.quantity}
            max={item.stockQuantity}
            onChange={(q) => updateQuantity(item.slug, q)}
            label={`Quantity of ${item.name}`}
          />
          <p className="ml-auto whitespace-nowrap text-right font-bold xl:ml-0 xl:w-24">{formatPrice(lineTotal)}</p>
          <button
            type="button"
            onClick={() => removeItem(item.slug)}
            aria-label={`Remove ${item.name} from cart`}
            className="grid h-9 w-9 place-items-center rounded-full text-ship-gray transition-colors hover:bg-alabaster hover:text-brand"
          >
            <Trash size={18} strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </li>
  );
}
