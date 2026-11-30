import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { categories } from "@/data/categories";
import { mainNav } from "@/data/navigation";

// Desktop navigation links. It receives the current page path as a prop,
// so it can be shown both with highlighting (DesktopNav) and without it
// (as the loading fallback in Header).
export default function NavLinkList({ pathname }) {
  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  const linkClass = (active) =>
    `relative py-2 transition-colors hover:text-ink ${
      active
        ? "text-ink after:absolute after:-bottom-1 after:left-1/2 after:h-1.5 after:w-1.5 after:-translate-x-1/2 after:rounded-full after:bg-brand"
        : "text-ship-gray"
    }`;

  const [home, ...rest] = mainNav;

  return (
    <ul className="flex items-center gap-8 text-sm font-medium">
      <li>
        <Link href={home.href} className={linkClass(isActive(home.href))}>
          {home.label}
        </Link>
      </li>

      {/* Categories dropdown: opens on hover, and on keyboard focus (Tab) */}
      <li className="group relative">
        <button
          type="button"
          aria-haspopup="true"
          className={`flex items-center gap-1 ${linkClass(isActive("/category"))}`}
        >
          Categories
          <ChevronDown
            size={16}
            strokeWidth={1.75}
            className="transition-transform group-hover:rotate-180 group-focus-within:rotate-180"
            aria-hidden="true"
          />
        </button>

        <div className="invisible absolute left-0 top-full z-50 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
          <ul className="w-72 rounded-2xl border border-ink/5 bg-white p-2 shadow-lg shadow-ink/5">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/category/${category.slug}`}
                  className="block rounded-xl px-4 py-3 transition-colors hover:bg-alabaster"
                >
                  <span className="block font-semibold text-ink">{category.name}</span>
                  <span className="block text-xs text-ship-gray">{category.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </li>

      {rest.map((item) => (
        <li key={item.href}>
          <Link href={item.href} className={linkClass(isActive(item.href))}>
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
