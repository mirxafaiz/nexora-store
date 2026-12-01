import { Suspense } from "react";
import { redirect } from "next/navigation";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import { getProfile } from "@/lib/auth";

export const metadata = { title: "Checkout" };

// Reads the login cookie (to pre-fill name and phone), so it sits inside <Suspense>.
async function CheckoutContent() {
  const profile = await getProfile();
  if (!profile) redirect("/login?next=/checkout");
  return <CheckoutForm profile={profile} />;
}

export default function CheckoutPage() {
  return (
    <Container className="py-8 md:py-12">
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Cart", href: "/cart" }, { label: "Checkout" }]}
        title="Checkout"
      />
      <Suspense fallback={<div className="h-96 animate-pulse rounded-3xl bg-alabaster" aria-hidden="true" />}>
        <CheckoutContent />
      </Suspense>
    </Container>
  );
}
