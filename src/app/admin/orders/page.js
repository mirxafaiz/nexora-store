import { Suspense } from "react";
import Link from "next/link";
import AdminHeading from "@/components/admin/AdminHeading";
import AdminSkeleton from "@/components/admin/AdminSkeleton";
import AdminOrderCard from "@/components/admin/AdminOrderCard";
import { getAdminOrders, requireAdmin } from "@/lib/admin";
import { ORDER_STATUSES } from "@/lib/orderStatus";

export const metadata = { title: "Orders · Admin" };

// Reads the login cookie and ?status= from the address, so it sits inside <Suspense>.
async function OrderList({ searchParams }) {
  await requireAdmin("/admin/orders");
  const { status } = await searchParams;
  const active = ORDER_STATUSES.includes(status) ? status : "all";

  const orders = await getAdminOrders();
  const shown = active === "all" ? orders : orders.filter((o) => o.status === active);
  const tabs = [
    { key: "all", label: "All", count: orders.length },
    ...ORDER_STATUSES.map((s) => ({ key: s, label: s, count: orders.filter((o) => o.status === s).length })),
  ];

  return (
    <>
      {/* Status filter: each tab is just a link that changes ?status= */}
      <nav aria-label="Filter orders by status" className="mb-6 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
        {tabs.map((tab) => {
          const isActive = tab.key === active;
          return (
            <Link
              key={tab.key}
              href={tab.key === "all" ? "/admin/orders" : `/admin/orders?status=${tab.key}`}
              aria-current={isActive ? "page" : undefined}
              className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold capitalize transition-colors ${
                isActive ? "bg-ink text-white" : "border border-ink/10 text-ship-gray hover:border-ink hover:text-ink"
              }`}
            >
              {tab.label}
              <span className={`rounded-full px-2 text-xs ${isActive ? "bg-white/15" : "bg-alabaster"}`}>{tab.count}</span>
            </Link>
          );
        })}
      </nav>

      {shown.length === 0 ? (
        <p className="rounded-2xl bg-alabaster px-6 py-12 text-center text-sm text-ship-gray">No {active === "all" ? "" : `${active} `}orders.</p>
      ) : (
        <div className="space-y-4">
          {shown.map((order) => (
            <AdminOrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </>
  );
}

export default function AdminOrdersPage({ searchParams }) {
  return (
    <>
      <AdminHeading title="Orders" text="Move orders along as you pack, ship and deliver them. Cancelling puts items back in stock." />
      <Suspense fallback={<AdminSkeleton rows={4} />}>
        <OrderList searchParams={searchParams} />
      </Suspense>
    </>
  );
}
