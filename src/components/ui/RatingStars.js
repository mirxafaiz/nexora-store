import { Star } from "lucide-react";

// Shows "★ 4.8 (412)" as in docs/BRAND_GUIDELINES.md.
export default function RatingStars({ rating, reviewCount, className = "" }) {
  return (
    <p
      className={`flex items-center gap-1 text-xs font-medium text-ship-gray ${className}`}
      aria-label={`Rated ${rating} out of 5 from ${reviewCount} reviews`}
    >
      <Star size={14} className="fill-brand text-brand" aria-hidden="true" />
      <span className="font-semibold text-ink">{rating.toFixed(1)}</span>
      <span>({reviewCount})</span>
    </p>
  );
}
