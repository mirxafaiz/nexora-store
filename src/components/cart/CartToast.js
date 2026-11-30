"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { CircleCheck, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

// Small "Added to cart" pop-up in the bottom-right corner. Hides itself after 4 seconds.
export default function CartToast() {
  const { lastAdded, dismissLastAdded, count } = useCart();

  useEffect(() => {
    if (!lastAdded) return;
    const timer = setTimeout(dismissLastAdded, 4000);
    return () => clearTimeout(timer);
  }, [lastAdded, dismissLastAdded]);

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-4 z-[60] flex justify-end sm:inset-x-auto sm:right-6 sm:bottom-6">
      {lastAdded && (
        <div
          key={lastAdded.at}
          className="pointer-events-auto flex w-full max-w-sm items-center gap-4 rounded-2xl bg-ink p-3 pr-4 text-white shadow-2xl"
        >
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-mine-shaft">
            <Image src={lastAdded.image.url} alt="" fill sizes="56px" className="object-cover" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-brand">
              <CircleCheck size={14} strokeWidth={2} aria-hidden="true" /> Added to cart
            </p>
            <p className="truncate text-sm font-semibold">{lastAdded.name}</p>
            <Link href="/cart" onClick={dismissLastAdded} className="text-xs font-semibold text-white/70 underline underline-offset-4 hover:text-white">
              View cart ({count})
            </Link>
          </div>
          <button type="button" onClick={dismissLastAdded} aria-label="Close" className="grid h-8 w-8 place-items-center rounded-full hover:bg-white/10">
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
