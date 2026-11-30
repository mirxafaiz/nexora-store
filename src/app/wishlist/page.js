import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import WishlistView from "@/components/cart/WishlistView";

export const metadata = { title: "Wishlist" };

// /wishlist: products saved with the ♡ button.
export default function WishlistPage() {
  return (
    <Container className="py-8 md:py-12">
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Wishlist" }]}
        title="Your Wishlist"
        text="Products you've saved for later."
      />
      <WishlistView />
    </Container>
  );
}
