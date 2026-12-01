import "server-only";
import { createClient } from "@/lib/supabase/server";

// Orders of the logged-in user. Row Level Security in the database makes sure
// a user can only ever read their own orders, even if this code had a bug.
const ORDER_FIELDS =
  "id, order_number, status, subtotal, shipping_fee, total, payment_method, shipping_name, shipping_phone, shipping_address, shipping_city, shipping_postal_code, notes, created_at, order_items(id, product_name, product_image, unit_price, quantity, line_total)";

export async function getMyOrders() {
  const supabase = await createClient();
  const { data, error } = await supabase.from("orders").select(ORDER_FIELDS).order("created_at", { ascending: false });
  if (error) throw new Error("Could not load your orders.");
  return data;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function getMyOrder(id) {
  if (!UUID.test(id ?? "")) return null;
  const supabase = await createClient();
  const { data } = await supabase.from("orders").select(ORDER_FIELDS).eq("id", id).maybeSingle();
  return data;
}
