import { Suspense } from "react";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import ShopHero from "@/components/shop/ShopHero";
import ShopHeroSkeleton from "@/components/shop/ShopHeroSkeleton";
import CategoryPills from "@/components/shop/CategoryPills";
import ProductBrowser from "@/components/shop/ProductBrowser";
import ShopSkeleton from "@/components/shop/ShopSkeleton";
import { getAllCategories, getAllProducts, getCategoryBySlug, getProductsByCategory } from "@/lib/products";
import { getCategoriesWithCounts, getListStats } from "@/lib/categoryStats";
import { OPEN_GRAPH_DEFAULTS } from "@/lib/site";
import JsonLd from "@/components/seo/JsonLd";
import CategoryGuide from "@/components/shop/CategoryGuide";
import { categoryContent } from "@/data/categoryContent";
import { breadcrumbJsonLd, itemListJsonLd } from "@/lib/jsonld";

// Tell Next.js every category ahead of time, so each category page is built in advance.
export async function generateStaticParams() {
  return (await getAllCategories()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return {};
  const url = `/category/${category.slug}`;
  const image = { url: category.image.url, alt: category.image.alt };
  return {
    title: category.name,
    description: categoryContent[category.slug]?.metaDescription ?? `Shop ${category.description.toLowerCase()} at NEXORA.`,
    alternates: { canonical: url },
    openGraph: { ...OPEN_GRAPH_DEFAULTS, url, images: [image] },
    twitter: { card: "summary_large_image", images: [image] },
  };
}

// /category/audio-devices etc.
// Next.js 16 tip: the page is NOT async. The part that reads the address (params)
// sits inside <Suspense>, so moving between categories can start instantly.
export default function CategoryPage({ params, searchParams }) {
  return (
    <Container className="py-6 md:py-8">
      <Suspense
        fallback={
          <>
            <ShopHeroSkeleton />
            <div className="mt-8 md:mt-10">
              <ShopSkeleton />
            </div>
          </>
        }
      >
        <CategoryContent params={params} searchParams={searchParams} />
      </Suspense>
    </Container>
  );
}

async function CategoryContent({ params, searchParams }) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const [categoryProducts, categories, allProducts] = await Promise.all([
    getProductsByCategory(slug),
    getCategoriesWithCounts(),
    getAllProducts(),
  ]);

  const path = `/category/${slug}`;
  const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Shop", href: "/shop" }, { label: category.name }];

  return (
    <>
      <JsonLd data={[breadcrumbJsonLd(breadcrumbs, path), itemListJsonLd(category.name, path, categoryProducts)]} />
      <ShopHero
        breadcrumbs={breadcrumbs}
        eyebrow="Category"
        title={category.name}
        text={`${category.description}, picked for quality and everyday use.`}
        stats={getListStats(categoryProducts)}
        image={category.image}
      />
      <CategoryPills categories={categories} activeSlug={slug} totalCount={allProducts.length} />

      <div className="mt-8 md:mt-10">
        <Suspense fallback={<ShopSkeleton />}>
          <ProductBrowser searchParams={searchParams} basePath={`/category/${slug}`} categorySlug={slug} />
        </Suspense>
      </div>

      <CategoryGuide category={category} products={categoryProducts} />
    </>
  );
}
