import { SearchX } from "lucide-react";
import Button from "@/components/ui/Button";
import ProductGrid from "@/components/product/ProductGrid";
import FilterPanel from "./FilterPanel";
import ShopToolbar from "./ShopToolbar";
import ActiveFilters from "./ActiveFilters";
import { getAllProducts, getProductsByCategory } from "@/lib/products";
import { buildHref, CLEARED_FILTERS, filterProducts, matchesQuery, parseFilters } from "@/lib/filters";

// Shared by the Shop, Category and Search pages: filter card + toolbar + product grid.
// (Switching category is done with the CategoryPills above it.)
// It reads the web address (searchParams), so pages must place it inside <Suspense>.
export default async function ProductBrowser({ searchParams, basePath, categorySlug = null }) {
  const filters = parseFilters(await searchParams);

  // Products this page starts from (one category, or everything), narrowed by any search text.
  const base = (categorySlug ? await getProductsByCategory(categorySlug) : await getAllProducts()).filter((p) =>
    matchesQuery(p, filters.q)
  );
  const products = filterProducts(base, filters);

  // Brand checkboxes: only brands that exist in this list, with how many products each has.
  const brandOptions = Object.values(
    base.reduce((acc, p) => {
      acc[p.brand.slug] ??= { ...p.brand, count: 0 };
      acc[p.brand.slug].count += 1;
      return acc;
    }, {})
  ).sort((a, b) => a.name.localeCompare(b.name));

  const filterProps = { basePath, filters, brandOptions };

  return (
    <div className="lg:grid lg:grid-cols-[260px_1fr] lg:items-start lg:gap-10">
      {/* Desktop: filters in a card that stays in view while you scroll */}
      <aside className="sticky top-24 hidden rounded-2xl border border-ink/10 bg-white p-6 lg:block" aria-label="Filters">
        <FilterPanel {...filterProps} withHeader />
      </aside>

      <div>
        <ShopToolbar total={products.length} filterProps={filterProps} />
        <ActiveFilters basePath={basePath} filters={filters} brandOptions={brandOptions} />

        {products.length > 0 ? (
          <>
            <h2 className="sr-only">Products</h2>
            <ProductGrid products={products} withSidebar />
          </>
        ) : (
          <div className="flex flex-col items-center rounded-3xl bg-alabaster px-6 py-16 text-center">
            <SearchX size={40} strokeWidth={1.5} className="text-ship-gray" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-bold">No products match</h2>
            <p className="mt-2 max-w-sm text-sm text-ship-gray">
              Try removing a filter or searching for something else.
            </p>
            <Button href={buildHref(basePath, { ...filters, ...CLEARED_FILTERS })} variant="dark" className="mt-6">
              Clear filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
