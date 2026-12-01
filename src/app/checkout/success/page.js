import { Suspense } from "react";
import { CircleCheck } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import OrderCard from "@/components/account/OrderCard";
import { getMyOrder } from "@/lib/orders";
import { formatOrderNumber } from "@/lib/format";

export const metadata = { title: "Order Confirmed" };

async function Confirmation({ searchParams }) {
  const { order: orderId } = await searchParams;
  const order = await getMyOrder(orderId);

  if (!order) {
    return (
      <div className="rounded-3xl bg-alabaster px-6 py-16 text-center">
        <h1 className="text-2xl font-bold">Order not found</h1>
        <p className="mt-2 text-ship-gray">You can find all your orders in your account.</p>
        <Button href="/account/orders" className="mt-6">
          My Orders
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <section className="glow-panel rounded-3xl px-6 py-12 text-center text-white md:px-12">
        <CircleCheck size={56} strokeWidth={1.5} className="mx-auto text-brand" aria-hidden="true" />
        <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-brand">Order confirmed</p>
        <h1 className="mt-3 font-display text-[32px] font-bold leading-tight md:text-[44px]">Thank you!</h1>
        <p className="mx-auto mt-4 max-w-md text-white/70">
          Your order <span className="font-display font-bold text-white">{formatOrderNumber(order.order_number)}</span> has been
          placed. Please keep cash ready for the delivery to {order.shipping_city}.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/account/orders" variant="light">
            View My Orders
          </Button>
          <Button href="/shop" withArrow>
            Continue Shopping
          </Button>
        </div>
      </section>

      <div className="mt-8">
        <OrderCard order={order} />
      </div>
    </div>
  );
}

// /checkout/success?order=<id>
export default function SuccessPage({ searchParams }) {
  return (
    <Container className="py-8 md:py-12">
      <Suspense fallback={<div className="mx-auto h-96 max-w-3xl animate-pulse rounded-3xl bg-alabaster" aria-hidden="true" />}>
        <Confirmation searchParams={searchParams} />
      </Suspense>
    </Container>
  );
}
