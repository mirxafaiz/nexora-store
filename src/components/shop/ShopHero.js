import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

// Dark banner at the top of the Shop and Category pages, in the style of the
// reference's black brand panels: breadcrumb, Orbitron title, short text,
// three quick facts, and a product photo in a framed box on the right.
export default function ShopHero({ breadcrumbs, eyebrow, title, text, stats, image }) {
  return (
    <section className="glow-panel relative overflow-hidden rounded-3xl text-white">
      <div className="grid md:grid-cols-[1.15fr_1fr]">
        <div className="relative z-10 px-6 py-8 md:px-10 md:py-12 lg:px-14">
          <Breadcrumbs items={breadcrumbs} variant="light" />
          <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-brand">{eyebrow}</p>
          <h1 className="mt-3 font-display text-[30px] font-bold leading-[1.1] md:text-[44px] lg:text-[52px]">
            {title}
          </h1>
          <p className="mt-4 max-w-md text-white/70">{text}</p>

          <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-6">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-[11px] font-semibold uppercase tracking-widest text-white/50">{s.label}</dt>
                <dd className="mt-1 font-display text-lg font-bold md:text-xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Product photo in an inset frame, like the product showcase in the reference */}
        <div className="relative hidden p-6 md:block lg:p-8">
          <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl ring-1 ring-white/10">
            <Image src={image.url} alt={image.alt} fill preload sizes="40vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
