"use client";

import { useState } from "react";
import ProductGrid from "@/components/product/ProductGrid";

// "New Arrivals" / "Best Sellers" tabs. The product lists come from the server
// as props; this component only switches which one is shown.
export default function ProductShowcase({ tabs }) {
  const [active, setActive] = useState(0);

  return (
    <section>
      <div className="mb-8 flex flex-wrap items-center gap-2" role="tablist" aria-label="Product lists">
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            type="button"
            role="tab"
            id={`tab-${index}`}
            aria-selected={active === index}
            aria-controls={`tabpanel-${index}`}
            onClick={() => setActive(index)}
            className={`h-11 rounded-full px-6 text-sm font-semibold transition-colors ${
              active === index ? "bg-ink text-white" : "border border-ink/15 text-ship-gray hover:border-ink hover:text-ink"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {tabs.map((tab, index) => (
        <div
          key={tab.label}
          role="tabpanel"
          id={`tabpanel-${index}`}
          aria-labelledby={`tab-${index}`}
          hidden={active !== index}
        >
          <ProductGrid products={tab.products} />
        </div>
      ))}
    </section>
  );
}
