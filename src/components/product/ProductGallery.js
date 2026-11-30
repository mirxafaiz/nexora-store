"use client";

import { useState } from "react";
import Image from "next/image";

// Big product photo + small thumbnails underneath (thumbnails only when there are 2+ photos).
export default function ProductGallery({ images, badge }) {
  const [current, setCurrent] = useState(0);
  const image = images[current];

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-alabaster">
        <Image
          src={image.url}
          alt={image.alt}
          fill
          preload
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-cover"
        />
        {badge && <div className="absolute left-4 top-4">{badge}</div>}
      </div>

      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-5 gap-3">
          {images.map((img, index) => (
            <button
              key={img.url}
              type="button"
              onClick={() => setCurrent(index)}
              aria-label={`Show photo ${index + 1}`}
              aria-current={index === current}
              className={`relative aspect-square overflow-hidden rounded-lg bg-alabaster ring-offset-2 ${
                index === current ? "ring-2 ring-ink" : "opacity-70 hover:opacity-100"
              }`}
            >
              <Image src={img.url} alt="" fill sizes="100px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
