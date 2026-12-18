import { SITE_NAME, SITE_URL } from "@/lib/site";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from "@/lib/shipping";
import { DELIVERY_DAYS_RANGE, RETURN_DAYS } from "@/data/policies";

const CONTEXT = "https://schema.org";

export function absoluteUrl(path = "/") {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path === "/" ? "" : path}`;
}

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const RETURN_POLICY = {
  "@type": "MerchantReturnPolicy",
  applicableCountry: "PK",
  returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
  merchantReturnDays: RETURN_DAYS,
  returnMethod: "https://schema.org/ReturnByMail",
  itemDefectReturnFees: "https://schema.org/FreeReturn",
  customerRemorseReturnFees: "https://schema.org/ReturnFeesCustomerResponsibility",
};

export function organizationJsonLd() {
  return {
    "@context": CONTEXT,
    "@type": "OnlineStore",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/apple-icon.png"),
    slogan: "Modern Technology. Smarter Living.",
    description:
      "NEXORA is a demo online gadget store for Pakistan, built as a university portfolio project with Next.js and Supabase. It sells audio devices, smart wearables, chargers, gaming gear, computer accessories and smart home gadgets.",
    areaServed: { "@type": "Country", name: "Pakistan" },
    currenciesAccepted: "PKR",
    hasMerchantReturnPolicy: RETURN_POLICY,
  };
}

export function websiteJsonLd() {
  return {
    "@context": CONTEXT,
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: absoluteUrl("/"),
    inLanguage: "en-PK",
    publisher: { "@id": ORGANIZATION_ID },
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${absoluteUrl("/search")}?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbJsonLd(items, currentPath) {
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.href ?? currentPath),
    })),
  };
}

function shippingDetailsFor(price) {
  return {
    "@type": "OfferShippingDetails",
    shippingRate: {
      "@type": "MonetaryAmount",
      value: price >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE,
      currency: "PKR",
    },
    shippingDestination: { "@type": "DefinedRegion", addressCountry: "PK" },
    deliveryTime: {
      "@type": "ShippingDeliveryTime",
      handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 1, unitCode: "DAY" },
      transitTime: {
        "@type": "QuantitativeValue",
        minValue: DELIVERY_DAYS_RANGE.min,
        maxValue: DELIVERY_DAYS_RANGE.max,
        unitCode: "DAY",
      },
    },
  };
}

export function faqJsonLd(faqs) {
  return {
    "@context": CONTEXT,
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export function productJsonLd(product) {
  const url = absoluteUrl(`/product/${product.slug}`);
  const price = product.discountPrice ?? product.price;

  return {
    "@context": CONTEXT,
    "@type": "Product",
    "@id": `${url}#product`,
    name: `${product.brand.name} ${product.name}`,
    description: product.description || product.shortDescription,
    image: product.images.map((img) => absoluteUrl(img.url)),
    sku: product.slug,
    url,
    brand: { "@type": "Brand", name: product.brand.name },
    category: product.category?.name,
    additionalProperty: Object.entries(product.specs ?? {}).map(([name, value]) => ({
      "@type": "PropertyValue",
      name,
      value: String(value),
    })),
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "PKR",
      price,
      availability:
        product.stockQuantity > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": ORGANIZATION_ID },
      hasMerchantReturnPolicy: RETURN_POLICY,
      shippingDetails: shippingDetailsFor(price),
    },
  };
}

export function itemListJsonLd(name, path, products) {
  return {
    "@context": CONTEXT,
    "@type": "CollectionPage",
    name,
    url: absoluteUrl(path),
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: products.length,
      itemListElement: products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(`/product/${product.slug}`),
        name: `${product.brand.name} ${product.name}`,
      })),
    },
  };
}
