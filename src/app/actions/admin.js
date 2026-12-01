"use server";

import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isAdmin } from "@/lib/admin";
import { parseProductForm, slugify } from "@/lib/productForm";
import { isUuid } from "@/lib/validation";
import { ORDER_STATUSES } from "@/lib/orderStatus";

// Admin-only actions. Each one checks for an admin first, and the database
// checks again (see supabase/admin.sql), so customers can never use them.
// After a change we clear the "catalog" cache (updateTag) so the shop shows it at once.

const NOT_ADMIN = "Only admins can do this. Please log in with an admin account.";

// Changes on every submit so the form re-shows the values that were sent.
const nonce = () => crypto.randomUUID();

// "test-buds", then "test-buds-2", "test-buds-3"… if the name is already used.
async function uniqueSlug(supabase, base) {
  const slug = base || "product";
  const { data } = await supabase.from("products").select("slug").like("slug", `${slug}%`);
  const taken = new Set((data ?? []).map((r) => r.slug));
  if (!taken.has(slug)) return slug;
  let n = 2;
  while (taken.has(`${slug}-${n}`)) n++;
  return `${slug}-${n}`;
}

// Add a new product (no id) or update an existing one (with id).
export async function saveProduct(prevState, formData) {
  if (!(await isAdmin())) return { message: NOT_ADMIN, nonce: nonce() };

  const id = String(formData.get("id") ?? "");
  if (id && !isUuid(id)) return { message: "Unknown product.", nonce: nonce() };

  const { values, errors, product, images } = parseProductForm(formData);
  if (Object.keys(errors).length) {
    return { message: "Please fix the highlighted fields.", errors, values, nonce: nonce() };
  }

  const supabase = await createClient();
  // The web address (slug) is made once, when the product is created, so old links keep working.
  if (!id) product.slug = await uniqueSlug(supabase, slugify(values.name));

  const { error } = await supabase.rpc("admin_save_product", {
    p_id: id || null,
    p_product: product,
    p_images: images,
  });
  if (error) return { message: "Could not save the product. Please try again.", values, nonce: nonce() };

  updateTag("catalog");
  redirect(`/admin/products?saved=${id ? "updated" : "created"}`);
}

// Delete a product for good. Past orders keep the product's name and price.
export async function deleteProduct(prevState, formData) {
  if (!(await isAdmin())) return { message: NOT_ADMIN };

  const id = String(formData.get("id") ?? "");
  if (!isUuid(id)) return { message: "Unknown product." };

  const supabase = await createClient();
  const { data, error } = await supabase.from("products").delete().eq("id", id).select("id");
  if (error || data.length === 0) return { message: "Could not delete this product." };

  updateTag("catalog");
  refresh();
  return { success: true };
}

// Delete a message from the Contact page (after it has been answered).
export async function deleteMessage(prevState, formData) {
  if (!(await isAdmin())) return { message: NOT_ADMIN };

  const id = String(formData.get("id") ?? "");
  if (!isUuid(id)) return { message: "Unknown message." };

  const supabase = await createClient();
  const { data, error } = await supabase.from("contact_messages").delete().eq("id", id).select("id");
  if (error || data.length === 0) return { message: "Could not delete this message." };

  refresh();
  return { success: true };
}

// Change an order's status. Cancelling puts the items back in stock (done in the database).
export async function updateOrderStatus(prevState, formData) {
  if (!(await isAdmin())) return { message: NOT_ADMIN, nonce: nonce() };

  const orderId = String(formData.get("orderId") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!isUuid(orderId) || !ORDER_STATUSES.includes(status)) return { message: "Choose a valid status.", nonce: nonce() };

  const supabase = await createClient();
  const { error } = await supabase.rpc("admin_update_order_status", { p_order_id: orderId, p_status: status });
  if (error) {
    // Our own friendly rules from admin.sql, e.g. "Cancelled orders cannot be changed".
    const known = /cannot be (changed|cancelled)/.test(error.message);
    return { message: known ? `${error.message}.` : "Could not update the order. Please try again.", nonce: nonce() };
  }

  if (status === "cancelled") updateTag("catalog"); // stock changed
  refresh();
  return { success: "Status updated.", nonce: nonce() };
}
