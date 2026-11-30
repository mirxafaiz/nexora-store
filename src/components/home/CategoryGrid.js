import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";

// "Shop by Categories": swipe sideways on phones, 3 columns on tablets, 6 on desktop.
export default function CategoryGrid({ categories }) {
  return (
    <section>
      <SectionHeading title="Shop by Categories" href="/shop" />
      <ul className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-6">
        {categories.map((category) => (
          <li key={category.slug} className="w-36 shrink-0 snap-start md:w-auto">
            <Link href={`/category/${category.slug}`} className="group block">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-alabaster">
                <Image
                  src={category.image.url}
                  alt={category.image.alt}
                  fill
                  sizes="(min-width: 1024px) 16vw, (min-width: 768px) 33vw, 144px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                />
              </div>
              <p className="mt-3 text-sm font-semibold transition-colors group-hover:text-brand md:text-base">
                {category.name}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
