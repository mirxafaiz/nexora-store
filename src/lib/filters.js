// Shop filtering & sorting. These are plain functions (no React), so both the
// server (to pick products) and the browser (to build links) can use them.
// Filters live in the web address, e.g. /shop?brand=nyxon,orvio&price=under-5000&sort=price-asc
// so a filtered page can be bookmarked or shared.

import { getFinalPrice } from "@/lib/format";

export const PRICE_RANGES = [
  { value: "under-5000", label: "Under Rs 5,000", min: 0, max: 4999 },
  { value: "5000-15000", label: "Rs 5,000 – 15,000", min: 5000, max: 15000 },
  { value: "15000-40000", label: "Rs 15,000 – 40,000", min: 15001, max: 40000 },
  { value: "over-40000", label: "Over Rs 40,000", min: 40001, max: Infinity },
];

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
  { value: "newest", label: "Newest" },
];

// Reads the web address values into a clean filters object.
export function parseFilters(searchParams = {}) {
  const first = (v) => (Array.isArray(v) ? v[0] : v) ?? "";
  const brands = first(searchParams.brand).split(",").filter(Boolean);
  const price = PRICE_RANGES.some((r) => r.value === first(searchParams.price)) ? first(searchParams.price) : "";
  const sort = SORT_OPTIONS.some((s) => s.value === first(searchParams.sort)) ? first(searchParams.sort) : "featured";

  return {
    q: first(searchParams.q).trim().slice(0, 100),
    brands,
    price,
    sale: first(searchParams.sale) === "1",
    stock: first(searchParams.stock) === "1",
    sort,
  };
}

// Turns a filters object back into "brand=nyxon&sort=price-asc" (defaults are left out).
export function buildQuery(filters) {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.brands?.length) params.set("brand", filters.brands.join(","));
  if (filters.price) params.set("price", filters.price);
  if (filters.sale) params.set("sale", "1");
  if (filters.stock) params.set("stock", "1");
  if (filters.sort && filters.sort !== "featured") params.set("sort", filters.sort);
  return params.toString().replace(/%2C/g, ","); // keep "brand=a,b" readable
}

export function buildHref(basePath, filters) {
  const query = buildQuery(filters);
  return query ? `${basePath}?${query}` : basePath;
}

// Does this product match the search text?
export function matchesQuery(product, q) {
  if (!q) return true;
  const text = [product.name, product.brand?.name, product.category?.name, product.shortDescription]
    .join(" ")
    .toLowerCase();
  // Every word typed must appear somewhere ("nyxon mouse" finds the Nyxon mouse).
  return q
    .toLowerCase()
    .split(/\s+/)
    .every((word) => text.includes(word));
}

// Applies search text, filters and sorting to a list of products.
export function filterProducts(products, filters) {
  const range = PRICE_RANGES.find((r) => r.value === filters.price);

  const result = products.filter((p) => {
    const finalPrice = getFinalPrice(p);
    if (!matchesQuery(p, filters.q)) return false;
    if (filters.brands.length && !filters.brands.includes(p.brand?.slug)) return false;
    if (range && (finalPrice < range.min || finalPrice > range.max)) return false;
    if (filters.sale && !p.discountPrice) return false;
    if (filters.stock && p.stockQuantity <= 0) return false;
    return true;
  });

  const sorters = {
    featured: (a, b) => Number(b.isFeatured) - Number(a.isFeatured) || b.reviewCount - a.reviewCount,
    "price-asc": (a, b) => getFinalPrice(a) - getFinalPrice(b),
    "price-desc": (a, b) => getFinalPrice(b) - getFinalPrice(a),
    rating: (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount,
    newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  };

  return result.sort(sorters[filters.sort] ?? sorters.featured);
}

// Number of filters switched on (search text and sort don't count).
export function countActiveFilters(filters) {
  return filters.brands.length + (filters.price ? 1 : 0) + (filters.sale ? 1 : 0) + (filters.stock ? 1 : 0);
}

export const CLEARED_FILTERS = { brands: [], price: "", sale: false, stock: false };
