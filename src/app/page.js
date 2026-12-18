import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductGrid from "@/components/product/ProductGrid";
import HeroSlider from "@/components/home/HeroSlider";
import CategoryGrid from "@/components/home/CategoryGrid";
import PromoBanner from "@/components/home/PromoBanner";
import ProductShowcase from "@/components/home/ProductShowcase";
import TrustStrip from "@/components/home/TrustStrip";
import BrandStrip from "@/components/home/BrandStrip";
import { heroSlides } from "@/data/heroSlides";
import {
  getAllBrands,
  getAllCategories,
  getBestSellers,
  getFeaturedProducts,
  getNewestProducts,
  getProductsByCategory,
} from "@/lib/products";
import { getDiscountPercent } from "@/lib/format";
import { unsplash } from "@/lib/images";
import JsonLd from "@/components/seo/JsonLd";
import { organizationJsonLd, websiteJsonLd } from "@/lib/jsonld";

export const metadata = {
  alternates: { canonical: "/" },
};

// NEXORA home page (docs/PROJECT_REQUIREMENTS.md, section 4.2).
export default async function HomePage() {
  // Load everything the page needs at the same time (Promise.all = "wait for all of these").
  const [categories, featured, newest, bestSellers, brands, gaming] = await Promise.all([
    getAllCategories(),
    getFeaturedProducts(),
    getNewestProducts(8),
    getBestSellers(8),
    getAllBrands(),
    getProductsByCategory("gaming-gear"),
  ]);
  // Biggest real discount in Gaming Gear, so the promo banner never over-promises.
  const gamingDeal = Math.max(...gaming.map(getDiscountPercent));

  return (
    <Container className="space-y-12 py-6 md:space-y-20 md:py-8">
      <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      {/* Every page needs one main heading (for screen readers and Google).
          The slider already shows big titles, so this one is hidden on screen. */}
      <h1 className="sr-only">NEXORA: shop audio, wearables, chargers, gaming gear and smart home gadgets online</h1>
      <HeroSlider slides={heroSlides} />

      <TrustStrip />

      <CategoryGrid categories={categories} />

      <section>
        <SectionHeading title="Featured Products" href="/shop" />
        <ProductGrid products={featured.slice(0, 4)} />
      </section>

      <PromoBanner
        eyebrow="Gaming Week"
        bigText={`${gamingDeal}% OFF`}
        headline={`Save up to ${gamingDeal}% on Nyxon gaming gear`}
        text="Ultralight mice, surround headsets and RGB mouse pads, while stocks last."
        cta={{ label: "Shop Gaming", href: "/category/gaming-gear" }}
        image={{
          url: unsplash("1771444700533-ff7aa34d29fe", 1400),
          alt: "Black honeycomb gaming mouse with blue lighting",
        }}
      />

      <ProductShowcase
        tabs={[
          { label: "New Arrivals", products: newest },
          { label: "Best Sellers", products: bestSellers },
        ]}
      />

      <BrandStrip brands={brands} />
    </Container>
  );
}
