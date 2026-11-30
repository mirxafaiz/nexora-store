import { RotateCcw, ShieldCheck, Truck, Wallet } from "lucide-react";

const items = [
  { icon: Truck, title: "Free Delivery", text: "On orders over Rs 5,000" },
  { icon: RotateCcw, title: "7-Day Returns", text: "Easy returns within 7 days" },
  { icon: ShieldCheck, title: "1-Year Warranty", text: "On every product" },
  { icon: Wallet, title: "Cash on Delivery", text: "Pay when your order arrives" },
];

// Four reasons to trust the store, in a light strip.
export default function TrustStrip() {
  return (
    <section aria-label="Why shop with NEXORA" className="rounded-3xl bg-alabaster px-6 py-8 md:px-10">
      <ul className="grid grid-cols-2 gap-6 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-brand shadow-sm">
              <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold">{title}</p>
              <p className="text-xs text-ship-gray">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
