import Image from "next/image";
import OrderStatusBadge from "./OrderStatusBadge";
import { formatDate, formatOrderNumber, formatPrice } from "@/lib/format";

// One order in "My Orders": number, date, status, products and total.
export default function OrderCard({ order }) {
  const count = order.order_items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <article className="rounded-2xl border border-ink/10 p-5 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 pb-4">
        <div>
          <p className="font-display text-lg font-bold">{formatOrderNumber(order.order_number)}</p>
          <p className="text-sm text-ship-gray">
            Placed on {formatDate(order.created_at)} · {count} {count === 1 ? "item" : "items"}
          </p>
        </div>
        <OrderStatusBadge status={order.status} />
      </header>

      <ul className="divide-y divide-ink/5">
        {order.order_items.map((item) => (
          <li key={item.id} className="flex items-center gap-4 py-3">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-alabaster">
              {item.product_image && <Image src={item.product_image} alt="" fill sizes="56px" className="object-cover" />}
            </div>
            <p className="min-w-0 flex-1 text-sm font-semibold">
              <span className="line-clamp-1">{item.product_name}</span>
              <span className="font-normal text-ship-gray">
                {item.quantity} × {formatPrice(item.unit_price)}
              </span>
            </p>
            <p className="whitespace-nowrap text-sm font-bold">{formatPrice(item.line_total)}</p>
          </li>
        ))}
      </ul>

      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-ink/10 pt-4 text-sm">
        <p className="text-ship-gray">
          Delivery to {order.shipping_city} · Cash on Delivery
        </p>
        <p>
          Total <span className="ml-2 text-lg font-bold">{formatPrice(order.total)}</span>
        </p>
      </footer>
    </article>
  );
}
