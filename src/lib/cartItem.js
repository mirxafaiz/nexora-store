import { getFinalPrice } from "@/lib/format";

// Turns a full product into the small "snapshot" we save in the cart/wishlist.
// We keep only what the Cart page needs to show, so it works without loading all products.
// Prices are checked again on the server at checkout (Step 8), so nobody can fake them.
export function toCartItem(product) {
  return {
    slug: product.slug,
    name: product.name,
    brand: product.brand?.name ?? "",
    image: product.images[0],
    price: getFinalPrice(product), // price the customer pays
    originalPrice: product.price,
    stockQuantity: product.stockQuantity,
  };
}
