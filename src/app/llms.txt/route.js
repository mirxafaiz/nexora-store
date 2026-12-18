import { getAllCategories, getAllProducts } from "@/lib/products";
import { SITE_URL } from "@/lib/site";
import { formatPrice, getFinalPrice } from "@/lib/format";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from "@/lib/shipping";
import { DELIVERY_DAYS, RETURN_DAYS } from "@/data/policies";

export async function GET() {
  const [products, categories] = await Promise.all([getAllProducts(), getAllCategories()]);

  const categoryLines = categories.map((c) => {
    const count = products.filter((p) => p.category?.slug === c.slug).length;
    return `- [${c.name}](${SITE_URL}/category/${c.slug}): ${c.description} (${count} products)`;
  });

  const productLines = products.map(
    (p) =>
      `- [${p.brand.name} ${p.name}](${SITE_URL}/product/${p.slug}): ${p.shortDescription} ${formatPrice(getFinalPrice(p))}, ${p.stockQuantity > 0 ? "in stock" : "out of stock"}.`
  );

  const text = [
    "# NEXORA",
    "",
    "> NEXORA is a demo online gadget store for Pakistan: audio devices, smart wearables, charging and power, gaming gear, computer accessories and smart home products. It is a university portfolio project built with Next.js and Supabase; orders are not delivered and no payment is taken.",
    "",
    `Prices are in Pakistani rupees (PKR). Payment is Cash on Delivery. Delivery is free on orders of ${formatPrice(FREE_SHIPPING_THRESHOLD)} or more, otherwise ${formatPrice(SHIPPING_FEE)}, and takes ${DELIVERY_DAYS.majorCities} in major cities and ${DELIVERY_DAYS.otherCities} elsewhere. Products can be returned within ${RETURN_DAYS} days and have a 1-year warranty.`,
    "",
    "## Shop",
    "",
    `- [All products](${SITE_URL}/shop): ${products.length} products with filters by brand, price and availability`,
    ...categoryLines,
    "",
    "## Policies and company",
    "",
    `- [Shipping & Returns](${SITE_URL}/shipping-returns): delivery, payment, returns, refunds and warranty, with FAQs`,
    `- [About NEXORA](${SITE_URL}/about): what the store is and why it was built`,
    `- [Contact](${SITE_URL}/contact): contact form and quick answers`,
    "",
    "## Optional",
    "",
    ...productLines,
    "",
  ].join("\n");

  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
