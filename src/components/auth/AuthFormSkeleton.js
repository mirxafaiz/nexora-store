// Grey placeholder while the login/register form loads.
export default function AuthFormSkeleton() {
  return (
    <div className="animate-pulse space-y-5" aria-hidden="true">
      {[0, 1].map((i) => (
        <div key={i}>
          <div className="mb-2 h-4 w-20 rounded bg-alabaster" />
          <div className="h-12 rounded-xl bg-alabaster" />
        </div>
      ))}
      <div className="h-13 rounded-full bg-alabaster" />
    </div>
  );
}
