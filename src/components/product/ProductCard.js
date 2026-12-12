import Image from "next/image";
import Link from "next/link";
import Badge from "@/components/ui/Badge";
import PriceTag from "@/components/ui/PriceTag";
import RatingStars from "@/components/ui/RatingStars";
import ProductCardActions from "./ProductCardActions";
import { getDiscountPercent, getStockStatus } from "@/lib/format";

// The most-used component on the site (docs/DESIGN_SYSTEM.md, section 6.7).
// The product name's link is stretched over the whole card (the "after:" classes),
// so the entire card is clickable. ProductCardActions puts the heart and
// Add-to-Cart buttons on top of the photo.
export default function ProductCard({ product, imageSizes }) {
  const image = product.images[0];
  const discount = getDiscountPercent(product);
  const stock = getStockStatus(product.stockQuantity);

  return (
    <article className="group relative">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-alabaster">
        <Image
          src={image.url}
          alt={image.alt}
          fill
          sizes={imageSizes ?? "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"}
          className={`object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none ${
            stock.inStock ? "" : "opacity-60"
          }`}
        />

        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {discount > 0 && <Badge>-{discount}%</Badge>}
          {!stock.inStock && <Badge variant="dark">Out of stock</Badge>}
          {/* Urgency in words, not just colour: "Only 3 left" */}
          {stock.low && <Badge variant="light">{stock.label}</Badge>}
        </div>

        <ProductCardActions product={product} />
      </div>

      <div className="mt-4 space-y-1.5">
        <p className="text-xs font-semibold uppercase tracking-widest text-ship-gray">
          {product.brand?.name}
        </p>
        <h3 className="line-clamp-2 min-h-[2.5em] text-[15px] font-semibold leading-tight md:text-base">
          <Link
            href={`/product/${product.slug}`}
            className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-brand/60"
          >
            {product.name}
          </Link>
        </h3>
        <RatingStars rating={product.rating} reviewCount={product.reviewCount} />
        <PriceTag price={product.price} discountPrice={product.discountPrice} />
        {stock.low && <p className="text-xs font-semibold text-brand">{stock.label}</p>}
      </div>
    </article>
  );
}
