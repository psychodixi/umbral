import Link from "next/link";
import { ProductCard } from "@/components/store/ProductCard";
import { getCommerce } from "@/lib/commerce";

export const metadata = { title: "Productos" };

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ coleccion?: string }>;
}) {
  const { coleccion } = await searchParams;
  const commerce = getCommerce();
  const [collections, products] = await Promise.all([
    commerce.getCollections(),
    commerce.getProducts(coleccion),
  ]);

  const active = collections.find((c) => c.handle === coleccion);

  return (
    <section className="mx-auto max-w-6xl px-5 py-14">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-clay">
        Catálogo
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold md:text-5xl">
        {active ? active.title : "Todos los productos"}
      </h1>
      {active && <p className="mt-3 max-w-lg text-cocoa">{active.description}</p>}

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/productos"
          className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
            !active
              ? "bg-espresso text-cream"
              : "border border-espresso/15 text-cocoa hover:border-clay hover:text-clay"
          }`}
        >
          Todos
        </Link>
        {collections.map((c) => (
          <Link
            key={c.handle}
            href={`/productos?coleccion=${c.handle}`}
            className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
              active?.handle === c.handle
                ? "bg-espresso text-cream"
                : "border border-espresso/15 text-cocoa hover:border-clay hover:text-clay"
            }`}
          >
            {c.title}
          </Link>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
