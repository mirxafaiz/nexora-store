import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Package, ReceiptText, Users, Wallet } from "lucide-react";
import AdminHeading from "@/components/admin/AdminHeading";
import StatCard from "@/components/admin/StatCard";
import AdminSkeleton from "@/components/admin/AdminSkeleton";
import OrderStatusBadge from "@/components/account/OrderStatusBadge";
import { getDashboardData, requireAdmin } from "@/lib/admin";
import { formatDate, formatOrderNumber, formatPrice } from "@/lib/format";

export const metadata = { title: "Admin Dashboard" };

const LOW_STOCK = 5;

// Reads the login cookie and live data, so it sits inside <Suspense>.
async function Dashboard() {
  await requireAdmin("/admin");
  const { orders, products, customerCount } = await getDashboardData();

  const counted = orders.filter((o) => o.status !== "cancelled");
  const revenue = counted.reduce((sum, o) => sum + o.total, 0);
  const pending = orders.filter((o) => o.status === "pending").length;
  const live = products.filter((p) => p.is_active).length;
  const lowStock = products.filter((p) => p.stock_quantity <= LOW_STOCK).slice(0, 6);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard dark label="Revenue" value={formatPrice(revenue)} hint={`From ${counted.length} ${counted.length === 1 ? "order" : "orders"} (cancelled not counted)`} icon={Wallet} />
        <StatCard label="Orders" value={orders.length} hint={`${pending} waiting to be processed`} icon={ReceiptText} />
        <StatCard label="Products" value={products.length} hint={`${live} live · ${products.length - live} hidden`} icon={Package} />
        <StatCard label="Customers" value={customerCount} hint="Registered accounts" icon={Users} />
      </div>

      {/* grid-cols-1 = one column that may shrink, so long names truncate instead of widening the page */}
      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-[1.6fr_1fr]">
        <section className="rounded-2xl border border-ink/10 p-5 md:p-6">
          <PanelTitle title="Recent orders" href="/admin/orders" />
          {orders.length === 0 ? (
            <p className="py-8 text-center text-sm text-ship-gray">No orders yet.</p>
          ) : (
            <ul className="divide-y divide-ink/5">
              {orders.slice(0, 5).map((order) => (
                <li key={order.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="font-display font-bold">{formatOrderNumber(order.order_number)}</p>
                    <p className="truncate text-sm text-ship-gray">
                      {order.shipping_name} · {formatDate(order.created_at)}
                    </p>
                  </div>
                  <OrderStatusBadge status={order.status} />
                  <p className="w-24 whitespace-nowrap text-right text-sm font-bold">{formatPrice(order.total)}</p>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-2xl border border-ink/10 p-5 md:p-6">
          <PanelTitle title="Low stock" href="/admin/products" />
          {lowStock.length === 0 ? (
            <p className="py-8 text-center text-sm text-ship-gray">Every product has more than {LOW_STOCK} in stock.</p>
          ) : (
            <ul className="divide-y divide-ink/5">
              {lowStock.map((p) => (
                <li key={p.id} className="flex items-center gap-3 py-3">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-alabaster">
                    {p.image && <Image src={p.image} alt="" fill sizes="44px" className="object-cover" />}
                  </div>
                  <Link href={`/admin/products/${p.id}/edit`} className="min-w-0 flex-1 truncate text-sm font-semibold hover:text-brand">
                    {p.name}
                  </Link>
                  <span className="whitespace-nowrap rounded-full bg-brand/10 px-2.5 py-1 text-xs font-bold text-brand">
                    {p.stock_quantity === 0 ? "Sold out" : `${p.stock_quantity} left`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}

function PanelTitle({ title, href }) {
  return (
    <div className="mb-2 flex items-center justify-between gap-3">
      <h2 className="text-lg font-bold">{title}</h2>
      <Link href={href} className="inline-flex items-center gap-1 text-sm font-semibold text-ship-gray hover:text-brand">
        View all <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <>
      <AdminHeading title="Dashboard" text="A quick look at how NEXORA is doing." />
      <Suspense fallback={<AdminSkeleton rows={3} />}>
        <Dashboard />
      </Suspense>
    </>
  );
}
