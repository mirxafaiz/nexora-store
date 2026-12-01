// One number box on the dashboard, e.g. "Revenue  Rs 2,249".
export default function StatCard({ label, value, hint, icon: Icon, dark = false }) {
  return (
    <div className={`rounded-2xl p-5 md:p-6 ${dark ? "glow-panel text-white" : "border border-ink/10 bg-white"}`}>
      <div className="flex items-center justify-between gap-3">
        <p className={`text-sm font-semibold ${dark ? "text-white/70" : "text-ship-gray"}`}>{label}</p>
        <span className={`grid h-10 w-10 place-items-center rounded-full ${dark ? "bg-white/10 text-white" : "bg-brand/10 text-brand"}`}>
          <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
        </span>
      </div>
      <p className="mt-3 font-display text-2xl font-bold md:text-[28px]">{value}</p>
      {hint && <p className={`mt-1 text-sm ${dark ? "text-white/70" : "text-ship-gray"}`}>{hint}</p>}
    </div>
  );
}
