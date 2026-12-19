import FaqList from "@/components/ui/FaqList";
import JsonLd from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/jsonld";
import { formatPrice, getFinalPrice } from "@/lib/format";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from "@/lib/shipping";
import { DELIVERY_DAYS, RETURN_DAYS } from "@/data/policies";
import { productFaqs } from "@/data/productFaqs";

function deliveryAnswer(price) {
  const cost =
    price >= FREE_SHIPPING_THRESHOLD
      ? `Delivery is free, because it costs ${formatPrice(FREE_SHIPPING_THRESHOLD)} or more.`
      : `Delivery is ${formatPrice(SHIPPING_FEE)}, or free when your order totals ${formatPrice(FREE_SHIPPING_THRESHOLD)} or more.`;
  return `${cost} It arrives in ${DELIVERY_DAYS.majorCities} in major cities and ${DELIVERY_DAYS.otherCities} elsewhere in Pakistan, with Cash on Delivery.`;
}

export default function ProductFaq({ product }) {
  const faqs = [
    ...(productFaqs[product.slug] ?? []),
    { q: "How much is delivery and how long does it take?", a: deliveryAnswer(getFinalPrice(product)) },
    {
      q: "Can I return it, and is there a warranty?",
      a: `Yes. You can return it within ${RETURN_DAYS} days of delivery if it's unused and in its original box, and it has a 1-year warranty against manufacturing faults.`,
    },
  ];

  return (
    <section className="mt-16 max-w-3xl md:mt-20">
      <JsonLd data={faqJsonLd(faqs)} />
      <h2 className="text-[22px] font-bold leading-tight md:text-[28px]">Questions about this product</h2>
      <div className="mt-4">
        <FaqList faqs={faqs} />
      </div>
    </section>
  );
}
