import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getProfile } from "@/lib/auth";
import { isUuid } from "@/lib/validation";

// Data for the admin dashboard. Unlike lib/products.js this is never cached:
// admins must always see the latest numbers, including hidden products.
// The database rules (RLS) check for "admin" again, so this is double protection.

// Use at the top of every admin page section.
// Logged out → login page. Logged in but not an admin → their account page.
export async function requireAdmin(next = "/admin") {
  const profile = await getProfile();
  if (!profile) redirect(`/login?next=${encodeURIComponent(next)}`);
  if (profile.role !== "admin") redirect("/account");
  return profile;
}

// Same check for server actions, which must return a message instead of redirecting.
export async function isAdmin() {
  const profile = await getProfile();
  return profile?.role === "admin";
}

const firstImage = (images) => [...(images ?? [])].sort((a, b) => a.sort_order - b.sort_order)[0]?.url ?? null;

// Dashboard: all orders, product stock and the number of customers.
export async function getDashboardData() {
  const supabase = await createClient();
  const [orders, products, customers] = await Promise.all([
    supabase
      .from("orders")
      .select("id, order_number, status, total, created_at, shipping_name")
      .order("created_at", { ascending: false }),
    supabase.from("products").select("id, name, stock_quantity, is_active, product_images(url, sort_order)").order("stock_quantity"),
    supabase.from("profiles").select("id", { count: "exact", head: true }).eq("role", "customer"),
  ]);
  const error = orders.error ?? products.error ?? customers.error;
  if (error) throw new Error("Could not load the dashboard.");

  return {
    orders: orders.data,
    products: products.data.map((p) => ({ ...p, image: firstImage(p.product_images) })),
    customerCount: customers.count ?? 0,
  };
}

// Products list (hidden ones too), newest first.
export async function getAdminProducts() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select(
      "id, name, slug, price, discount_price, stock_quantity, is_featured, is_active, category:categories(name), brand:brands(name), product_images(url, sort_order)",
    )
    .order("created_at", { ascending: false });
  if (error) throw new Error("Could not load products.");
  return data.map((p) => ({ ...p, image: firstImage(p.product_images) }));
}

// One product with everything the edit form needs. null if not found.
export async function getAdminProduct(id) {
  if (!isUuid(id)) return null;
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("*, product_images(url, alt_text, sort_order)")
    .eq("id", id)
    .maybeSingle();
  return data;
}

// Brands and categories for the dropdowns in the product form.
export async function getProductOptions() {
  const supabase = await createClient();
  const [categories, brands] = await Promise.all([
    supabase.from("categories").select("id, name").order("sort_order"),
    supabase.from("brands").select("id, name").order("name"),
  ]);
  if (categories.error || brands.error) throw new Error("Could not load brands and categories.");
  return { categories: categories.data, brands: brands.data };
}

// Messages sent from the Contact page, newest first.
export async function getAdminMessages() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("contact_messages")
    .select("id, name, email, subject, message, created_at")
    .order("created_at", { ascending: false })
    .limit(200);
  if (error) throw new Error("Could not load messages.");
  return data;
}

// All orders with their items, newest first.
export async function getAdminOrders() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("orders")
    .select(
      "id, order_number, status, subtotal, shipping_fee, total, shipping_name, shipping_phone, shipping_address, shipping_city, shipping_postal_code, notes, created_at, order_items(id, product_name, product_image, unit_price, quantity, line_total)",
    )
    .order("created_at", { ascending: false })
    .limit(500);
  if (error) throw new Error("Could not load orders.");
  return data;
}
