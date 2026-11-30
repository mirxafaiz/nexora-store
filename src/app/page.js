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

// NEXORA home page (docs/PROJECT_REQUIREMENTS.md, section 4.2).
export default function HomePage() {
  // Biggest real discount in Gaming Gear, so the promo banner never over-promises.
  const gamingDeal = Math.max(...getProductsByCategory("gaming-gear").map(getDiscountPercent));

  return (
    <Container className="space-y-12 py-6 md:space-y-20 md:py-8">
      <HeroSlider slides={heroSlides} />

      <TrustStrip />

      <CategoryGrid categories={getAllCategories()} />

      <section>
        <SectionHeading title="Featured Products" href="/shop" />
        <ProductGrid products={getFeaturedProducts().slice(0, 4)} />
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
          { label: "New Arrivals", products: getNewestProducts(8) },
          { label: "Best Sellers", products: getBestSellers(8) },
        ]}
      />

      <BrandStrip brands={getAllBrands()} />
    </Container>
  );
}
