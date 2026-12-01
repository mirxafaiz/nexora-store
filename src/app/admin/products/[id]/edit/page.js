import { Suspense } from "react";
import { notFound } from "next/navigation";
import AdminHeading from "@/components/admin/AdminHeading";
import AdminSkeleton from "@/components/admin/AdminSkeleton";
import ProductForm from "@/components/admin/ProductForm";
import { getAdminProduct, getProductOptions, requireAdmin } from "@/lib/admin";
import { toFormValues } from "@/lib/productForm";

export const metadata = { title: "Edit Product · Admin" };

// Reads the product ID from the address, so it sits inside <Suspense>.
async function EditProduct({ params }) {
  const { id } = await params;
  await requireAdmin(`/admin/products/${id}/edit`);
  const [product, options] = await Promise.all([getAdminProduct(id), getProductOptions()]);
  if (!product) notFound();

  return (
    <>
      <AdminHeading title="Edit Product" text={product.name} />
      <ProductForm productId={product.id} initial={toFormValues(product)} options={options} />
    </>
  );
}

export default function EditProductPage({ params }) {
  return (
    <Suspense fallback={<AdminSkeleton rows={5} />}>
      <EditProduct params={params} />
    </Suspense>
  );
}
