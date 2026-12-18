import Link from "next/link";
import { Check, CircleExclamationPoint, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import PriceTag from "@/components/ui/PriceTag";
import RatingStars from "@/components/ui/RatingStars";
import PurchaseBox from "./PurchaseBox";
import { formatPrice, getStockStatus } from "@/lib/format";

// Right-hand column of the product page: brand, name, rating, price, stock, highlights.
export default function ProductInfo({ product }) {
  const stock = getStockStatus(product.stockQuantity);
  const saving = product.discountPrice ? product.price - product.discountPrice : 0;

  return (
    <div>
      <Link
        href={`/shop?brand=${product.brand.slug}`}
        className="text-xs font-semibold uppercase tracking-widest text-ship-gray hover:text-brand"
      >
        {product.brand.name}
      </Link>
      <h1 className="mt-2 text-[28px] font-bold leading-tight md:text-[36px]">{product.name}</h1>
      <RatingStars rating={product.rating} reviewCount={product.reviewCount} className="mt-3 text-sm" />

      <div className="mt-6">
        <PriceTag price={product.price} discountPrice={product.discountPrice} size="lg" />
        {saving > 0 && (
          <p className="mt-1 text-sm font-semibold text-brand">You save {formatPrice(saving)}</p>
        )}
      </div>

      <p
        className={`mt-4 flex items-center gap-2 text-sm font-semibold ${
          stock.inStock && !stock.low ? "text-ink" : "text-brand"
        }`}
      >
        {stock.inStock ? (
          <Check size={16} strokeWidth={2.5} aria-hidden="true" />
        ) : (
          <CircleExclamationPoint size={16} strokeWidth={2} aria-hidden="true" />
        )}
        {stock.label}
      </p>

      <p className="mt-6 leading-relaxed text-ship-gray">{product.shortDescription}</p>

      <ul className="mt-6 space-y-2.5">
        {product.highlights.map((h) => (
          <li key={h} className="flex items-start gap-3 text-sm">
            <Check size={16} strokeWidth={2.5} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
            {h}
          </li>
        ))}
      </ul>

      <PurchaseBox product={product} />

      <ul className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
        {[
          { icon: Truck, text: "Free delivery over Rs 5,000" },
          { icon: RotateCcw, text: "7-day easy returns" },
          { icon: ShieldCheck, text: "1-year warranty" },
        ].map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-center gap-3 rounded-xl bg-alabaster px-4 py-3 text-xs font-semibold">
            <Icon size={18} strokeWidth={1.75} className="shrink-0 text-brand" aria-hidden="true" />
            {text}
          </li>
        ))}
      </ul>
      <Link
        href="/shipping-returns"
        className="mt-3 inline-block text-sm font-semibold text-ship-gray underline-offset-4 hover:text-brand hover:underline"
      >
        Delivery, returns and warranty details
      </Link>
    </div>
  );
}
