export default function FaqList({ faqs }) {
  return (
    <div className="divide-y divide-ink/10">
      {faqs.map(({ q, a }) => (
        <details key={q} className="group py-3">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
            {q}
            <span className="text-xl leading-none text-brand transition-transform group-open:rotate-45" aria-hidden="true">
              +
            </span>
          </summary>
          <p className="mt-2 text-sm leading-relaxed text-ship-gray">{a}</p>
        </details>
      ))}
    </div>
  );
}
