import { createPublicClient } from "@/lib/supabase/public";

// Data source 2: the Supabase database.
// Database columns use snake_case (discount_price); the website uses camelCase
// (discountPrice). The "map" functions below translate between the two, so the
// rest of the site doesn't need to know where the data came from.

const mapCategory = (row) => ({
  name: row.name,
  slug: row.slug,
  description: row.description ?? "",
  image: { url: row.image_url, alt: row.image_alt ?? row.name },
});

const mapBrand = (row) => ({ name: row.name, slug: row.slug });

const mapProduct = (row) => ({
  id: row.id,
  slug: row.slug,
  name: row.name,
  brand: row.brand?.slug,
  category: row.category?.slug,
  shortDescription: row.short_description,
  description: row.description,
  highlights: row.highlights ?? [],
  // Stored as an ordered list of [label, value] pairs so the order is kept; turned back into an object here.
  specs: Array.isArray(row.specs) ? Object.fromEntries(row.specs) : (row.specs ?? {}),
  price: row.price,
  discountPrice: row.discount_price,
  stockQuantity: row.stock_quantity,
  rating: Number(row.rating),
  reviewCount: row.review_count,
  isFeatured: row.is_featured,
  createdAt: row.created_at.slice(0, 10),
  updatedAt: row.updated_at?.slice(0, 10) ?? row.created_at.slice(0, 10),
  images: [...(row.product_images ?? [])]
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((img) => ({ url: img.url, alt: img.alt_text })),
});

export async function loadSupabaseCatalog() {
  const supabase = createPublicClient();

  // Three requests at the same time.
  const [categories, brands, products] = await Promise.all([
    supabase.from("categories").select("*").order("sort_order"),
    supabase.from("brands").select("*").order("name"),
    supabase
      .from("products")
      .select("*, category:categories(slug), brand:brands(slug), product_images(url, alt_text, sort_order)")
      .eq("is_active", true)
      .order("created_at", { ascending: false }),
  ]);

  const error = categories.error ?? brands.error ?? products.error;
  if (error) throw new Error(`Could not load products from Supabase: ${error.message}`);

  return {
    categories: categories.data.map(mapCategory),
    brands: brands.data.map(mapBrand),
    products: products.data.map(mapProduct).filter((p) => p.images.length > 0),
  };
}
