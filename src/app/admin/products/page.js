import { Suspense } from "react";
import { Plus, Search } from "lucide-react";
import Button from "@/components/ui/Button";
import FormMessage from "@/components/ui/FormMessage";
import AdminHeading from "@/components/admin/AdminHeading";
import AdminSkeleton from "@/components/admin/AdminSkeleton";
import AdminProductRow, { PRODUCT_COLUMNS } from "@/components/admin/AdminProductRow";
import { getAdminProducts, requireAdmin } from "@/lib/admin";

export const metadata = { title: "Products · Admin" };

const SAVED_MESSAGES = { created: "Product added. It's in the shop now if “Show in shop” was ticked.", updated: "Product updated." };

// Reads the login cookie and the address bar (?q=, ?saved=), so it sits inside <Suspense>.
async function ProductList({ searchParams }) {
  await requireAdmin("/admin/products");
  const { q = "", saved } = await searchParams;
  const query = String(q).trim().toLowerCase();

  const all = await getAdminProducts();
  const products = query
    ? all.filter((p) => `${p.name} ${p.brand?.name} ${p.category?.name}`.toLowerCase().includes(query))
    : all;

  return (
    <>
      {SAVED_MESSAGES[saved] && (
        <div className="mb-6">
          <FormMessage type="success">{SAVED_MESSAGES[saved]}</FormMessage>
        </div>
      )}

      {/* A normal GET form: searching just changes ?q= in the address */}
      <form action="/admin/products" role="search" className="relative mb-6 max-w-md">
        <label htmlFor="admin-product-search" className="sr-only">
          Search products
        </label>
        <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ship-gray" aria-hidden="true" />
        <input
          id="admin-product-search"
          name="q"
          type="search"
          defaultValue={q}
          placeholder="Search by name, brand or category"
          className="h-12 w-full rounded-full border border-ink/15 bg-white pl-11 pr-4 text-base outline-none focus:border-ink focus-visible:ring-2 focus-visible:ring-brand/40"
        />
      </form>

      <section className="rounded-2xl border border-ink/10 px-5 md:px-6">
        <div
          className={`hidden gap-6 border-b border-ink/10 py-3 text-xs font-semibold uppercase tracking-wider text-ship-gray lg:grid ${PRODUCT_COLUMNS}`}
        >
          <span>Product</span>
          <span>Category</span>
          <span>Price</span>
          <span>Stock</span>
          <span>Status</span>
          <span className="text-right">Actions</span>
        </div>
        {products.length === 0 ? (
          <p className="py-12 text-center text-sm text-ship-gray">{query ? `No products match “${q}”.` : "No products yet."}</p>
        ) : (
          <ul className="divide-y divide-ink/5">
            {products.map((p) => (
              <AdminProductRow key={p.id} product={p} />
            ))}
          </ul>
        )}
      </section>
      <p className="mt-3 text-sm text-ship-gray">
        Showing {products.length} of {all.length} products.
      </p>
    </>
  );
}

export default function AdminProductsPage({ searchParams }) {
  return (
    <>
      <AdminHeading
        title="Products"
        text="Add, edit, hide or delete products. Changes show in the shop straight away."
        action={
          <Button href="/admin/products/new">
            <Plus size={18} strokeWidth={2} aria-hidden="true" />
            Add Product
          </Button>
        }
      />
      <Suspense fallback={<AdminSkeleton rows={6} />}>
        <ProductList searchParams={searchParams} />
      </Suspense>
    </>
  );
}
