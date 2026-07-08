import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/commerce";
import { formatCLP } from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/productos/${product.handle}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-linen bg-white/70 transition-all hover:-translate-y-1 hover:border-clay/40 hover:shadow-xl hover:shadow-linen"
    >
      <div className="relative aspect-square overflow-hidden bg-sand">
        <Image
          src={product.images[0].url}
          alt={product.images[0].altText}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.comingSoon && (
          <span className="absolute left-4 top-4 rounded-full bg-espresso px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-cream">
            Próximamente
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col px-5 py-5">
        <h3 className="font-display text-lg font-medium leading-snug text-espresso">
          {product.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-cocoa">
          {product.shortDescription}
        </p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="font-display text-lg font-semibold text-espresso">
            {formatCLP(product.variants[0].price.amount)}
          </span>
          <span className="text-sm font-medium text-clay transition-transform group-hover:translate-x-1">
            {product.comingSoon ? "Conocer más →" : "Ver producto →"}
          </span>
        </div>
      </div>
    </Link>
  );
}
