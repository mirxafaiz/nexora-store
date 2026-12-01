import { Suspense } from "react";
import { Package } from "lucide-react";
import Button from "@/components/ui/Button";
import OrderCard from "@/components/account/OrderCard";
import { getMyOrders } from "@/lib/orders";

export const metadata = { title: "My Orders" };

async function OrdersSection() {
  const orders = await getMyOrders();

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-3xl bg-alabaster px-6 py-16 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-white text-brand shadow-sm">
          <Package size={28} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h2 className="mt-5 text-xl font-bold">No orders yet</h2>
        <p className="mt-2 text-sm text-ship-gray">When you place an order, it will show up here.</p>
        <Button href="/shop" withArrow className="mt-6">
          Start Shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}
    </div>
  );
}

export default function OrdersPage() {
  return (
    <>
      <h1 className="text-[28px] font-bold leading-tight md:text-[36px]">My Orders</h1>
      <p className="mt-2 mb-8 text-ship-gray">Track the status of everything you&apos;ve ordered.</p>
      <Suspense
        fallback={
          <div className="space-y-6" aria-hidden="true">
            {[0, 1].map((i) => (
              <div key={i} className="h-56 animate-pulse rounded-2xl bg-alabaster" />
            ))}
          </div>
        }
      >
        <OrdersSection />
      </Suspense>
    </>
  );
}
