import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { brands } from "@/data/brands";

// Data source 1: the demo files in src/data (used when Supabase isn't set up yet).
export async function loadLocalCatalog() {
  return { products, categories, brands };
}
