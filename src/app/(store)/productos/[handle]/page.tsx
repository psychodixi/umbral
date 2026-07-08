import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/store/AddToCartButton";
import { ProductCard } from "@/components/store/ProductCard";
import { getCommerce } from "@/lib/commerce";
import { formatCLP } from "@/lib/format";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const commerce = getCommerce();
  const product = await commerce.getProduct(handle);
  if (!product) notFound();

  const [collections, siblings] = await Promise.all([
    commerce.getCollections(),
    commerce.getProducts(product.collectionHandle),
  ]);
  const collection = collections.find(
    (c) => c.handle === product.collectionHandle,
  );
  const related = siblings.filter((p) => p.id !== product.id).slice(0, 3);
  const variant = product.variants[0];

  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2 md:gap-16">
        <div className="relative aspect-square overflow-hidden rounded-[2.5rem] bg-sand">
          <Image
            src={product.images[0].url}
            alt={product.images[0].altText}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          {product.comingSoon && (
            <span className="absolute left-6 top-6 rounded-full bg-espresso px-4 py-2 text-xs font-semibold uppercase tracking-wide text-cream">
              Próximamente
            </span>
          )}
        </div>

        <div className="flex flex-col">
          {collection && (
            <Link
              href={`/productos?coleccion=${collection.handle}`}
              className="text-sm font-semibold uppercase tracking-[0.2em] text-clay hover:underline"
            >
              {collection.title}
            </Link>
          )}
          <h1 className="mt-3 font-display text-4xl font-semibold leading-tight">
            {product.title}
          </h1>
          <p className="mt-4 font-display text-3xl font-semibold text-espresso">
            {formatCLP(variant.price.amount)}
          </p>
          <p className="mt-5 leading-relaxed text-cocoa">
            {product.description}
          </p>

          <ul className="mt-6 space-y-2.5">
            {product.highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 text-sm text-espresso">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-clay" aria-hidden>
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <AddToCartButton product={product} />
          </div>

          <div className="mt-8 grid gap-4 border-t border-linen pt-6 text-sm text-cocoa sm:grid-cols-2">
            <div>
              <p className="font-semibold text-espresso">Despacho</p>
              <p className="mt-1">
                A todo Chile con Starken o BlueExpress. Pedidos antes de las
                14:00 salen el mismo día.
              </p>
            </div>
            <div>
              <p className="font-semibold text-espresso">Devoluciones</p>
              <p className="mt-1">
                30 días para cambiar de opinión. Si no te ordena la vida, lo
                devuelves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 pb-20">
          <h2 className="font-display text-2xl font-semibold">
            También te puede servir
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
