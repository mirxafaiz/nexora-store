import { Suspense } from "react";
import AdminHeading from "@/components/admin/AdminHeading";
import AdminSkeleton from "@/components/admin/AdminSkeleton";
import ProductForm from "@/components/admin/ProductForm";
import { getProductOptions, requireAdmin } from "@/lib/admin";
import { toFormValues } from "@/lib/productForm";

export const metadata = { title: "Add Product · Admin" };

async function NewProduct() {
  await requireAdmin("/admin/products/new");
  const options = await getProductOptions();
  return <ProductForm initial={toFormValues(null)} options={options} />;
}

export default function NewProductPage() {
  return (
    <>
      <AdminHeading title="Add Product" text="Fill in the details. Everything except the extra photos is required." />
      <Suspense fallback={<AdminSkeleton rows={5} />}>
        <NewProduct />
      </Suspense>
    </>
  );
}
