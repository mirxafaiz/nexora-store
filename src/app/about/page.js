import Image from "next/image";
import { BadgePercent, Headphones, Sparkles, Truck } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CategoryGrid from "@/components/home/CategoryGrid";
import TrustStrip from "@/components/home/TrustStrip";
import { getAllBrands, getAllCategories, getAllProducts } from "@/lib/products";

export const metadata = {
  title: "About Us",
  description: "NEXORA is a Pakistan-based online store for carefully chosen gadgets: audio, wearables, charging, gaming and smart home.",
  alternates: { canonical: "/about" },
};

const values = [
  { icon: Sparkles, title: "Curated, not cluttered", text: "A short list of gadgets we would use ourselves, instead of thousands of look-alikes." },
  { icon: BadgePercent, title: "Honest prices", text: "Prices in rupees with real discounts. The total you see at checkout is the total you pay." },
  { icon: Truck, title: "Simple delivery", text: "Free delivery over Rs 5,000 and Cash on Delivery, so you only pay when it arrives." },
  { icon: Headphones, title: "Real support", text: "Questions before or after you buy? Our contact form reaches a real person." },
];

// About NEXORA. The numbers come from the live catalogue, so they stay correct.
export default async function AboutPage() {
  const [products, categories, brands] = await Promise.all([getAllProducts(), getAllCategories(), getAllBrands()]);
  const stats = [
    { value: products.length, label: "Products" },
    { value: categories.length, label: "Categories" },
    { value: brands.length, label: "Brands" },
    { value: "7-day", label: "Easy returns" },
  ];

  return (
    <Container className="space-y-12 py-6 md:space-y-20 md:py-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About Us" }]} />

      {/* Hero: dark glow panel with a photo collage */}
      <section className="glow-panel grid items-center gap-10 overflow-hidden rounded-3xl p-6 text-white sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:p-14">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">About NEXORA</p>
          <h1 className="mt-4 font-display text-[32px] font-bold leading-[1.1] md:text-[48px]">
            Modern Technology.
            <br />
            Smarter Living.
          </h1>
          <p className="mt-5 max-w-lg leading-relaxed text-white/75">
            NEXORA brings together the gadgets that make everyday life easier: great sound, smart wearables, reliable
            power, serious gaming gear and a smarter home. All in one place, with clear prices in rupees.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/shop" withArrow>
              Shop Now
            </Button>
            <Button href="/contact" variant="light">
              Contact Us
            </Button>
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:gap-4" aria-label="Some of our categories">
          {categories.slice(0, 4).map((c) => (
            <li key={c.slug} className="relative aspect-square overflow-hidden rounded-2xl bg-white/5">
              <Image src={c.image.url} alt={c.image.alt} fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover" />
            </li>
          ))}
        </ul>
      </section>

      {/* Stats */}
      <section aria-label="NEXORA in numbers">
        <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s) => (
            // flex-col-reverse shows the number on top, while screen readers still hear "Products: 30".
            <div key={s.label} className="flex flex-col-reverse rounded-2xl border border-ink/10 p-6 text-center">
              <dt className="mt-1 text-sm font-semibold text-ship-gray">{s.label}</dt>
              <dd className="font-display text-3xl font-bold text-brand md:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Story */}
      <section className="grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <h2 className="text-[26px] font-bold leading-tight md:text-[36px]">Why we built NEXORA</h2>
        <div className="space-y-4 leading-relaxed text-ship-gray">
          <p>
            Buying tech online often means scrolling through endless near-identical listings, guessing which reviews
            are real and hoping the price at checkout matches the one you clicked. We wanted the opposite: a calm,
            well-designed store where every product is easy to compare and easy to trust.
          </p>
          <p>
            So NEXORA focuses on six categories and a hand-picked range from ten brands. Every product page shows the
            real price, the stock level, clear specifications and what you get in the box.
          </p>
          <p className="rounded-2xl bg-alabaster p-4 text-sm">
            <strong className="text-ink">Good to know:</strong> NEXORA is a university portfolio project built with
            Next.js and Supabase. It works like a real shop, but orders are not delivered and the brands are made up.
          </p>
        </div>
      </section>

      {/* Values */}
      <section>
        <h2 className="mb-8 text-[22px] font-bold leading-tight md:text-[28px]">What we stand for</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl border border-ink/10 p-6 transition-colors hover:border-brand/40">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-brand/10 text-brand">
                <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ship-gray">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <CategoryGrid categories={categories} />

      <TrustStrip />
    </Container>
  );
}
