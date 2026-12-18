import { getAllCategories, getAllProducts } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

function lastChanged(products) {
  const dates = products.map((p) => p.updatedAt ?? p.createdAt).filter(Boolean).sort();
  return dates.at(-1);
}

export default async function sitemap() {
  const [products, categories] = await Promise.all([getAllProducts(), getAllCategories()]);
  const catalogDate = lastChanged(products);

  const pages = [
    { path: "", priority: 1, lastModified: catalogDate },
    { path: "/shop", priority: 0.9, lastModified: catalogDate },
    { path: "/about", priority: 0.5 },
    { path: "/contact", priority: 0.5 },
    { path: "/shipping-returns", priority: 0.5 },
  ].map(({ path, ...rest }) => ({ url: `${SITE_URL}${path}`, changeFrequency: "weekly", ...rest }));

  return [
    ...pages,
    ...categories.map((c) => ({
      url: `${SITE_URL}/category/${c.slug}`,
      lastModified: lastChanged(products.filter((p) => p.category?.slug === c.slug)),
      changeFrequency: "weekly",
      priority: 0.8,
    })),
    ...products.map((p) => ({
      url: `${SITE_URL}/product/${p.slug}`,
      lastModified: p.updatedAt ?? p.createdAt,
      changeFrequency: "weekly",
      priority: 0.7,
    })),
  ];
}
