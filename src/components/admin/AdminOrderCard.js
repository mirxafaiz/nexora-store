import Image from "next/image";
import { ChevronDown } from "lucide-react";
import OrderStatusBadge from "@/components/account/OrderStatusBadge";
import OrderStatusForm from "./OrderStatusForm";
import { formatDate, formatOrderNumber, formatPrice } from "@/lib/format";

// One order in the admin list: who, when, how much, plus a fold-out with the details.
export default function AdminOrderCard({ order }) {
  const count = order.order_items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <article className="rounded-2xl border border-ink/10 p-5 md:p-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-3">
            <span className="font-display text-lg font-bold">{formatOrderNumber(order.order_number)}</span>
            <OrderStatusBadge status={order.status} />
          </p>
          <p className="mt-1 text-sm text-ship-gray">
            {formatDate(order.created_at)} · {order.shipping_name} · {order.shipping_city}
          </p>
        </div>
        <p className="text-right">
          <span className="block text-lg font-bold">{formatPrice(order.total)}</span>
          <span className="text-xs text-ship-gray">
            {count} {count === 1 ? "item" : "items"} · Cash on Delivery
          </span>
        </p>
      </header>

      <details className="group mt-4 rounded-xl bg-alabaster">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
          Order details
          <ChevronDown size={18} className="transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <div className="grid gap-6 px-4 pb-4 md:grid-cols-[1.4fr_1fr]">
          <ul className="divide-y divide-ink/5">
            {order.order_items.map((item) => (
              <li key={item.id} className="flex items-center gap-3 py-2">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-white">
                  {item.product_image && <Image src={item.product_image} alt="" fill sizes="44px" className="object-cover" />}
                </div>
                <p className="min-w-0 flex-1 text-sm">
                  <span className="line-clamp-1 font-semibold">{item.product_name}</span>
                  <span className="text-ship-gray">
                    {item.quantity} × {formatPrice(item.unit_price)}
                  </span>
                </p>
                <p className="whitespace-nowrap text-sm font-bold">{formatPrice(item.line_total)}</p>
              </li>
            ))}
            <li className="flex justify-between py-2 text-sm text-ship-gray">
              <span>Delivery</span>
              <span>{order.shipping_fee === 0 ? "Free" : formatPrice(order.shipping_fee)}</span>
            </li>
          </ul>
          <dl className="space-y-2 text-sm">
            <Detail label="Phone">
              <a href={`tel:${order.shipping_phone.replace(/[^\d+]/g, "")}`} className="hover:text-brand">
                {order.shipping_phone}
              </a>
            </Detail>
            <Detail label="Address">
              {order.shipping_address}, {order.shipping_city}
              {order.shipping_postal_code ? ` ${order.shipping_postal_code}` : ""}
            </Detail>
            {order.notes && <Detail label="Notes">{order.notes}</Detail>}
          </dl>
        </div>
      </details>

      <footer className="mt-4 border-t border-ink/10 pt-4">
        <OrderStatusForm orderId={order.id} status={order.status} />
      </footer>
    </article>
  );
}

function Detail({ label, children }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wider text-ship-gray">{label}</dt>
      <dd className="mt-0.5 break-words">{children}</dd>
    </div>
  );
}
