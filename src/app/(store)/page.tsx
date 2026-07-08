import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/store/ProductCard";
import { brand } from "@/lib/brand";
import { getCommerce } from "@/lib/commerce";

const valueProps = [
  {
    title: "Curatoría real",
    text: "No vendemos de todo. Probamos cada producto y solo entra el que de verdad mejora tu casa.",
  },
  {
    title: "Importación directa",
    text: "Trabajamos directo con fábrica, sin intermediarios: mejor precio para el mismo producto.",
  },
  {
    title: "Despacho a todo Chile",
    text: "Pedidos despachados durante el día con Starken y BlueExpress, con seguimiento incluido.",
  },
];

export default async function HomePage() {
  const commerce = getCommerce();
  const [collections, products] = await Promise.all([
    commerce.getCollections(),
    commerce.getProducts(),
  ]);
  const featured = products.filter((p) => p.featured);
  const comingSoon = products.filter((p) => p.comingSoon);

  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 pt-14 md:grid-cols-2 md:pt-20">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-clay">
            Objetos para el hogar
          </p>
          <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            Tu casa,
            <br />
            en orden y<br />
            <span className="italic text-clay">con alma.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-cocoa">
            {brand.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/productos"
              className="rounded-full bg-espresso px-8 py-4 font-medium text-cream transition-colors hover:bg-clay"
            >
              Ver productos
            </Link>
            <Link
              href="#proximamente"
              className="rounded-full border-2 border-espresso/20 px-8 py-4 font-medium text-espresso transition-colors hover:border-clay hover:text-clay"
            >
              Lo que viene
            </Link>
          </div>
        </div>
        <div className="relative aspect-[9/10] overflow-hidden rounded-[2.5rem]">
          <Image
            src="/hero.svg"
            alt="Ilustración de un living cálido y ordenado"
            fill
            priority
            className="object-cover"
          />
        </div>
      </section>

      {/* Cinta de confianza */}
      <div className="bg-espresso py-4">
        <p className="mx-auto max-w-6xl px-5 text-center text-sm font-medium tracking-wide text-cream/90">
          Envíos a todo Chile · Importación directa de fábrica · Pago seguro
          con Shopify · Garantía de 30 días
        </p>
      </div>

      {/* Colecciones */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-3xl font-semibold md:text-4xl">
          Colecciones
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {collections.map((c, i) => (
            <Link
              key={c.handle}
              href={`/productos?coleccion=${c.handle}`}
              className={`group relative overflow-hidden rounded-3xl p-8 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-linen ${
                ["bg-clay text-cream", "bg-sage text-cream", "bg-linen text-espresso"][i % 3]
              }`}
            >
              <h3 className="font-display text-2xl font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm opacity-85">{c.description}</p>
              <span className="mt-8 inline-block text-sm font-medium transition-transform group-hover:translate-x-1">
                Explorar →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Destacados */}
      <section className="bg-sand/60 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-3xl font-semibold md:text-4xl">
              Los favoritos
            </h2>
            <Link
              href="/productos"
              className="text-sm font-medium text-clay hover:underline"
            >
              Ver todos →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Propuesta de valor */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-10 md:grid-cols-3">
          {valueProps.map((v, i) => (
            <div key={v.title}>
              <span className="font-display text-5xl font-semibold text-linen">
                0{i + 1}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold">
                {v.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-cocoa">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Próximamente */}
      <section id="proximamente" className="bg-espresso py-20 text-cream">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-clay">
            Lo que viene
          </p>
          <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold md:text-4xl">
            Estamos trayendo estos productos. ¿Te avisamos primero?
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {comingSoon.map((p) => (
              <Link
                key={p.id}
                href={`/productos/${p.handle}`}
                className="group flex gap-6 rounded-3xl bg-cream/5 p-6 transition-colors hover:bg-cream/10"
              >
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-sand">
                  <Image
                    src={p.images[0].url}
                    alt={p.images[0].altText}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-display text-xl font-medium">{p.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-cream/70">
                    {p.shortDescription}
                  </p>
                  <span className="mt-3 inline-block text-sm font-medium text-clay transition-transform group-hover:translate-x-1">
                    Quiero saber más →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
