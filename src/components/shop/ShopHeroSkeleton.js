// Placeholder with the same shape as the banner + category pills, shown for a moment while loading.
export default function ShopHeroSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="glow-panel h-[420px] animate-pulse rounded-3xl md:h-[400px]" />
      <div className="mt-6 flex gap-3 overflow-hidden md:mt-8">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="h-12 w-40 shrink-0 animate-pulse rounded-full bg-alabaster" />
        ))}
      </div>
    </div>
  );
}
