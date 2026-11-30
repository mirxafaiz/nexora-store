"use client";

import { useId, useTransition } from "react";
import { useRouter } from "next/navigation";
import { buildHref, CLEARED_FILTERS, countActiveFilters, PRICE_RANGES } from "@/lib/filters";

function Section({ title, children }) {
  return (
    <fieldset className="border-b border-ink/10 py-5 first:pt-0 last:border-b-0 last:pb-0">
      <legend className="sr-only">{title}</legend>
      <p aria-hidden="true" className="mb-4 text-[11px] font-semibold uppercase tracking-widest text-ship-gray">
        {title}
      </p>
      <div className="space-y-1">{children}</div>
    </fieldset>
  );
}

// One clickable row: checkbox/radio + label + optional count.
function OptionRow({ type, name, checked, onChange, label, count }) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 text-sm transition-colors hover:bg-alabaster ${
        checked ? "font-semibold text-ink" : "text-ship-gray"
      }`}
    >
      <input
        type={type}
        name={name}
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 shrink-0 cursor-pointer accent-brand"
      />
      <span className="flex-1">{label}</span>
      {count !== undefined && (
        <span className="grid h-5 min-w-6 place-items-center rounded-full bg-alabaster px-1.5 text-[11px] font-semibold text-ship-gray">
          {count}
        </span>
      )}
    </label>
  );
}

// Brand, price and availability filters.
// Changing an option updates the web address, and the server sends back the matching products.
// withHeader: shows "Filters" + "Clear all" on top (desktop sidebar card).
export default function FilterPanel({ basePath, filters, brandOptions, withHeader = false }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  // Unique name for the price radio group (the panel appears twice: sidebar + mobile drawer).
  const radioGroup = useId();
  const activeCount = countActiveFilters(filters);

  const apply = (changes) => {
    startTransition(() => {
      router.push(buildHref(basePath, { ...filters, ...changes }), { scroll: false });
    });
  };

  const toggleBrand = (slug) => {
    const brands = filters.brands.includes(slug)
      ? filters.brands.filter((b) => b !== slug)
      : [...filters.brands, slug];
    apply({ brands });
  };

  const clearButton = (
    <button
      type="button"
      onClick={() => apply(CLEARED_FILTERS)}
      className="text-xs font-semibold text-brand hover:underline hover:underline-offset-4"
    >
      Clear all ({activeCount})
    </button>
  );

  return (
    <div className={`transition-opacity ${isPending ? "opacity-60" : ""}`} aria-busy={isPending}>
      {withHeader && (
        <div className="mb-5 flex items-center justify-between border-b border-ink/10 pb-5">
          <p className="text-base font-bold">Filters</p>
          {activeCount > 0 && clearButton}
        </div>
      )}

      {brandOptions.length > 0 && (
        <Section title="Brand">
          {brandOptions.map((b) => (
            <OptionRow
              key={b.slug}
              type="checkbox"
              checked={filters.brands.includes(b.slug)}
              onChange={() => toggleBrand(b.slug)}
              label={b.name}
              count={b.count}
            />
          ))}
        </Section>
      )}

      <Section title="Price">
        {[{ value: "", label: "Any price" }, ...PRICE_RANGES].map((r) => (
          <OptionRow
            key={r.value || "any"}
            type="radio"
            name={radioGroup}
            checked={filters.price === r.value}
            onChange={() => apply({ price: r.value })}
            label={r.label}
          />
        ))}
      </Section>

      <Section title="Availability">
        <OptionRow type="checkbox" checked={filters.sale} onChange={() => apply({ sale: !filters.sale })} label="On sale only" />
        <OptionRow type="checkbox" checked={filters.stock} onChange={() => apply({ stock: !filters.stock })} label="In stock only" />
      </Section>

      {!withHeader && activeCount > 0 && <div className="mt-6">{clearButton}</div>}
    </div>
  );
}
