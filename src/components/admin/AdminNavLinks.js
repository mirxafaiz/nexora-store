import Link from "next/link";
import { Inbox, LayoutDashboard, Package, ReceiptText, Store } from "lucide-react";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/orders", label: "Orders", icon: ReceiptText },
  { href: "/admin/messages", label: "Messages", icon: Inbox },
];

// The admin menu links (a row of pills on phones, a column on big screens).
// `pathname` highlights the current page; while it is unknown (null) nothing is highlighted.
export default function AdminNavLinks({ pathname }) {
  // "/admin" is active only on itself; the others also on their sub-pages (e.g. /admin/products/new).
  const isActive = (href) => (pathname ? (href === "/admin" ? pathname === href : pathname.startsWith(href)) : false);
  const item = (active) =>
    `flex shrink-0 items-center gap-3 whitespace-nowrap rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
      active ? "bg-brand text-white" : "text-white/70 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <nav aria-label="Admin" className="flex gap-2 overflow-x-auto [scrollbar-width:none] lg:flex-col lg:overflow-visible">
      {links.map(({ href, label, icon: Icon }) => (
        <Link key={href} href={href} aria-current={isActive(href) ? "page" : undefined} className={item(isActive(href))}>
          <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
          {label}
        </Link>
      ))}
      <Link href="/" className={`${item(false)} lg:mt-4 lg:border-t lg:border-white/10 lg:pt-4`}>
        <Store size={18} strokeWidth={1.75} aria-hidden="true" />
        Back to Store
      </Link>
    </nav>
  );
}
