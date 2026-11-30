import { getAllCategories, getProductsByCategory } from "@/lib/products";
import { formatPrice, getFinalPrice } from "@/lib/format";

// Every category with how many products it has (for the category pills).
export function getCategoriesWithCounts() {
  return getAllCategories().map((c) => ({ ...c, count: getProductsByCategory(c.slug).length }));
}

// Quick facts shown in the banner: product count, brand count, lowest price.
export function getListStats(products) {
  const brands = new Set(products.map((p) => p.brand.slug));
  const lowest = Math.min(...products.map(getFinalPrice));
  return [
    { label: "Products", value: products.length },
    { label: "Brands", value: brands.size },
    { label: "Starting from", value: formatPrice(lowest) },
  ];
}
