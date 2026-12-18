import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from "@/lib/shipping";
import { formatPrice } from "@/lib/format";

export const RETURN_DAYS = 7;
export const DELIVERY_DAYS = { majorCities: "2–4 working days", otherCities: "3–6 working days" };
export const DELIVERY_DAYS_RANGE = { min: 2, max: 6 };
export const REFUND_DAYS = "5 working days";

export const policyFaqs = [
  {
    id: "delivery-cost",
    q: "How much is delivery?",
    a: `Delivery is free on orders of ${formatPrice(FREE_SHIPPING_THRESHOLD)} or more. Smaller orders pay ${formatPrice(SHIPPING_FEE)}.`,
  },
  {
    id: "delivery-time",
    q: "How long does delivery take?",
    a: `Orders reach major cities such as Lahore, Karachi and Islamabad in ${DELIVERY_DAYS.majorCities}, and other cities in ${DELIVERY_DAYS.otherCities}.`,
  },
  {
    id: "payment",
    q: "How do I pay?",
    a: "Cash on Delivery: you pay the courier when your order arrives. No card or online payment is needed.",
  },
  {
    id: "returns",
    q: "Can I return a product?",
    a: `Yes, within ${RETURN_DAYS} days of delivery if it's unused and in its original box. Send us a message from the Contact page with your order number to start a return.`,
  },
  {
    id: "return-shipping",
    q: "Who pays for return delivery?",
    a: "If a product arrives faulty, damaged or different from what you ordered, NEXORA covers the return delivery. For change-of-mind returns, you pay the return delivery.",
  },
  {
    id: "refunds",
    q: "When will I get my refund?",
    a: `Within ${REFUND_DAYS} after we receive and check the returned product.`,
  },
  {
    id: "warranty",
    q: "Is there a warranty?",
    a: "Every product comes with a 1-year warranty against manufacturing faults. Contact us with your order number to make a claim.",
  },
  {
    id: "demo",
    q: "Is NEXORA a real store?",
    a: "No. NEXORA is a university portfolio project built with Next.js and Supabase. The checkout works like a real shop, but orders are not delivered and no payment is taken.",
  },
];

export function getFaqs(ids) {
  return ids.map((id) => policyFaqs.find((faq) => faq.id === id));
}
