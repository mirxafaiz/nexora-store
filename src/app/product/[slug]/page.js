import { Suspense } from "react";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Badge from "@/components/ui/Badge";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductGallery from "@/components/product/ProductGallery";
import ProductInfo from "@/components/product/ProductInfo";
import ProductTabs from "@/components/product/ProductTabs";
import ProductFaq from "@/components/product/ProductFaq";
import ProductGrid from "@/components/product/ProductGrid";
import ProductPageSkeleton from "@/components/product/ProductPageSkeleton";
import { getAllProducts, getProductBySlug, getRelatedProducts } from "@/lib/products";
import { formatPrice, getDiscountPercent, getFinalPrice } from "@/lib/format";
import { OPEN_GRAPH_DEFAULTS } from "@/lib/site";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, productJsonLd } from "@/lib/jsonld";

// Build all 30 product pages in advance.
export async function generateStaticParams() {
  return (await getAllProducts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};
  const title = `${product.brand.name} ${product.name}`;
  const url = `/product/${product.slug}`;
  const image = { url: product.images[0].url, alt: product.images[0].alt };
  const description = `${product.shortDescription} Buy the ${title} for ${formatPrice(getFinalPrice(product))} at NEXORA with Cash on Delivery and 7-day returns.`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { ...OPEN_GRAPH_DEFAULTS, title, description, url, images: [image] },
    twitter: { card: "summary_large_image", images: [image] },
  };
}

// /product/auralyn-studio-anc-wireless-headphones etc.
// Next.js 16 tip: the page is NOT async. The part that reads the address (params)
// sits inside <Suspense>, so opening a product can start instantly.
export default function ProductPage({ params }) {
  return (
    <Container className="py-8 md:py-12">
      <Suspense fallback={<ProductPageSkeleton />}>
        <ProductDetails params={params} />
      </Suspense>
    </Container>
  );
}

async function ProductDetails({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const discount = getDiscountPercent(product);
  const related = await getRelatedProducts(product);

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: product.category.name, href: `/category/${product.category.slug}` },
    { label: product.name },
  ];

  return (
    <>
      <JsonLd data={[productJsonLd(product), breadcrumbJsonLd(breadcrumbs, `/product/${product.slug}`)]} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="mt-6 grid gap-8 lg:grid-cols-[55fr_45fr] lg:gap-14">
        <ProductGallery images={product.images} badge={discount > 0 ? <Badge>-{discount}%</Badge> : null} />
        <ProductInfo product={product} />
      </div>

      <ProductTabs description={product.description} highlights={product.highlights} specs={product.specs} />

      <ProductFaq product={product} />

      {related.length > 0 && (
        <section className="mt-16 md:mt-20">
          <SectionHeading title="You may also like" href={`/category/${product.category.slug}`} />
          <ProductGrid products={related} />
        </section>
      )}
    </>
  );
}
