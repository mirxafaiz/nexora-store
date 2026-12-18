"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import Drawer from "@/components/ui/Drawer";
import FilterPanel from "./FilterPanel";
import { buildHref, countActiveFilters, SORT_OPTIONS } from "@/lib/filters";

// Bar above the product grid: result count, "Filters" button (phones/tablets), sort menu.
export default function ShopToolbar({ total, filterProps }) {
  const { basePath, filters } = filterProps;
  const router = useRouter();
  const [, startTransition] = useTransition();
  const [open, setOpen] = useState(false);
  const active = countActiveFilters(filters);

  const changeSort = (e) => {
    startTransition(() => {
      router.push(buildHref(basePath, { ...filters, sort: e.target.value }), { scroll: false });
    });
  };

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-alabaster py-2 pl-5 pr-2">
      <p className="text-sm text-ship-gray" aria-live="polite">
        Showing <span className="font-semibold text-ink">{total}</span> {total === 1 ? "product" : "products"}
      </p>

      {/* min-w-0 lets this group (and the sort menu) shrink on very small phones instead of pushing the page sideways */}
      <div className="flex min-w-0 items-center gap-2">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex h-10 items-center gap-2 rounded-full border border-ink/10 bg-white px-4 text-sm font-semibold hover:border-ink lg:hidden"
        >
          <SlidersHorizontal size={16} strokeWidth={1.75} aria-hidden="true" />
          Filters
          {active > 0 && (
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-xs font-bold text-white">
              {active}
            </span>
          )}
        </button>

        <label className="flex min-w-0 items-center gap-2 text-sm">
          <span className="hidden text-ship-gray sm:inline">Sort by</span>
          <select
            aria-label="Sort products"
            value={filters.sort}
            onChange={changeSort}
            className="h-10 min-w-0 cursor-pointer rounded-full border border-ink/10 bg-white px-4 text-sm font-semibold hover:border-ink focus-visible:outline-2 focus-visible:outline-brand"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <Drawer open={open} onClose={() => setOpen(false)} title="Filters">
        <FilterPanel {...filterProps} onDone={() => setOpen(false)} />
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="mt-8 h-11 w-full rounded-full bg-ink text-sm font-semibold text-white"
        >
          Show {total} {total === 1 ? "product" : "products"}
        </button>
      </Drawer>
    </div>
  );
}
