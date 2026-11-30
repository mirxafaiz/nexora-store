// Delivery rules (docs/PROJECT_REQUIREMENTS.md, section 4.5).
// The database's place_order() function in Step 7 uses the same numbers.
export const FREE_SHIPPING_THRESHOLD = 5000;
export const SHIPPING_FEE = 250;

export function getShippingFee(subtotal) {
  if (subtotal === 0) return 0;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
}
