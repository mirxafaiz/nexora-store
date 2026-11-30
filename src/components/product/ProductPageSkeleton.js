// Placeholder with the same layout as the product page, shown for a moment while loading.
export default function ProductPageSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse">
      <div className="h-4 w-64 rounded bg-alabaster" />
      <div className="mt-6 grid gap-8 lg:grid-cols-[55fr_45fr] lg:gap-14">
        <div className="aspect-square rounded-2xl bg-alabaster" />
        <div className="space-y-4">
          <div className="h-3 w-24 rounded bg-alabaster" />
          <div className="h-10 w-4/5 rounded bg-alabaster" />
          <div className="h-4 w-32 rounded bg-alabaster" />
          <div className="h-8 w-48 rounded bg-alabaster" />
          <div className="h-24 rounded bg-alabaster" />
        </div>
      </div>
    </div>
  );
}
