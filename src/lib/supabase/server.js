import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "./config";

// Supabase connection for SERVER code that needs to know who is logged in
// (account page, checkout, orders). Uses the login cookies of the current visitor,
// so never use it inside "use cache".
// Pattern from Supabase's official Next.js guide.
export async function createClient() {
  // Tells Next.js this code belongs to a live visitor request (it uses their login
  // and the current time), so it is never prepared in advance.
  await connection();
  const cookieStore = await cookies();

  return createServerClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Called from a Server Component, where cookies can't be changed.
          // Safe to ignore: proxy.js (Step 8) refreshes login sessions.
        }
      },
    },
  });
}
