// Small label shown on product cards, e.g. "-9%" or "New".
const variants = {
  sale: "bg-brand text-white",
  dark: "bg-ink text-white",
  light: "border border-ink/10 bg-white text-ink",
};

export default function Badge({ variant = "sale", className = "", children }) {
  return (
    <span className={`inline-block rounded-lg px-2 py-1 text-xs font-bold ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
