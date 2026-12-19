"use server";

import { updateTag } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/auth";

const PHONE = /^\+?[0-9][0-9\s-]{9,15}$/;

// Places an order. The browser only sends WHICH products and HOW MANY;
// the database function place_order() looks up the real prices and stock,
// so prices can't be faked from the browser.
export async function placeOrder(prevState, formData) {
  const user = await getCurrentUser();
  if (!user) return { message: "Your session expired. Please log in again." };

  const shipping = {
    name: String(formData.get("name") ?? "").trim(),
    phone: String(formData.get("phone") ?? "").trim(),
    address: String(formData.get("address") ?? "").trim(),
    city: String(formData.get("city") ?? "").trim(),
    postal_code: String(formData.get("postalCode") ?? "").trim(),
    notes: String(formData.get("notes") ?? "").trim().slice(0, 300),
  };

  const errors = {};
  if (shipping.name.length < 2 || shipping.name.length > 80) errors.name = "Enter the receiver's full name.";
  if (!PHONE.test(shipping.phone)) errors.phone = "Enter a valid phone number, e.g. +92 300 1234567.";
  if (shipping.address.length < 6 || shipping.address.length > 300) errors.address = "Enter the full delivery address.";
  if (shipping.city.length < 2 || shipping.city.length > 80) errors.city = "Enter your city.";
  if (shipping.postal_code && !/^[0-9]{4,6}$/.test(shipping.postal_code)) errors.postalCode = "Postal code should be 4–6 digits.";

  // Cart items sent from the browser: [{ slug, quantity }]
  let items = [];
  try {
    items = JSON.parse(String(formData.get("items") ?? "[]"));
  } catch {}
  items = Array.isArray(items)
    ? items
        .filter((i) => typeof i?.slug === "string" && Number.isInteger(i?.quantity) && i.quantity > 0 && i.quantity <= 99)
        .slice(0, 50)
    : [];
  if (items.length === 0) return { message: "Your cart is empty." };
  if (Object.keys(errors).length) return { errors, values: shipping };

  const supabase = await createClient();

  // Turn product slugs into database IDs (always fresh from the database, not the cache).
  const { data: rows, error: lookupError } = await supabase
    .from("products")
    .select("id, slug")
    .in("slug", items.map((i) => i.slug));
  if (lookupError) return { message: "Could not check your cart. Please try again.", values: shipping };

  const idBySlug = Object.fromEntries(rows.map((r) => [r.slug, r.id]));
  if (items.some((i) => !idBySlug[i.slug])) {
    return { message: "Some items in your cart are no longer available. Please review your cart.", values: shipping };
  }

  const { data: orderId, error } = await supabase.rpc("place_order", {
    p_items: items.map((i) => ({ product_id: idBySlug[i.slug], quantity: i.quantity })),
    p_shipping: shipping,
  });

  if (error) {
    const stock = error.message.match(/Not enough stock for (.+)/);
    return {
      message: stock
        ? `Sorry, there isn't enough stock left for ${stock[1]}. Please lower the quantity in your cart.`
        : /Too many/.test(error.message)
          ? "You've placed several orders in the last hour. Please try again later."
          : "We couldn't place your order. Please try again.",
      values: shipping,
    };
  }

  // Stock changed, so refresh the cached product catalog.
  updateTag("catalog");
  return { orderId };
}
