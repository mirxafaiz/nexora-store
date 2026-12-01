import { isUuid } from "./validation";

// Everything about the admin "product form" that isn't the screen itself:
// turning a product into form values, and checking what the admin typed.
// Used by the form (components/admin/ProductForm.js) and the server action.

// Same image websites as images.remotePatterns in next.config.mjs.
// A photo from any other website would break the product page, so we refuse it here.
export const ALLOWED_IMAGE_HOSTS = ["images.unsplash.com", "images.pexels.com"];
export const MAX_IMAGES = 4;

// "Pulso Air Buds Pro!" → "pulso-air-buds-pro"
export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

// A product row from the database → the text shown in the form fields.
export function toFormValues(row) {
  if (!row) {
    return {
      name: "", brandId: "", categoryId: "", shortDescription: "", description: "",
      highlights: "", specs: "", price: "", discountPrice: "", stockQuantity: "",
      isFeatured: false, isActive: true, images: [],
    };
  }
  const specPairs = Array.isArray(row.specs) ? row.specs : Object.entries(row.specs ?? {});
  return {
    name: row.name,
    brandId: row.brand_id,
    categoryId: row.category_id,
    shortDescription: row.short_description,
    description: row.description,
    highlights: (row.highlights ?? []).join("\n"),
    specs: specPairs.map(([label, value]) => `${label}: ${value}`).join("\n"),
    price: String(row.price),
    discountPrice: row.discount_price ? String(row.discount_price) : "",
    stockQuantity: String(row.stock_quantity),
    isFeatured: row.is_featured,
    isActive: row.is_active,
    images: [...(row.product_images ?? [])]
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((img) => ({ url: img.url, alt: img.alt_text })),
  };
}

const lines = (text) => text.split("\n").map((l) => l.trim()).filter(Boolean);
const wholeNumber = (text) => (/^\d+$/.test(text) ? Number(text) : NaN);

function isAllowedImage(url) {
  try {
    const u = new URL(url);
    return u.protocol === "https:" && ALLOWED_IMAGE_HOSTS.includes(u.hostname);
  } catch {
    return false;
  }
}

// Reads and checks the submitted form.
// Returns { values, errors, product, images }; `errors` is empty when all is fine.
export function parseProductForm(formData) {
  const text = (key) => String(formData.get(key) ?? "").trim();

  const values = {
    name: text("name"),
    brandId: text("brandId"),
    categoryId: text("categoryId"),
    shortDescription: text("shortDescription"),
    description: text("description"),
    highlights: text("highlights"),
    specs: text("specs"),
    price: text("price"),
    discountPrice: text("discountPrice"),
    stockQuantity: text("stockQuantity"),
    isFeatured: formData.get("isFeatured") === "on",
    isActive: formData.get("isActive") === "on",
    images: [],
  };
  for (let i = 0; i < MAX_IMAGES; i++) {
    const url = text(`imageUrl${i}`);
    const alt = text(`imageAlt${i}`);
    if (url || alt) values.images.push({ url, alt });
  }

  const errors = {};
  if (values.name.length < 3 || values.name.length > 120) errors.name = "Name must be 3–120 characters.";
  if (!isUuid(values.brandId)) errors.brandId = "Choose a brand.";
  if (!isUuid(values.categoryId)) errors.categoryId = "Choose a category.";
  if (values.shortDescription.length < 10 || values.shortDescription.length > 200)
    errors.shortDescription = "Short description must be 10–200 characters.";
  if (values.description.length < 20 || values.description.length > 3000)
    errors.description = "Description must be 20–3000 characters.";

  const highlights = lines(values.highlights);
  if (highlights.length > 8 || highlights.some((h) => h.length > 120))
    errors.highlights = "Up to 8 highlights, each under 120 characters.";

  // "Battery: 30 hours" → ["Battery", "30 hours"]  (kept in the order typed)
  const specs = [];
  for (const [index, line] of lines(values.specs).entries()) {
    const colon = line.indexOf(":");
    const label = line.slice(0, colon).trim();
    const value = line.slice(colon + 1).trim();
    if (colon < 1 || !label || !value) {
      errors.specs = `Line ${index + 1} should look like "Label: Value".`;
      break;
    }
    specs.push([label, value]);
  }
  if (specs.length > 20) errors.specs = "Up to 20 specifications.";

  const price = wholeNumber(values.price);
  const discountPrice = values.discountPrice ? wholeNumber(values.discountPrice) : null;
  const stockQuantity = wholeNumber(values.stockQuantity);
  if (!(price >= 1 && price <= 10_000_000)) errors.price = "Enter a whole number in rupees, e.g. 12499.";
  if (discountPrice !== null && !(discountPrice >= 1 && discountPrice < price))
    errors.discountPrice = "Sale price must be lower than the regular price (or leave it empty).";
  if (!(stockQuantity >= 0 && stockQuantity <= 100_000)) errors.stockQuantity = "Enter how many are in stock (0 or more).";

  if (values.images.length === 0) errors.images = "Add at least one photo.";
  values.images.forEach((img, i) => {
    if (!isAllowedImage(img.url)) errors[`image${i}`] = "Use an https link from images.unsplash.com or images.pexels.com.";
    else if (img.alt.length < 3) errors[`image${i}`] = "Describe the photo (alt text) for screen readers.";
  });

  return {
    values,
    errors,
    images: values.images,
    product: {
      name: values.name,
      short_description: values.shortDescription,
      description: values.description,
      highlights,
      specs,
      category_id: values.categoryId,
      brand_id: values.brandId,
      price,
      discount_price: discountPrice,
      stock_quantity: stockQuantity,
      is_featured: values.isFeatured,
      is_active: values.isActive,
    },
  };
}
