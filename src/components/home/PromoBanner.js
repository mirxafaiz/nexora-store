import Image from "next/image";
import Button from "@/components/ui/Button";

// Dark promotional banner with the orange glow and a big Orbitron number.
export default function PromoBanner({ eyebrow, headline, bigText, text, cta, image }) {
  return (
    <section className="glow-panel relative overflow-hidden rounded-3xl text-white">
      <div className="grid items-center md:grid-cols-2">
        <div className="relative px-6 py-12 md:px-12 lg:px-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">{eyebrow}</p>
          <p className="mt-4 font-display text-[40px] font-bold leading-none md:text-[64px] lg:text-[72px]">
            {bigText}
          </p>
          <h2 className="mt-4 text-[22px] font-bold md:text-[28px]">{headline}</h2>
          <p className="mt-3 max-w-md text-white/70">{text}</p>
          <Button href={cta.href} variant="light" withArrow className="mt-8">
            {cta.label}
          </Button>
        </div>
        <div className="relative h-64 md:h-full md:min-h-[400px]">
          <Image
            src={image.url}
            alt={image.alt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover md:[mask-image:linear-gradient(to_right,transparent,black_30%)]"
          />
        </div>
      </div>
    </section>
  );
}
