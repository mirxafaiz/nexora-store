import { Suspense } from "react";
import Container from "@/components/ui/Container";
import ShopHero from "@/components/shop/ShopHero";
import CategoryPills from "@/components/shop/CategoryPills";
import ProductBrowser from "@/components/shop/ProductBrowser";
import ShopSkeleton from "@/components/shop/ShopSkeleton";
import { getAllProducts } from "@/lib/products";
import { getCategoriesWithCounts, getListStats } from "@/lib/categoryStats";
import { unsplash } from "@/lib/images";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, itemListJsonLd } from "@/lib/jsonld";

export const metadata = {
  title: "Shop All Products",
  description: "Browse all NEXORA gadgets: audio, wearables, charging, gaming, computer accessories and smart home.",
  alternates: { canonical: "/shop" },
};

// /shop: every product, with filters and sorting.
// The product catalog is cached (see lib/products.js), so this page can be prepared in advance.
// The part that reads the web address (ProductBrowser) sits inside <Suspense>.
export default async function ShopPage({ searchParams }) {
  const [products, categories] = await Promise.all([getAllProducts(), getCategoriesWithCounts()]);

  const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Shop" }];

  return (
    <Container className="py-6 md:py-8">
      <JsonLd data={[breadcrumbJsonLd(breadcrumbs, "/shop"), itemListJsonLd("Shop All Products", "/shop", products)]} />
      <ShopHero
        breadcrumbs={breadcrumbs}
        eyebrow="NEXORA Store"
        title="Shop All Products"
        text="Modern technology for smarter living. Filter by brand, price and availability."
        stats={getListStats(products)}
        image={{ url: unsplash("1624978960894-bed9218acd39", 1200), alt: "Black wireless headphones with orange accents on a dark background" }}
      />
      <CategoryPills categories={categories} totalCount={products.length} />

      <div className="mt-8 md:mt-10">
        <Suspense fallback={<ShopSkeleton />}>
          <ProductBrowser searchParams={searchParams} basePath="/shop" />
        </Suspense>
      </div>
    </Container>
  );
}
