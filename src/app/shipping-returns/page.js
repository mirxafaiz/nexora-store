import Link from "next/link";
import { Banknote, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import FaqList from "@/components/ui/FaqList";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from "@/lib/shipping";
import { formatPrice } from "@/lib/format";
import { DELIVERY_DAYS, REFUND_DAYS, RETURN_DAYS, policyFaqs } from "@/data/policies";

export const metadata = {
  title: "Shipping & Returns",
  description: `NEXORA delivery, payment, returns and warranty: free delivery over ${formatPrice(FREE_SHIPPING_THRESHOLD)}, Cash on Delivery across Pakistan, ${RETURN_DAYS}-day returns and a 1-year warranty.`,
  alternates: { canonical: "/shipping-returns" },
};

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Shipping & Returns" }];

const policies = [
  {
    icon: Truck,
    title: "Delivery",
    points: [
      `Free delivery on orders of ${formatPrice(FREE_SHIPPING_THRESHOLD)} or more.`,
      `Orders under ${formatPrice(FREE_SHIPPING_THRESHOLD)} pay a flat ${formatPrice(SHIPPING_FEE)} delivery fee.`,
      `Major cities (Lahore, Karachi, Islamabad): ${DELIVERY_DAYS.majorCities}.`,
      `Other cities in Pakistan: ${DELIVERY_DAYS.otherCities}.`,
    ],
  },
  {
    icon: Banknote,
    title: "Payment",
    points: [
      "Cash on Delivery only: pay the courier when your order arrives.",
      "The total shown at checkout, including delivery, is the total you pay.",
    ],
  },
  {
    icon: RotateCcw,
    title: "Returns and refunds",
    points: [
      `Return any product within ${RETURN_DAYS} days of delivery if it's unused and in its original box.`,
      "Start a return from the Contact page with your order number.",
      "Faulty, damaged or wrong items: NEXORA pays the return delivery. Change of mind: you pay it.",
      `Refunds are made within ${REFUND_DAYS} after we receive and check the product.`,
    ],
  },
  {
    icon: ShieldCheck,
    title: "Warranty",
    points: [
      "Every product has a 1-year warranty against manufacturing faults.",
      "Accidental damage and normal wear are not covered.",
    ],
  },
];

export default function ShippingReturnsPage() {
  return (
    <Container className="py-8 md:py-12">
      <JsonLd data={[breadcrumbJsonLd(breadcrumbs, "/shipping-returns"), faqJsonLd(policyFaqs)]} />
      <PageHeader
        breadcrumbs={breadcrumbs}
        title="Shipping & Returns"
        text={`Free delivery over ${formatPrice(FREE_SHIPPING_THRESHOLD)}, Cash on Delivery across Pakistan, ${RETURN_DAYS}-day returns and a 1-year warranty on every product.`}
      />

      <ul className="grid gap-4 md:grid-cols-2">
        {policies.map(({ icon: Icon, title, points }) => (
          <li key={title} className="rounded-3xl border border-ink/10 p-6 md:p-8">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h2 className="text-xl font-bold">{title}</h2>
            </div>
            <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-ship-gray">
              {points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <p className="mt-6 rounded-2xl bg-alabaster p-4 text-sm text-ship-gray">
        <strong className="text-ink">Good to know:</strong> NEXORA is a university portfolio project. These are the
        store's demo policies; orders are not delivered and no payment is taken.
      </p>

      <section className="mt-12 max-w-3xl md:mt-16">
        <h2 className="text-[22px] font-bold leading-tight md:text-[28px]">Frequently asked questions</h2>
        <div className="mt-4">
          <FaqList faqs={policyFaqs} />
        </div>
        <p className="mt-6 text-sm text-ship-gray">
          Still have a question?{" "}
          <Link href="/contact" className="font-semibold text-brand hover:underline">
            Contact us
          </Link>
          .
        </p>
      </section>
    </Container>
  );
}
