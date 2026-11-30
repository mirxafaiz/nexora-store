"use client";

import { usePathname } from "next/navigation";
import NavLinkList from "./NavLinkList";

// Reads the current URL in the browser so the active link can be highlighted.
export default function DesktopNav() {
  const pathname = usePathname();
  return <NavLinkList pathname={pathname} />;
}
