// Grey "loading" blocks shown while admin data loads.
export default function AdminSkeleton({ rows = 4 }) {
  return (
    <div className="space-y-4" aria-hidden="true">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="h-20 animate-pulse rounded-2xl bg-alabaster" />
      ))}
    </div>
  );
}
