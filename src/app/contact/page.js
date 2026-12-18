import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import ContactForm from "@/components/contact/ContactForm";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from "@/lib/shipping";
import { formatPrice } from "@/lib/format";

export const metadata = {
  title: "Contact Us",
  description: "Questions about an order, delivery or a product? Send NEXORA a message.",
  alternates: { canonical: "/contact" },
};

const details = [
  { icon: Phone, label: "Phone", value: "+92 300 1234567", href: "tel:+923001234567" },
  { icon: Mail, label: "Email", value: "hello@nexora.example", href: "mailto:hello@nexora.example" },
  { icon: MapPin, label: "Location", value: "Pakistan (online store)" },
  { icon: Clock, label: "Support hours", value: "Mon–Sat, 10am – 7pm" },
];

// Answers use the same numbers as the rest of the shop (lib/shipping.js).
const faqs = [
  {
    q: "How much is delivery?",
    a: `Delivery is free on orders of ${formatPrice(FREE_SHIPPING_THRESHOLD)} or more. Smaller orders pay ${formatPrice(SHIPPING_FEE)}.`,
  },
  { q: "How do I pay?", a: "Cash on Delivery: you pay the courier when your order arrives." },
  { q: "Can I return a product?", a: "Yes, within 7 days if it's unused and in its original box." },
  { q: "Is there a warranty?", a: "Every product comes with a 1-year warranty against manufacturing faults." },
];

export default function ContactPage() {
  return (
    <Container className="py-8 md:py-12">
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
        title="Contact Us"
        text="Questions about an order, delivery or a product? Send us a message and we'll get back to you."
      />

      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
        <div className="space-y-6">
          <section aria-label="Contact details" className="glow-panel rounded-3xl p-6 text-white md:p-8">
            <h2 className="font-display text-lg font-bold">Get in touch</h2>
            <ul className="mt-6 space-y-5">
              {details.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-center gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-brand">
                    <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/60">{label}</p>
                    {href ? (
                      <a href={href} className="break-words font-semibold hover:text-brand">
                        {value}
                      </a>
                    ) : (
                      <p className="font-semibold">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-3xl border border-ink/10 p-6 md:p-8">
            <h2 className="text-lg font-bold">Quick answers</h2>
            <div className="mt-4 divide-y divide-ink/10">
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
          </section>
        </div>

        {/* order-first: on phones the form comes first; on big screens it sits on the right */}
        <section className="order-first rounded-3xl border border-ink/10 p-6 md:p-10 lg:order-none">
          <h2 className="mb-6 text-[22px] font-bold md:text-[28px]">Send us a message</h2>
          <ContactForm />
        </section>
      </div>
    </Container>
  );
}
