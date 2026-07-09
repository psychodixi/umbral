import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/store/AddToCartButton";
import { ProductCard } from "@/components/store/ProductCard";
import { ProductGallery } from "@/components/store/ProductGallery";
import { Rating } from "@/components/store/Rating";
import { Reveal } from "@/components/store/Reveal";
import { getCommerce } from "@/lib/commerce";
import { formatCLP } from "@/lib/format";

const sampleReviews = [
  {
    quote: "Llegó rapidísimo y es tal cual las fotos. Mi cocina cambió.",
    author: "Carolina · Ñuñoa",
  },
  {
    quote: "La calidad se nota al tiro. No es lo típico de otras páginas.",
    author: "Rodrigo · Viña del Mar",
  },
];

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
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-10 md:grid-cols-2 md:gap-16">
        <ProductGallery
          images={product.images}
          availability={product.availability}
        />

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
          {product.rating && (
            <div className="mt-3">
              <Rating rating={product.rating} />
            </div>
          )}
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

          {product.availability === "disponible" && product.rating && (
            <div className="mt-8 grid gap-4 border-t border-linen pt-6 sm:grid-cols-2">
              {sampleReviews.map((r) => (
                <figure key={r.author} className="rounded-2xl bg-sand/60 p-4">
                  <blockquote className="text-sm leading-relaxed text-espresso">
                    “{r.quote}”
                  </blockquote>
                  <figcaption className="mt-2 text-xs text-cocoa">
                    {r.author}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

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
          <Reveal>
            <h2 className="font-display text-2xl font-semibold">
              También te puede servir
            </h2>
          </Reveal>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <Reveal key={p.id} delay={i * 120}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
