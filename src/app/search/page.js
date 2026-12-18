import { Suspense } from "react";
import { Search } from "lucide-react";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import ProductBrowser from "@/components/shop/ProductBrowser";
import ShopSkeleton from "@/components/shop/ShopSkeleton";
import CategoryGrid from "@/components/home/CategoryGrid";
import { getAllCategories } from "@/lib/products";
import { parseFilters } from "@/lib/filters";
import { NOINDEX } from "@/lib/site";

export const metadata = {
  title: "Search",
  description: "Search NEXORA products by name, brand or category.",
  robots: NOINDEX,
};

// A plain HTML form: pressing Enter loads /search?q=your+words (works even without JavaScript).
function SearchForm({ defaultValue = "" }) {
  return (
    <form action="/search" role="search" className="relative mb-10 max-w-2xl">
      <label htmlFor="search-input" className="sr-only">
        Search products
      </label>
      <Search
        size={20}
        strokeWidth={1.75}
        className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-ship-gray"
        aria-hidden="true"
      />
      <input
        id="search-input"
        type="search"
        name="q"
        defaultValue={defaultValue}
        placeholder="Search headphones, power banks, Nyxon…"
        autoComplete="off"
        className="h-14 w-full rounded-full border border-ink/15 bg-white pl-14 pr-32 text-base outline-none transition-colors focus:border-ink focus-visible:ring-2 focus-visible:ring-brand/40"
      />
      <button
        type="submit"
        className="absolute right-2 top-1/2 h-10 -translate-y-1/2 rounded-full bg-brand px-6 text-sm font-semibold text-white hover:brightness-95"
      >
        Search
      </button>
    </form>
  );
}

// Reads ?q= from the web address, so it is rendered inside <Suspense> below.
async function SearchResults({ searchParams }) {
  const { q } = parseFilters(await searchParams);

  if (!q) {
    return (
      <>
        <SearchForm />
        <CategoryGrid categories={await getAllCategories()} />
      </>
    );
  }

  return (
    <>
      <SearchForm defaultValue={q} />
      <h2 className="mb-6 text-xl font-bold">
        Results for <span className="text-brand">“{q}”</span>
      </h2>
      <ProductBrowser searchParams={searchParams} basePath="/search" />
    </>
  );
}

// /search?q=...
export default function SearchPage({ searchParams }) {
  return (
    <Container className="py-8 md:py-12">
      <PageHeader breadcrumbs={[{ label: "Home", href: "/" }, { label: "Search" }]} title="Search" />
      <Suspense fallback={<ShopSkeleton />}>
        <SearchResults searchParams={searchParams} />
      </Suspense>
    </Container>
  );
}
