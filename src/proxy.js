import { updateSession } from "@/lib/supabase/proxy";

// Runs before every page request (Next.js 16 "Proxy", formerly "Middleware").
// It keeps the Supabase login fresh and protects the account and checkout pages.
export async function proxy(request) {
  return updateSession(request);
}

export const config = {
  // Every page, but not Next.js internals or image/static files.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
