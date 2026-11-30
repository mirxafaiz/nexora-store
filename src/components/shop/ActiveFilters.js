import Link from "next/link";
import { X } from "lucide-react";
import { buildHref, CLEARED_FILTERS, countActiveFilters, PRICE_RANGES } from "@/lib/filters";

// Chips showing the filters that are on; clicking a chip removes that filter.
export default function ActiveFilters({ basePath, filters, brandOptions }) {
  if (countActiveFilters(filters) === 0) return null;

  const chips = [
    ...filters.brands.map((slug) => ({
      label: brandOptions.find((b) => b.slug === slug)?.name ?? slug,
      href: buildHref(basePath, { ...filters, brands: filters.brands.filter((b) => b !== slug) }),
    })),
    filters.price && {
      label: PRICE_RANGES.find((r) => r.value === filters.price)?.label,
      href: buildHref(basePath, { ...filters, price: "" }),
    },
    filters.sale && { label: "On sale", href: buildHref(basePath, { ...filters, sale: false }) },
    filters.stock && { label: "In stock", href: buildHref(basePath, { ...filters, stock: false }) },
  ].filter(Boolean);

  return (
    <div className="mb-6 flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <Link
          key={chip.label}
          href={chip.href}
          scroll={false}
          className="flex h-8 items-center gap-1.5 rounded-full bg-alabaster px-3 text-xs font-semibold hover:bg-ink hover:text-white"
        >
          {chip.label}
          <X size={14} aria-label="Remove filter" />
        </Link>
      ))}
      <Link
        href={buildHref(basePath, { ...filters, ...CLEARED_FILTERS })}
        scroll={false}
        className="px-2 text-xs font-semibold text-ship-gray underline underline-offset-4 hover:text-ink"
      >
        Clear all
      </Link>
    </div>
  );
}
