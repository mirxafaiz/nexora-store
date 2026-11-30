"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";

// Heart icon in the header; shows a small dark badge with the number of saved products.
export default function WishlistLink({ className = "" }) {
  const { count } = useWishlist();

  return (
    <Link href="/wishlist" aria-label={`Wishlist, ${count} saved`} className={`relative ${className}`}>
      <Heart size={20} strokeWidth={1.75} />
      {count > 0 && (
        <span className="absolute right-0.5 top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-ink px-1 text-[10px] font-bold text-white">
          {count}
        </span>
      )}
    </Link>
  );
}
