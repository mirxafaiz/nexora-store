import { ShieldCheck, Truck, Wallet } from "lucide-react";
import Container from "@/components/ui/Container";

// Two-column layout for login/register: form on the left, dark brand panel on the right.
export default function AuthShell({ title, subtitle, children }) {
  return (
    <Container className="py-8 md:py-12">
      <div className="grid overflow-hidden rounded-3xl border border-ink/10 lg:grid-cols-2">
        <div className="px-6 py-10 sm:px-10 md:px-14 md:py-14">
          <h1 className="text-[28px] font-bold leading-tight md:text-[36px]">{title}</h1>
          <p className="mt-2 text-ship-gray">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>

        <aside className="glow-panel hidden flex-col justify-between p-14 text-white lg:flex">
          <p className="font-display text-2xl font-bold tracking-wide">
            NEX<span className="text-brand">ORA</span>
          </p>
          <div>
            <p className="font-display text-[40px] font-bold leading-[1.1]">
              Modern Technology.
              <br />
              Smarter Living.
            </p>
            <ul className="mt-10 space-y-4 text-white/80">
              {[
                { icon: Truck, text: "Free delivery on orders over Rs 5,000" },
                { icon: Wallet, text: "Cash on Delivery, pay when it arrives" },
                { icon: ShieldCheck, text: "1-year warranty on every product" },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-brand">
                    <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </div>
          <p className="text-xs text-white/50">University portfolio project. Not a real store.</p>
        </aside>
      </div>
    </Container>
  );
}
