import Image from "next/image";
import { getAllProducts } from "@/lib/products";
import { formatPrice, getFinalPrice } from "@/lib/format";

// TEMPORARY style-check page (Steps 1–3).
// Shows the fonts, colours and all 30 demo products. The real home page replaces it in Step 4.

const colours = [
  { name: "Sunset Orange", className: "bg-brand", hex: "#FE5A45", dark: true },
  { name: "Coral", className: "bg-coral", hex: "#FD814C", dark: true },
  { name: "Black", className: "bg-ink", hex: "#000000", dark: true },
  { name: "Mine Shaft", className: "bg-mine-shaft", hex: "#292929", dark: true },
  { name: "Ship Gray", className: "bg-ship-gray", hex: "#3F3D41", dark: true },
  { name: "Alabaster", className: "bg-alabaster border border-ink/10", hex: "#FAFAFA", dark: false },
];

export default function Home() {
  const products = getAllProducts();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 md:px-8">
      {/* Dark glow banner */}
      <section className="glow-panel rounded-3xl px-6 py-14 text-white md:px-12">
        <h1 className="font-display text-3xl font-bold leading-tight md:text-5xl">
          Modern Technology.
          <br />
          Smarter Living.
        </h1>
        <p className="mt-4 max-w-md text-white/70">
          Style check: Orbitron headline, Montserrat body text, black panel with orange glow.
        </p>
        <button className="mt-8 rounded-full bg-brand px-6 py-3 font-semibold text-white">
          Explore Now →
        </button>
      </section>

      {/* Colour swatches */}
      <h2 className="mt-12 text-2xl font-bold">Colours</h2>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {colours.map((c) => (
          <div
            key={c.name}
            className={`${c.className} flex h-32 flex-col justify-between rounded-2xl p-4 ${c.dark ? "text-white" : "text-ink"}`}
          >
            <span className="text-xs font-semibold">{c.hex}</span>
            <span className="font-display text-sm">{c.name}</span>
          </div>
        ))}
      </div>

      {/* Type samples */}
      <h2 className="mt-12 text-2xl font-bold">Typography</h2>
      <div className="mt-6 divide-y divide-ink/10">
        <p className="py-4 font-display text-4xl">Orbitron: The quick brown fox</p>
        <p className="py-4 text-2xl font-bold">Montserrat Bold: Shop by Categories</p>
        <p className="py-4 text-ship-gray">
          Montserrat Regular: body text in Ship Gray, used for descriptions and secondary info.
        </p>
      </div>

      {/* Step 3 check: every product photo and price */}
      <h2 className="mt-12 text-2xl font-bold">All {products.length} demo products</h2>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
        {products.map((p) => (
          <div key={p.id}>
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-alabaster">
              <Image
                src={p.images[0].url}
                alt={p.images[0].alt}
                fill
                sizes="(min-width: 1024px) 16vw, (min-width: 768px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
            <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-ship-gray">
              {p.brand.name}
            </p>
            <p className="text-sm font-semibold leading-snug">{p.name}</p>
            <p className="text-sm font-bold">{formatPrice(getFinalPrice(p))}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
