import ProductCard from "./ProductCard";

// Responsive product grid.
// Normal: 2 columns on phones, 3 on tablets, 4 on desktop.
// withSidebar (shop pages, filters on the left): 2 / 3 / 3 columns.
export default function ProductGrid({ products, withSidebar = false }) {
  const columns = withSidebar
    ? "grid-cols-2 md:grid-cols-3"
    : "grid-cols-2 md:grid-cols-3 lg:grid-cols-4";
  const imageSizes = withSidebar
    ? "(min-width: 1024px) 22vw, (min-width: 768px) 33vw, 50vw"
    : "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw";

  return (
    <div className={`grid gap-x-4 gap-y-10 md:gap-x-6 ${columns}`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} imageSizes={imageSizes} />
      ))}
    </div>
  );
}
