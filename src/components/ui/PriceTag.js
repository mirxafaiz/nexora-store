import { formatPrice } from "@/lib/format";

// Final price in bold + old price struck through when there is a discount.
export default function PriceTag({ price, discountPrice, size = "md" }) {
  const finalPrice = discountPrice ?? price;
  const big = size === "lg";

  return (
    <p className="flex flex-wrap items-baseline gap-x-2">
      <span className={`font-bold text-ink ${big ? "text-2xl md:text-3xl" : "text-base md:text-lg"}`}>
        {formatPrice(finalPrice)}
      </span>
      {discountPrice && (
        <span className={`text-ship-gray line-through ${big ? "text-base" : "text-sm"}`}>
          <span className="sr-only">Original price: </span>
          {formatPrice(price)}
        </span>
      )}
    </p>
  );
}
