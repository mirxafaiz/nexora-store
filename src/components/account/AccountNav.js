"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, LogOut, Package, User } from "lucide-react";
import { logout } from "@/app/actions/auth";

const links = [
  { href: "/account", label: "Profile", icon: User },
  { href: "/account/orders", label: "My Orders", icon: Package },
  { href: "/wishlist", label: "Wishlist", icon: Heart },
];

// Side menu of the account area (a row of pills on phones).
export default function AccountNav() {
  const pathname = usePathname();
  const item = (active) =>
    `flex shrink-0 items-center gap-3 whitespace-nowrap rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
      active ? "bg-ink text-white" : "text-ship-gray hover:bg-alabaster hover:text-ink"
    }`;

  return (
    <nav aria-label="Account" className="flex gap-2 overflow-x-auto [scrollbar-width:none] lg:flex-col lg:overflow-visible">
      {links.map(({ href, label, icon: Icon }) => (
        <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} className={item(pathname === href)}>
          <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
          {label}
        </Link>
      ))}
      <form action={logout} className="lg:mt-4 lg:border-t lg:border-ink/10 lg:pt-4">
        <button type="submit" className={`${item(false)} w-full`}>
          <LogOut size={18} strokeWidth={1.75} aria-hidden="true" />
          Log Out
        </button>
      </form>
    </nav>
  );
}
