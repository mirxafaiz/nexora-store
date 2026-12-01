import Container from "@/components/ui/Container";
import AccountNav from "@/components/account/AccountNav";

// Shared frame for /account pages: menu on the left, page on the right.
// (Logged-out visitors never get here: proxy.js sends them to /login.)
export default function AccountLayout({ children }) {
  return (
    <Container className="py-8 md:py-12">
      <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
        {/* min-w-0 stops the swipeable menu from stretching the page wider than a phone screen */}
        <aside className="min-w-0 lg:sticky lg:top-24 lg:h-fit">
          <p className="mb-4 hidden text-xs font-semibold uppercase tracking-widest text-ship-gray lg:block">My Account</p>
          <AccountNav />
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </Container>
  );
}
