import Link from "next/link";

// NEXORA wordmark: "NEX" in black (or white on dark backgrounds) + "ORA" in orange.
// variant: "dark" = black text (for light backgrounds), "light" = white text (for dark panels)
export default function Logo({ variant = "dark", className = "" }) {
  const baseColour = variant === "light" ? "text-white" : "text-ink";

  return (
    <Link
      href="/"
      aria-label="NEXORA home"
      className={`font-display text-2xl font-bold tracking-wide lg:text-[28px] ${baseColour} ${className}`}
    >
      NEX<span className="text-brand">ORA</span>
    </Link>
  );
}
