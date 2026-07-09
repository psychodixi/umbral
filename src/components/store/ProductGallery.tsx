"use client";

import Image from "next/image";
import { useState } from "react";
import type { Availability, ProductImage } from "@/lib/commerce";

const badges: Record<Exclude<Availability, "disponible">, { label: string; className: string }> = {
  agotado: { label: "Agotado", className: "bg-clay text-cream" },
  proximamente: { label: "Próximamente", className: "bg-espresso text-cream" },
};

export function ProductGallery({
  images,
  availability,
}: {
  images: ProductImage[];
  availability: Availability;
}) {
  const [active, setActive] = useState(0);
  const badge = availability !== "disponible" ? badges[availability] : null;

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-[2.5rem] bg-sand">
        <Image
          key={images[active].url}
          src={images[active].url}
          alt={images[active].altText}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="animate-fade-up object-cover"
        />
        {badge && (
          <span
            className={`absolute left-6 top-6 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wide ${badge.className}`}
          >
            {badge.label}
          </span>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-4 flex gap-3">
          {images.map((img, i) => (
            <button
              key={img.url}
              onClick={() => setActive(i)}
              aria-label={`Ver imagen ${i + 1}: ${img.altText}`}
              className={`relative h-20 w-20 overflow-hidden rounded-2xl transition-all ${
                i === active
                  ? "ring-2 ring-clay ring-offset-2 ring-offset-cream"
                  : "opacity-70 hover:opacity-100"
              }`}
            >
              <Image
                src={img.url}
                alt=""
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
