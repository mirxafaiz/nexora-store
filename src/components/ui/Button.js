import Link from "next/link";
import { ArrowRight } from "lucide-react";

// Pill-shaped button from docs/DESIGN_SYSTEM.md (section 6.1).
// Pass `href` to get a link that looks like a button; otherwise it is a real <button>.
const variants = {
  primary: "bg-brand text-white hover:brightness-95",
  dark: "bg-ink text-white hover:bg-mine-shaft",
  light: "bg-white text-ink hover:bg-alabaster",
  outline: "border border-ink/15 text-ink hover:border-ink",
};

const sizes = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-13 px-8 text-base",
};

export default function Button({
  href,
  variant = "primary",
  size = "md",
  withArrow = false,
  className = "",
  children,
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`;

  const content = (
    <>
      {children}
      {withArrow && <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
