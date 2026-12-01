// Small helpers for showing numbers the NEXORA way (see docs/BRAND_GUIDELINES.md).

const pkr = new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 });

// 12499 → "Rs 12,499"
export function formatPrice(amount) {
  return `Rs ${pkr.format(amount)}`;
}

// The price the customer actually pays.
export function getFinalPrice(product) {
  return product.discountPrice ?? product.price;
}

// 109999 & 99999 → 9 (percent). Returns 0 when there is no discount.
export function getDiscountPercent(product) {
  if (!product.discountPrice) return 0;
  return Math.round(((product.price - product.discountPrice) / product.price) * 100);
}

// "In stock" / "Only 3 left" / "Out of stock"
export function getStockStatus(stockQuantity) {
  if (stockQuantity <= 0) return { label: "Out of stock", inStock: false, low: false };
  if (stockQuantity <= 5) return { label: `Only ${stockQuantity} left`, inStock: true, low: true };
  return { label: "In stock", inStock: true, low: false };
}

// "2026-12-01T10:00:00Z" → "1 Dec 2026"
export function formatDate(value) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(new Date(value));
}

// 1001 → "NX-1001"
export function formatOrderNumber(number) {
  return `NX-${number}`;
}
