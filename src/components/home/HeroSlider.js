"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";

const SLIDE_SECONDS = 6;

// Home hero banner (docs/DESIGN_SYSTEM.md, section 6.4): black glow panel,
// headline left, product photo right, slide dots. It changes slide every
// 6 seconds and pauses while the mouse or keyboard focus is on it.
export default function HeroSlider({ slides }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const timer = setInterval(
      () => setCurrent((i) => (i + 1) % slides.length),
      SLIDE_SECONDS * 1000
    );
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured offers"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="glow-panel relative overflow-hidden rounded-3xl text-white"
    >
      {/* All slides sit in the same grid cell; only the current one is visible. */}
      <div className="grid">
        {slides.map((slide, index) => {
          const active = index === current;
          return (
            <div
              key={slide.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
              inert={!active}
              className={`col-start-1 row-start-1 grid items-center gap-6 transition-opacity duration-700 motion-reduce:transition-none md:grid-cols-2 ${
                active ? "opacity-100" : "opacity-0"
              }`}
            >
              {/* Photo (top on phones, right on desktop) */}
              <div className="relative h-56 md:order-2 md:h-[440px]">
                <Image
                  src={slide.image.url}
                  alt={slide.image.alt}
                  fill
                  preload={index === 0}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover [mask-image:linear-gradient(to_bottom,black_60%,transparent)] md:[mask-image:linear-gradient(to_right,transparent,black_35%)]"
                />
              </div>

              {/* Text */}
              <div className="relative px-6 pb-14 md:py-16 md:pl-12 md:pr-0 lg:pl-16">
                <p className="text-xs font-semibold uppercase tracking-widest text-brand">
                  {slide.eyebrow}
                </p>
                <h2 className="mt-3 font-display text-[32px] font-bold leading-[1.15] md:text-5xl lg:text-[56px]">
                  {slide.title}
                </h2>
                <p className="mt-4 max-w-md text-white/70">{slide.text}</p>
                <Button href={slide.cta.href} withArrow className="mt-8">
                  {slide.cta.label}
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Slide dots */}
      <div className="absolute bottom-6 left-6 flex gap-2 md:left-12 lg:left-16">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            onClick={() => setCurrent(index)}
            aria-label={`Show slide ${index + 1}`}
            aria-current={index === current}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === current ? "w-6 bg-white" : "w-2 bg-white/30 hover:bg-white/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
