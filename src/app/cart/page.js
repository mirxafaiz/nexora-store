import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import CartView from "@/components/cart/CartView";

export const metadata = { title: "Your Cart" };

// /cart. The cart lives in the browser, so the list itself is a client component (CartView).
export default function CartPage() {
  return (
    <Container className="py-8 md:py-12">
      <PageHeader breadcrumbs={[{ label: "Home", href: "/" }, { label: "Cart" }]} title="Your Cart" />
      <CartView />
    </Container>
  );
}
