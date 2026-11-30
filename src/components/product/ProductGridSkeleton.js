// Grey placeholder cards shown for a moment while products load.
export default function ProductGridSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="animate-pulse">
          <div className="aspect-square rounded-2xl bg-alabaster" />
          <div className="mt-4 h-3 w-1/3 rounded bg-alabaster" />
          <div className="mt-2 h-4 w-4/5 rounded bg-alabaster" />
          <div className="mt-2 h-4 w-1/2 rounded bg-alabaster" />
        </div>
      ))}
    </div>
  );
}
