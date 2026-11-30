import ProductGridSkeleton from "@/components/product/ProductGridSkeleton";

// Placeholder for the whole product browser while it loads.
export default function ShopSkeleton() {
  return (
    <div className="lg:grid lg:grid-cols-[260px_1fr] lg:gap-10" aria-hidden="true">
      <div className="hidden space-y-3 rounded-2xl border border-ink/10 p-6 lg:block">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="h-8 animate-pulse rounded-xl bg-alabaster" />
        ))}
      </div>
      <div>
        <div className="mb-6 h-14 animate-pulse rounded-2xl bg-alabaster" />
        <ProductGridSkeleton />
      </div>
    </div>
  );
}
