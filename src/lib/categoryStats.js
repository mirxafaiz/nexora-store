import { getAllCategories, getAllProducts } from "@/lib/products";
import { formatPrice, getFinalPrice } from "@/lib/format";

// Every category with how many products it has (for the category pills).
export async function getCategoriesWithCounts() {
  const [categories, products] = await Promise.all([getAllCategories(), getAllProducts()]);
  return categories.map((c) => ({ ...c, count: products.filter((p) => p.category?.slug === c.slug).length }));
}

// Quick facts shown in the banner: product count, brand count, lowest price.
export function getListStats(products) {
  const brands = new Set(products.map((p) => p.brand?.slug));
  const lowest = products.length ? Math.min(...products.map(getFinalPrice)) : 0;
  return [
    { label: "Products", value: products.length },
    { label: "Brands", value: brands.size },
    { label: "Starting from", value: formatPrice(lowest) },
  ];
}
