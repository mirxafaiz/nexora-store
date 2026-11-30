import Image from "next/image";
import Link from "next/link";
import { LayoutGrid } from "lucide-react";

// Row of category "pills" (small photo + name + count) under the banner.
// Swipe sideways on phones (the current category moves to the front so it is visible);
// wraps onto lines on desktop. The current category is black.
export default function CategoryPills({ categories, activeSlug = null, totalCount }) {
  const items = [
    { name: "All Products", slug: null, href: "/shop", count: totalCount },
    ...categories.map((c) => ({ ...c, href: `/category/${c.slug}` })),
  ];

  return (
    <nav aria-label="Categories" className="mt-6 md:mt-8">
      <ul className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
        {items.map((item) => {
          const active = item.slug === activeSlug;
          return (
            <li key={item.href} className={`shrink-0 ${active ? "max-md:order-first" : ""}`}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex h-12 items-center gap-3 rounded-full border py-1.5 pl-1.5 pr-5 text-sm font-semibold transition-colors ${
                  active
                    ? "border-ink bg-ink text-white"
                    : "border-ink/10 bg-white text-ink hover:border-ink/40"
                }`}
              >
                <span
                  className={`relative grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-full ${
                    active ? "bg-mine-shaft" : "bg-alabaster"
                  }`}
                >
                  {item.image ? (
                    <Image src={item.image.url} alt="" fill sizes="36px" className="object-cover" />
                  ) : (
                    <LayoutGrid size={16} strokeWidth={1.75} aria-hidden="true" />
                  )}
                </span>
                {item.name}
                <span className={`text-xs font-medium ${active ? "text-white/60" : "text-ship-gray"}`}>
                  {item.count}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
