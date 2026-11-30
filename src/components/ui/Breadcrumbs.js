import Link from "next/link";
import { ChevronRight } from "lucide-react";

// "Home / Audio Devices / Product name" trail. The last item is the current page.
// variant="light" is for dark backgrounds (e.g. the category hero banner).
export default function Breadcrumbs({ items, variant = "dark" }) {
  const colours =
    variant === "light"
      ? { base: "text-white/60", hover: "hover:text-white", current: "text-white" }
      : { base: "text-ship-gray", hover: "hover:text-ink", current: "text-ink" };

  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-1.5 text-xs font-medium ${colours.base}`}>
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              {last || !item.href ? (
                <span aria-current={last ? "page" : undefined} className={`line-clamp-1 ${colours.current}`}>
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className={`transition-colors ${colours.hover}`}>
                  {item.label}
                </Link>
              )}
              {!last && <ChevronRight size={14} aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
