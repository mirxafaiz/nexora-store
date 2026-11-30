// Names of the (made-up) brands we stock, in the Orbitron display font.
export default function BrandStrip({ brands }) {
  return (
    <section aria-labelledby="brands-heading" className="border-y border-ink/10 py-10">
      <h2 id="brands-heading" className="text-center text-xs font-semibold uppercase tracking-widest text-ship-gray">
        Brands we carry
      </h2>
      <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
        {brands.map((brand) => (
          <li
            key={brand.slug}
            className="font-display text-lg font-bold uppercase tracking-wider text-ink/40 transition-colors hover:text-ink md:text-xl"
          >
            {brand.name}
          </li>
        ))}
      </ul>
    </section>
  );
}
