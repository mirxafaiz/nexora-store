"use client";

import { useState } from "react";

// "Description" and "Specifications" tabs under the product.
export default function ProductTabs({ description, highlights, specs }) {
  const tabs = ["Description", "Specifications"];
  const [active, setActive] = useState(0);

  return (
    <section className="mt-16 md:mt-20">
      <div role="tablist" aria-label="Product details" className="flex gap-8 border-b border-ink/10">
        {tabs.map((tab, index) => (
          <button
            key={tab}
            type="button"
            role="tab"
            id={`ptab-${index}`}
            aria-selected={active === index}
            aria-controls={`ppanel-${index}`}
            onClick={() => setActive(index)}
            className={`-mb-px border-b-2 pb-4 text-sm font-semibold transition-colors md:text-base ${
              active === index ? "border-brand text-ink" : "border-transparent text-ship-gray hover:text-ink"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div id="ppanel-0" role="tabpanel" aria-labelledby="ptab-0" hidden={active !== 0} className="max-w-3xl pt-8">
        <p className="leading-relaxed text-ship-gray">{description}</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {highlights.map((h) => (
            <li key={h} className="flex items-start gap-3 text-sm">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
              {h}
            </li>
          ))}
        </ul>
      </div>

      <div id="ppanel-1" role="tabpanel" aria-labelledby="ptab-1" hidden={active !== 1} className="max-w-3xl pt-8">
        <dl className="divide-y divide-ink/10 rounded-2xl border border-ink/10">
          {Object.entries(specs).map(([label, value]) => (
            <div key={label} className="grid grid-cols-[40%_1fr] gap-4 px-5 py-4 text-sm">
              <dt className="font-semibold">{label}</dt>
              <dd className="text-ship-gray">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
