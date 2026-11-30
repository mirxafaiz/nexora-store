// ONE place where pages get product data.
// Right now it reads the demo files in src/data. In Step 7 these functions
// will read from Supabase instead, and pages won't need to change.

import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { brands } from "@/data/brands";

// Adds the full brand and category objects to a product (like a database "join").
function withRelations(product) {
  return {
    ...product,
    brand: brands.find((b) => b.slug === product.brand),
    category: categories.find((c) => c.slug === product.category),
  };
}

export function getAllProducts() {
  return products.map(withRelations);
}

export function getProductBySlug(slug) {
  const product = products.find((p) => p.slug === slug);
  return product ? withRelations(product) : null;
}

export function getFeaturedProducts() {
  return products.filter((p) => p.isFeatured).map(withRelations);
}

export function getProductsByCategory(categorySlug) {
  return products.filter((p) => p.category === categorySlug).map(withRelations);
}

export function getNewestProducts(limit = 8) {
  return [...products]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, limit)
    .map(withRelations);
}

export function getBestSellers(limit = 8) {
  return [...products]
    .sort((a, b) => b.reviewCount - a.reviewCount)
    .slice(0, limit)
    .map(withRelations);
}

// Up to `limit` other products from the same category ("You may also like").
export function getRelatedProducts(product, limit = 4) {
  const categorySlug = product.category?.slug ?? product.category;
  return products
    .filter((p) => p.category === categorySlug && p.slug !== product.slug)
    .slice(0, limit)
    .map(withRelations);
}

// Simple text search over name, brand, category and description.
export function searchProducts(query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return getAllProducts().filter((p) =>
    [p.name, p.brand?.name, p.category?.name, p.shortDescription]
      .join(" ")
      .toLowerCase()
      .includes(q)
  );
}

export function getCategoryBySlug(slug) {
  return categories.find((c) => c.slug === slug) ?? null;
}

export function getAllCategories() {
  return categories;
}

export function getAllBrands() {
  return brands;
}
