import Link from "next/link";
import { Search, User } from "lucide-react";
import CartButton from "./CartButton";
import WishlistLink from "./WishlistLink";

const iconButton =
  "grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-alabaster";

// Icons on the right side of the header. Cart and wishlist show live counts.
export default function HeaderActions() {
  return (
    <div className="flex items-center justify-end gap-1">
      <Link href="/search" aria-label="Search products" className={iconButton}>
        <Search size={20} strokeWidth={1.75} />
      </Link>
      <WishlistLink className={`${iconButton} hidden lg:grid`} />
      <Link href="/account" aria-label="My account" className={`${iconButton} hidden lg:grid`}>
        <User size={20} strokeWidth={1.75} />
      </Link>
      <CartButton className={iconButton} />
    </div>
  );
}
