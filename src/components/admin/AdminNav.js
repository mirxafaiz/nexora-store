"use client";

import { usePathname } from "next/navigation";
import AdminNavLinks from "./AdminNavLinks";

// Reads the current URL in the browser so the active admin link can be highlighted.
// Must sit inside <Suspense> (see app/admin/layout.js), same as DesktopNav in the header.
export default function AdminNav() {
  const pathname = usePathname();
  return <AdminNavLinks pathname={pathname} />;
}
