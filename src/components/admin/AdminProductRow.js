import Image from "next/image";
import Link from "next/link";
import { Eye, Pencil } from "lucide-react";
import DeleteProductButton from "./DeleteProductButton";
import { formatPrice } from "@/lib/format";

// Column sizes shared by the header row and each product row (big screens only).
export const PRODUCT_COLUMNS = "lg:grid-cols-[minmax(0,2.4fr)_1.2fr_1fr_0.7fr_1fr_116px]";

const iconLink = "grid h-9 w-9 place-items-center rounded-full text-ship-gray transition-colors hover:bg-alabaster hover:text-ink";

// One product in the admin list: a card on phones, a table row on big screens.
export default function AdminProductRow({ product }) {
  const finalPrice = product.discount_price ?? product.price;
  const stock = product.stock_quantity;

  return (
    <li className={`grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-2 py-4 lg:gap-6 ${PRODUCT_COLUMNS}`}>
      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-alabaster lg:hidden">
        {product.image && <Image src={product.image} alt="" fill sizes="56px" className="object-cover" />}
      </div>

      {/* Name (with photo on big screens) */}
      <div className="flex min-w-0 items-center gap-4">
        <div className="relative hidden h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-alabaster lg:block">
          {product.image && <Image src={product.image} alt="" fill sizes="56px" className="object-cover" />}
        </div>
        <div className="min-w-0">
          <p className="line-clamp-2 text-sm font-semibold">{product.name}</p>
          <p className="text-xs text-ship-gray">
            {product.brand?.name}
            <span className="lg:hidden"> · {product.category?.name}</span>
          </p>
        </div>
      </div>

      {/* On phones the details below sit in one line under the name */}
      <div className="col-span-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm lg:contents">
        <p className="hidden text-ship-gray lg:block">{product.category?.name}</p>
        <p className="whitespace-nowrap">
          <span className="font-bold">{formatPrice(finalPrice)}</span>
          {product.discount_price && <span className="ml-2 text-xs text-ship-gray line-through">{formatPrice(product.price)}</span>}
        </p>
        <p className={`whitespace-nowrap ${stock <= 5 ? "font-bold text-brand" : ""}`}>
          {stock}
          <span className="font-normal text-ship-gray lg:hidden"> in stock</span>
        </p>
        <p className="flex flex-wrap gap-1.5">
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-bold ${product.is_active ? "bg-ink text-white" : "bg-alabaster text-ship-gray"}`}
          >
            {product.is_active ? "Live" : "Hidden"}
          </span>
          {product.is_featured && <span className="rounded-full bg-brand/10 px-2.5 py-1 text-xs font-bold text-brand">Featured</span>}
        </p>
        <div className="ml-auto flex items-center gap-1 lg:ml-0 lg:justify-end">
          <Link href={`/admin/products/${product.id}/edit`} aria-label={`Edit ${product.name}`} title="Edit" className={iconLink}>
            <Pencil size={17} strokeWidth={1.75} aria-hidden="true" />
          </Link>
          {product.is_active && (
            <Link href={`/product/${product.slug}`} aria-label={`View ${product.name} in the shop`} title="View in shop" className={iconLink}>
              <Eye size={17} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          )}
          <DeleteProductButton id={product.id} name={product.name} />
        </div>
      </div>
    </li>
  );
}
