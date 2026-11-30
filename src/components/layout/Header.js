import { Suspense } from "react";
import Container from "@/components/ui/Container";
import Logo from "./Logo";
import DesktopNav from "./DesktopNav";
import NavLinkList from "./NavLinkList";
import HeaderActions from "./HeaderActions";
import MobileMenu from "./MobileMenu";

// Main header: nav links left, logo centre, icons right (as in the reference).
// On phones/tablets: menu button left, logo centre, search + cart right.
export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-white/95 backdrop-blur">
      <Container className="grid h-16 grid-cols-[1fr_auto_1fr] items-center lg:h-[72px]">
        <div className="flex items-center">
          <div className="lg:hidden">
            <MobileMenu />
          </div>
          <nav aria-label="Main" className="hidden lg:block">
            {/* With cacheComponents on, reading the URL (DesktopNav) must be inside
                Suspense. Until it is ready, the same links show without highlighting. */}
            <Suspense fallback={<NavLinkList pathname={null} />}>
              <DesktopNav />
            </Suspense>
          </nav>
        </div>

        <Logo />

        <HeaderActions />
      </Container>
    </header>
  );
}
