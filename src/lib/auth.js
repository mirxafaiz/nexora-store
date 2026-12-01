import "server-only";
import { createClient } from "@/lib/supabase/server";

// "Data Access Layer": the only place the server checks who is logged in.
// Reads cookies, so call it only inside <Suspense> or in server actions.

// Returns { id, email } or null when nobody is logged in.
export async function getCurrentUser() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims) return null;
  return { id: claims.sub, email: claims.email };
}

// The user's row from the profiles table (name, phone, role).
export async function getProfile() {
  const user = await getCurrentUser();
  if (!user) return null;
  const supabase = await createClient();
  const { data } = await supabase.from("profiles").select("full_name, phone, role").eq("id", user.id).single();
  return { ...user, fullName: data?.full_name ?? "", phone: data?.phone ?? "", role: data?.role ?? "customer" };
}

// Only allow redirects to pages on this site (stops "?next=https://evil.com" tricks).
export function safeNext(next, fallback = "/account") {
  return typeof next === "string" && next.startsWith("/") && !next.startsWith("//") ? next : fallback;
}
