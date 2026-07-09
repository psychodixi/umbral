import Image from "next/image";
import Link from "next/link";
import { NotifyMeButton } from "@/components/store/NotifyMeButton";
import { ProductCard } from "@/components/store/ProductCard";
import { Rating } from "@/components/store/Rating";
import { Reveal } from "@/components/store/Reveal";
import { ShopTheLook } from "@/components/store/ShopTheLook";
import { brand } from "@/lib/brand";
import { getCommerce } from "@/lib/commerce";
import { formatCLP } from "@/lib/format";

const trustItems = [
  "Envíos a todo Chile",
  "Importación directa de fábrica",
  "Pago seguro con Shopify",
  "Garantía de 30 días",
  "Despacho el mismo día en RM",
];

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
  const upcoming = products.filter((p) => p.availability !== "disponible");
  const spotlight =
    featured.find((p) => p.handle === "dispensador-mascotas") ?? featured[0];

  return (
    <>
      {/* Hero full-bleed: el gancho de los primeros 5-10 segundos */}
      <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
        <Image
          src="/photos/hero.jpg"
          alt="Living cálido y ordenado con objetos Umbral"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/25 to-espresso/20"
          aria-hidden
        />

        <div className="relative mx-auto w-full max-w-6xl px-5 pb-10 pt-32 sm:pb-16">
          <p
            className="animate-fade-up text-xs font-semibold uppercase tracking-[0.25em] text-cream/80 sm:text-sm"
            style={{ animationDelay: "80ms" }}
          >
            Objetos para el hogar · Importación directa
          </p>
          <h1
            className="animate-fade-up mt-4 max-w-2xl font-display text-5xl font-semibold leading-[1.02] tracking-tight text-cream sm:text-7xl"
            style={{ animationDelay: "180ms" }}
          >
            Tu casa, en orden y{" "}
            <span className="italic text-[#f6c39a]">con alma.</span>
          </h1>
          <p
            className="animate-fade-up mt-5 max-w-md text-base leading-relaxed text-cream/85 sm:text-lg"
            style={{ animationDelay: "280ms" }}
          >
            {brand.tagline}. Pocos productos, elegidos de verdad.
          </p>

          <div
            className="animate-fade-up mt-7 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "380ms" }}
          >
            <Link
              href="/productos"
              className="rounded-full bg-cream px-7 py-3.5 font-medium text-espresso transition-all hover:bg-clay hover:text-cream sm:px-8 sm:py-4"
            >
              Comprar ahora
            </Link>
            <Link
              href="#proximamente"
              className="rounded-full border border-cream/40 px-7 py-3.5 font-medium text-cream backdrop-blur transition-colors hover:bg-cream/10 sm:px-8 sm:py-4"
            >
              Lo que viene
            </Link>
          </div>

          {/* Producto destacado visible sin scroll: qué venden, cuánto cuesta, dónde comprarlo */}
          <Link
            href={`/productos/${spotlight.handle}`}
            className="animate-fade-up group mt-7 inline-flex items-center gap-4 rounded-2xl bg-cream/95 p-3 pr-5 shadow-xl backdrop-blur transition-transform hover:-translate-y-0.5 sm:mt-9"
            style={{ animationDelay: "480ms" }}
          >
            <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
              <Image
                src={spotlight.images[0].url}
                alt={spotlight.images[0].altText}
                fill
                sizes="64px"
                className="object-cover"
              />
            </span>
            <span>
              <span className="block text-[11px] font-semibold uppercase tracking-wide text-clay">
                Lo más vendido
              </span>
              <span className="block max-w-56 text-sm font-medium leading-snug text-espresso">
                {spotlight.title}
              </span>
              <span className="mt-0.5 flex items-center gap-2 text-sm">
                <span className="font-semibold text-espresso">
                  {formatCLP(spotlight.variants[0].price.amount)}
                </span>
                {spotlight.rating && (
                  <Rating rating={spotlight.rating} showCount={false} />
                )}
              </span>
            </span>
            <span className="ml-2 text-clay transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </section>

      {/* Cinta de confianza en movimiento */}
      <div className="overflow-hidden bg-espresso py-3.5">
        <div className="animate-marquee flex w-max items-center gap-10">
          {[...trustItems, ...trustItems].map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-10 whitespace-nowrap text-sm font-medium tracking-wide text-cream/85"
            >
              {item}
              <span className="text-clay" aria-hidden>
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Favoritos */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-clay">
                Los favoritos
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold md:text-4xl">
                Lo que la gente ama
              </h2>
            </div>
            <Link
              href="/productos"
              className="hidden text-sm font-medium text-clay hover:underline sm:block"
            >
              Ver todos →
            </Link>
          </div>
        </Reveal>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p.id} delay={i * 120}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Colecciones con foto */}
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <Reveal>
          <h2 className="font-display text-3xl font-semibold md:text-4xl">
            Colecciones
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {collections.map((c, i) => (
            <Reveal key={c.handle} delay={i * 120}>
              <Link
                href={`/productos?coleccion=${c.handle}`}
                className="group relative block overflow-hidden rounded-3xl"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={c.image}
                    alt={c.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div
                  className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-espresso/10 to-transparent"
                  aria-hidden
                />
                <div className="absolute inset-x-0 bottom-0 p-6 text-cream">
                  <h3 className="font-display text-2xl font-semibold">
                    {c.title}
                  </h3>
                  <p className="mt-1 text-sm text-cream/80">{c.description}</p>
                  <span className="mt-3 inline-block text-sm font-medium transition-transform group-hover:translate-x-1">
                    Explorar →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Shop the look */}
      <section className="bg-sand/60 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-clay">
              Shop the look
            </p>
            <h2 className="mt-2 max-w-lg font-display text-3xl font-semibold md:text-4xl">
              Un espacio real, armado con Umbral
            </h2>
            <p className="mt-3 max-w-md text-cocoa">
              Pasa el cursor por los puntos y descubre qué hay detrás de cada
              detalle.
            </p>
          </Reveal>
          <Reveal delay={150} className="mt-8">
            <ShopTheLook
              products={products}
              hotspots={[
                { handle: "difusor-aromatico-madera", x: 63, y: 62 },
                { handle: "cajonera-apilable-transparente", x: 44, y: 48 },
                { handle: "organizador-giratorio-especias", x: 13, y: 47 },
              ]}
            />
          </Reveal>
        </div>
      </section>

      {/* Manifiesto */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-10 md:grid-cols-3">
          {valueProps.map((v, i) => (
            <Reveal key={v.title} delay={i * 120}>
              <span className="font-display text-5xl font-semibold text-linen">
                0{i + 1}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold">
                {v.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-cocoa">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Próximamente y agotados: la mecánica de escasez */}
      <section id="proximamente" className="bg-espresso py-20 text-cream">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f6c39a]">
              Lo que viene
            </p>
            <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold md:text-4xl">
              Se agotan antes de llegar. ¿Te avisamos primero?
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {upcoming.map((p, i) => (
              <Reveal key={p.id} delay={i * 120}>
                <div className="flex h-full flex-col rounded-3xl bg-cream/5 p-5 ring-1 ring-cream/10 transition-colors hover:bg-cream/10">
                  <Link
                    href={`/productos/${p.handle}`}
                    className="relative block aspect-[16/10] overflow-hidden rounded-2xl"
                  >
                    <Image
                      src={p.images[0].url}
                      alt={p.images[0].altText}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <span
                      className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide ${
                        p.availability === "agotado"
                          ? "bg-clay text-cream"
                          : "bg-cream text-espresso"
                      }`}
                    >
                      {p.availability === "agotado" ? "Agotado" : "Próximamente"}
                    </span>
                  </Link>
                  <h3 className="mt-4 font-display text-xl font-medium leading-snug">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm text-cream/70">
                    {p.shortDescription}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-3 pt-1">
                    <NotifyMeButton
                      productId={p.id}
                      productTitle={p.title}
                      availability={p.availability}
                      compact
                    />
                    <span className="text-sm text-cream/60">
                      {formatCLP(p.variants[0].price.amount)}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Historia de marca */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2">
        <Reveal>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem]">
            <Image
              src="/photos/umbral-puerta.jpg"
              alt="Puerta blanca abierta hacia una habitación luminosa"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={150}>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-clay">
            ¿Por qué {brand.name}?
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight md:text-4xl">
            El umbral es donde termina la calle y empieza tu mundo.
          </h2>
          <p className="mt-4 leading-relaxed text-cocoa">
            Creemos que una casa ordenada se siente más grande, más tranquila y
            más tuya. Por eso no vendemos de todo: buscamos, probamos y traemos
            solo los objetos que cruzan ese umbral.
          </p>
          <Link
            href="/productos"
            className="mt-6 inline-block rounded-full bg-espresso px-8 py-4 font-medium text-cream transition-colors hover:bg-clay"
          >
            Conoce los productos
          </Link>
        </Reveal>
      </section>
    </>
  );
}
