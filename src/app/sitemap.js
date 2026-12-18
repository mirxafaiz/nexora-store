import { getAllCategories, getAllProducts } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

// Creates /sitemap.xml: a list of every public page, so search engines can find them all.
// Products and categories come from the (cached) catalogue.
export default async function sitemap() {
  const [products, categories] = await Promise.all([getAllProducts(), getAllCategories()]);

  const pages = ["", "/shop", "/about", "/contact", "/shipping-returns"].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));

  return [
    ...pages,
    ...categories.map((c) => ({ url: `${SITE_URL}/category/${c.slug}`, changeFrequency: "weekly", priority: 0.8 })),
    ...products.map((p) => ({ url: `${SITE_URL}/product/${p.slug}`, lastModified: p.createdAt, changeFrequency: "weekly", priority: 0.6 })),
  ];
}
