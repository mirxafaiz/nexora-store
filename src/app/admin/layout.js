import { Suspense } from "react";
import Container from "@/components/ui/Container";
import AdminNav from "@/components/admin/AdminNav";
import AdminNavLinks from "@/components/admin/AdminNavLinks";

// Admin pages should never appear in Google.
export const metadata = { robots: { index: false, follow: false } };

// Shared frame for /admin pages: dark menu on the left, page on the right.
// The admin check happens inside each page (requireAdmin in lib/admin.js), because
// Next.js doesn't re-run layouts when you move between pages.
export default function AdminLayout({ children }) {
  return (
    <Container className="py-8 md:py-12">
      <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
        {/* min-w-0 stops the swipeable menu from stretching the page wider than a phone screen */}
        <aside className="glow-panel min-w-0 rounded-3xl p-3 lg:sticky lg:top-24 lg:h-fit lg:p-4">
          <p className="mb-4 hidden px-4 pt-2 font-display text-sm font-bold tracking-widest text-white lg:block">
            NEXORA <span className="text-brand">ADMIN</span>
          </p>
          {/* With cacheComponents on, reading the URL (AdminNav) must be inside Suspense.
              Until it is ready, the same links show without highlighting. */}
          <Suspense fallback={<AdminNavLinks pathname={null} />}>
            <AdminNav />
          </Suspense>
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </Container>
  );
}
