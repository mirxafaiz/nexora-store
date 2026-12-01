// ONE place where pages get product data.
// Every function is async (returns a Promise), because the data comes from a
// database over the internet. Pages use them with `await`, e.g.
//   const products = await getAllProducts();

import { cacheLife, cacheTag } from "next/cache";
import { loadLocalCatalog } from "@/lib/catalog/local";
import { loadSupabaseCatalog } from "@/lib/catalog/supabase";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { matchesQuery } from "@/lib/filters";

// Loads all categories, brands and products in one go.
// "use cache" keeps the result for up to an hour, so pages stay fast and can be
// prepared in advance instead of asking the database on every visit.
// The `source` argument is part of the cache key, so switching between the demo
// files and Supabase never serves an old cached copy.
// (When an admin edits products in Step 9, we clear the "catalog" tag.)
async function loadCatalog(source) {
  "use cache";
  cacheLife("hours");
  cacheTag("catalog");
  return source === "supabase" ? loadSupabaseCatalog() : loadLocalCatalog();
}

async function getCatalog() {
  // Use the database when .env.local has the Supabase settings; otherwise the demo files.
  if (!isSupabaseConfigured) {
    console.warn("[NEXORA] Supabase is not configured in .env.local, so the demo data files are used.");
  }
  return loadCatalog(isSupabaseConfigured ? "supabase" : "local");
}

// Adds the full brand and category objects to a product (like a database "join").
function withRelations(product, catalog) {
  return {
    ...product,
    brand: catalog.brands.find((b) => b.slug === product.brand),
    category: catalog.categories.find((c) => c.slug === product.category),
  };
}

async function allWithRelations() {
  const catalog = await getCatalog();
  return catalog.products.map((p) => withRelations(p, catalog));
}

export async function getAllProducts() {
  return allWithRelations();
}

export async function getProductBySlug(slug) {
  return (await allWithRelations()).find((p) => p.slug === slug) ?? null;
}

export async function getFeaturedProducts() {
  return (await allWithRelations()).filter((p) => p.isFeatured);
}

export async function getProductsByCategory(categorySlug) {
  return (await allWithRelations()).filter((p) => p.category?.slug === categorySlug);
}

export async function getNewestProducts(limit = 8) {
  return (await allWithRelations()).sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, limit);
}

export async function getBestSellers(limit = 8) {
  return (await allWithRelations()).sort((a, b) => b.reviewCount - a.reviewCount).slice(0, limit);
}

// Up to `limit` other products from the same category ("You may also like").
export async function getRelatedProducts(product, limit = 4) {
  return (await getProductsByCategory(product.category.slug)).filter((p) => p.slug !== product.slug).slice(0, limit);
}

// Text search over name, brand, category and short description.
export async function searchProducts(query) {
  if (!query.trim()) return [];
  return (await allWithRelations()).filter((p) => matchesQuery(p, query));
}

export async function getAllCategories() {
  return (await getCatalog()).categories;
}

export async function getCategoryBySlug(slug) {
  return (await getAllCategories()).find((c) => c.slug === slug) ?? null;
}

export async function getAllBrands() {
  return (await getCatalog()).brands;
}
