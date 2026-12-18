import FaqList from "@/components/ui/FaqList";
import JsonLd from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/jsonld";
import { formatPrice, getFinalPrice } from "@/lib/format";
import { getFaqs } from "@/data/policies";
import { categoryContent } from "@/data/categoryContent";

function listNames(names) {
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
}

export default function CategoryGuide({ category, products }) {
  const content = categoryContent[category.slug];
  if (!content || products.length === 0) return null;

  const brands = [...new Set(products.map((p) => p.brand?.name).filter(Boolean))];
  const prices = products.map(getFinalPrice);

  const faqs = [
    ...content.faqs,
    {
      q: `Which brands of ${content.noun} does NEXORA sell?`,
      a: `NEXORA has ${products.length} ${content.noun} from ${listNames(brands)}.`,
    },
    {
      q: `How much do ${content.noun} cost at NEXORA?`,
      a: `Prices range from ${formatPrice(Math.min(...prices))} to ${formatPrice(Math.max(...prices))}, with Cash on Delivery across Pakistan.`,
    },
    ...getFaqs(["delivery-cost", "returns"]),
  ];

  return (
    <section className="mt-16 grid gap-8 border-t border-ink/10 pt-12 md:mt-20 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
      <JsonLd data={faqJsonLd(faqs)} />
      <div>
        <h2 className="text-[22px] font-bold leading-tight md:text-[28px]">About {category.name}</h2>
        <div className="mt-4 space-y-3 leading-relaxed text-ship-gray">
          {content.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
      <div>
        <h2 className="text-lg font-bold">{category.name}: common questions</h2>
        <div className="mt-2">
          <FaqList faqs={faqs} />
        </div>
      </div>
    </section>
  );
}
