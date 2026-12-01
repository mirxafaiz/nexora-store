"use client";

import { useActionState } from "react";
import Link from "next/link";
import FormField from "@/components/ui/FormField";
import FormMessage from "@/components/ui/FormMessage";
import { saveProduct } from "@/app/actions/admin";
import { ALLOWED_IMAGE_HOSTS, MAX_IMAGES } from "@/lib/productForm";

// Form to add a new product or edit one.
// `initial` comes from toFormValues() in lib/productForm.js.
// If the server finds a mistake, the form comes back with what was typed plus the errors.
export default function ProductForm({ productId, initial, options }) {
  const [state, formAction, pending] = useActionState(saveProduct, null);
  const values = state?.values ?? initial;
  const errors = state?.errors ?? {};

  return (
    // `key` rebuilds the fields after each submit, so dropdowns and checkboxes show the sent values.
    <form key={state?.nonce ?? "initial"} action={formAction} className="space-y-6" noValidate>
      {productId && <input type="hidden" name="id" value={productId} />}
      <FormMessage>{state?.message}</FormMessage>

      <Card title="Basic info">
        <FormField label="Product name" name="name" defaultValue={values.name} error={errors.name} maxLength={120} />
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField as="select" label="Brand" name="brandId" defaultValue={values.brandId} error={errors.brandId}>
            <option value="">Choose a brand</option>
            {options.brands.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </FormField>
          <FormField as="select" label="Category" name="categoryId" defaultValue={values.categoryId} error={errors.categoryId}>
            <option value="">Choose a category</option>
            {options.categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </FormField>
        </div>
        <FormField
          label="Short description"
          name="shortDescription"
          defaultValue={values.shortDescription}
          error={errors.shortDescription}
          hint="One line shown on product cards (10–200 characters)."
          maxLength={200}
        />
        <FormField as="textarea" label="Full description" name="description" rows={5} defaultValue={values.description} error={errors.description} />
      </Card>

      <Card title="Price & stock">
        <div className="grid gap-5 sm:grid-cols-3">
          <FormField label="Regular price (Rs)" name="price" inputMode="numeric" placeholder="12499" defaultValue={values.price} error={errors.price} />
          <FormField
            label="Sale price (Rs)"
            name="discountPrice"
            inputMode="numeric"
            placeholder="Optional"
            defaultValue={values.discountPrice}
            error={errors.discountPrice}
            hint="Leave empty if not on sale."
          />
          <FormField label="In stock" name="stockQuantity" inputMode="numeric" placeholder="25" defaultValue={values.stockQuantity} error={errors.stockQuantity} />
        </div>
      </Card>

      <Card title="Details">
        <FormField
          as="textarea"
          label="Highlights"
          name="highlights"
          rows={4}
          defaultValue={values.highlights}
          error={errors.highlights}
          hint="One per line, up to 8. Shown as bullet points."
          placeholder={"Active noise cancelling\n30-hour battery"}
        />
        <FormField
          as="textarea"
          label="Specifications"
          name="specs"
          rows={6}
          defaultValue={values.specs}
          error={errors.specs}
          hint="One per line as “Label: Value”. They show in this order."
          placeholder={"Bluetooth: 5.3\nBattery: 30 hours"}
        />
      </Card>

      <Card title="Photos" text={`Paste image links from ${ALLOWED_IMAGE_HOSTS.join(" or ")}. The first photo is the main one.`}>
        <FormMessage>{errors.images}</FormMessage>
        {Array.from({ length: MAX_IMAGES }, (_, i) => {
          const image = values.images[i] ?? { url: "", alt: "" };
          return (
            <fieldset key={i} className="grid gap-3 rounded-xl bg-alabaster p-4 sm:grid-cols-[1.4fr_1fr]">
              <legend className="sr-only">Photo {i + 1}</legend>
              <FormField
                label={i === 0 ? "Main photo link" : `Photo ${i + 1} link (optional)`}
                name={`imageUrl${i}`}
                type="url"
                placeholder="https://images.unsplash.com/photo-…"
                defaultValue={image.url}
                error={errors[`image${i}`]}
              />
              <FormField label="Alt text" name={`imageAlt${i}`} placeholder="What the photo shows" defaultValue={image.alt} />
            </fieldset>
          );
        })}
      </Card>

      <Card title="Visibility">
        <Checkbox name="isActive" defaultChecked={values.isActive} label="Show in shop" hint="Untick to hide it from customers without deleting it." />
        <Checkbox name="isFeatured" defaultChecked={values.isFeatured} label="Featured" hint="Shown in the “Featured” section on the home page." />
      </Card>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="h-12 rounded-full bg-brand px-8 text-sm font-semibold text-white transition-all hover:brightness-95 disabled:opacity-60"
        >
          {pending ? "Saving…" : productId ? "Save Changes" : "Add Product"}
        </button>
        <Link href="/admin/products" className="h-12 rounded-full border border-ink/15 px-8 text-sm font-semibold leading-[46px] hover:border-ink">
          Cancel
        </Link>
      </div>
    </form>
  );
}

function Card({ title, text, children }) {
  return (
    <section className="space-y-5 rounded-2xl border border-ink/10 p-5 md:p-6">
      <div>
        <h2 className="text-lg font-bold">{title}</h2>
        {text && <p className="mt-1 text-sm text-ship-gray">{text}</p>}
      </div>
      {children}
    </section>
  );
}

function Checkbox({ name, label, hint, defaultChecked }) {
  return (
    <label className="flex cursor-pointer items-start gap-3">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="mt-1 h-5 w-5 shrink-0 accent-brand" />
      <span>
        <span className="block text-sm font-semibold">{label}</span>
        <span className="block text-xs text-ship-gray">{hint}</span>
      </span>
    </label>
  );
}
