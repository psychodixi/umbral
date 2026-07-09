import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/commerce";
import { formatCLP } from "@/lib/format";

type Hotspot = {
  handle: string;
  /** posición en % sobre la foto */
  x: number;
  y: number;
};

/**
 * Foto de ambiente con puntos interactivos sobre los productos,
 * al estilo "shop the look" de las tiendas de decoración premium.
 */
export function ShopTheLook({
  products,
  hotspots,
}: {
  products: Product[];
  hotspots: Hotspot[];
}) {
  const byHandle = new Map(products.map((p) => [p.handle, p]));

  return (
    <div className="relative overflow-hidden rounded-[2.5rem]">
      <div className="relative aspect-[4/5] sm:aspect-[16/10]">
        <Image
          src="/photos/living-beige.jpg"
          alt="Living comedor cálido ambientado con productos Umbral"
          fill
          sizes="(max-width: 1152px) 100vw, 1152px"
          className="object-cover"
        />
      </div>

      {hotspots.map((h) => {
        const product = byHandle.get(h.handle);
        if (!product) return null;
        return (
          <div
            key={h.handle}
            className="group absolute"
            style={{ left: `${h.x}%`, top: `${h.y}%` }}
          >
            <Link
              href={`/productos/${product.handle}`}
              aria-label={`Ver ${product.title}`}
              className="animate-hotspot flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream/95 text-espresso shadow-md transition-transform hover:scale-110 focus-visible:scale-110"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
                <path d="M12 5v14M5 12h14" />
              </svg>
            </Link>

            <div className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-3 w-52 -translate-x-1/2 translate-y-1 rounded-2xl bg-cream p-3 opacity-0 shadow-xl transition-all duration-200 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100">
              <p className="text-sm font-medium leading-snug text-espresso">
                {product.title}
              </p>
              <p className="mt-1 flex items-center justify-between text-sm">
                <span className="font-semibold text-espresso">
                  {formatCLP(product.variants[0].price.amount)}
                </span>
                <span className="text-xs font-medium text-clay">Ver →</span>
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
