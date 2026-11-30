import Link from "next/link";
import { ArrowRight } from "lucide-react";

// Section title on the left + optional "SEE ALL →" link on the right.
export default function SectionHeading({ title, href, linkLabel = "See all", children }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-[22px] font-bold leading-tight md:text-[28px]">{title}</h2>
        {children}
      </div>
      {href && (
        <Link
          href={href}
          className="flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-ink transition-colors hover:text-brand"
        >
          {linkLabel}
          <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
