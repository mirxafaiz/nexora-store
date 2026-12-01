import Link from "next/link";
import { Search } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { categories } from "@/data/categories";

export const metadata = { title: "Page Not Found" };

// Shown for any address that doesn't exist (and when a page calls notFound()).
export default function NotFound() {
  return (
    <Container className="py-8 md:py-12">
      <section className="glow-panel relative overflow-hidden rounded-3xl px-6 py-14 text-center text-white sm:px-10 md:py-20">
        <p aria-hidden="true" className="font-display text-[96px] font-bold leading-none text-brand md:text-[160px]">
          404
        </p>
        <h1 className="mt-4 text-[26px] font-bold md:text-[36px]">This page went offline</h1>
        <p className="mx-auto mt-3 max-w-md text-white/75">
          The page you&apos;re looking for doesn&apos;t exist or was moved. Try a search, or jump back into the shop.
        </p>

        {/* A normal GET form: it opens /search?q=… */}
        <form action="/search" role="search" className="relative mx-auto mt-8 max-w-md">
          <label htmlFor="not-found-search" className="sr-only">
            Search products
          </label>
          <Search size={18} className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-ship-gray" aria-hidden="true" />
          <input
            id="not-found-search"
            name="q"
            type="search"
            placeholder="Search headphones, chargers…"
            className="h-13 w-full rounded-full bg-white pl-12 pr-5 text-base text-ink outline-none focus-visible:ring-2 focus-visible:ring-brand"
          />
        </form>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button href="/" variant="light">
            Back to Home
          </Button>
          <Button href="/shop" withArrow>
            Shop All Products
          </Button>
        </div>
      </section>

      <nav aria-label="Popular categories" className="mt-10">
        <h2 className="text-center text-sm font-semibold uppercase tracking-widest text-ship-gray">Popular categories</h2>
        <ul className="mt-4 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/category/${c.slug}`}
                className="block rounded-full border border-ink/10 px-4 py-2 text-sm font-semibold transition-colors hover:border-brand hover:text-brand"
              >
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </Container>
  );
}
