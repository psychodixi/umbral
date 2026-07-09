import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/commerce";
import { formatCLP } from "@/lib/format";
import { Rating } from "./Rating";

const badges = {
  agotado: { label: "Agotado", className: "bg-clay text-cream" },
  proximamente: { label: "Próximamente", className: "bg-espresso text-cream" },
} as const;

export function ProductCard({ product }: { product: Product }) {
  const badge =
    product.availability !== "disponible"
      ? badges[product.availability]
      : null;

  return (
    <Link
      href={`/productos/${product.handle}`}
      className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-espresso/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-espresso/10"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={product.images[0].url}
          alt={product.images[0].altText}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className={`object-cover transition-transform duration-700 group-hover:scale-105 ${
            product.availability === "agotado" ? "saturate-[0.85]" : ""
          }`}
        />
        {badge && (
          <span
            className={`absolute left-4 top-4 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide ${badge.className}`}
          >
            {badge.label}
          </span>
        )}
        <span className="pointer-events-none absolute inset-x-4 bottom-4 translate-y-3 rounded-full bg-cream/95 px-5 py-2.5 text-center text-sm font-medium text-espresso opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          {product.availability === "disponible"
            ? "Ver producto"
            : "Conocer más"}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-1.5 px-5 py-5">
        {product.rating && <Rating rating={product.rating} />}
        <h3 className="font-display text-lg font-medium leading-snug text-espresso">
          {product.title}
        </h3>
        <p className="line-clamp-1 text-sm text-cocoa">
          {product.shortDescription}
        </p>
        <span className="mt-1 font-display text-xl font-semibold text-espresso">
          {formatCLP(product.variants[0].price.amount)}
        </span>
      </div>
    </Link>
  );
}
