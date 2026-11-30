import Link from "next/link";
import { Heart, Search, ShoppingBag, User } from "lucide-react";

const iconButton =
  "grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-alabaster";

// Icons on the right side of the header.
// cartCount will come from the cart in Step 6; for now it is 0 (badge hidden).
export default function HeaderActions({ cartCount = 0 }) {
  return (
    <div className="flex items-center justify-end gap-1">
      <Link href="/search" aria-label="Search products" className={iconButton}>
        <Search size={20} strokeWidth={1.75} />
      </Link>
      <Link href="/wishlist" aria-label="Wishlist" className={`${iconButton} hidden lg:grid`}>
        <Heart size={20} strokeWidth={1.75} />
      </Link>
      <Link href="/account" aria-label="My account" className={`${iconButton} hidden lg:grid`}>
        <User size={20} strokeWidth={1.75} />
      </Link>
      <Link
        href="/cart"
        aria-label={`Cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
        className={`${iconButton} relative`}
      >
        <ShoppingBag size={20} strokeWidth={1.75} />
        {cartCount > 0 && (
          <span className="absolute right-0.5 top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-brand px-1 text-[10px] font-bold text-white">
            {cartCount}
          </span>
        )}
      </Link>
    </div>
  );
}
