import Link from "next/link";
import { brand } from "@/lib/brand";

export function Footer() {
  return (
    <footer className="border-t border-linen bg-sand">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-2xl font-semibold">
            {brand.name}
            <span className="text-clay">.</span>
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-cocoa">
            {brand.description}
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-espresso">
            Tienda
          </p>
          <ul className="mt-3 space-y-2 text-sm text-cocoa">
            <li><Link href="/productos" className="hover:text-clay">Todos los productos</Link></li>
            <li><Link href="/productos?coleccion=organizacion" className="hover:text-clay">Organización</Link></li>
            <li><Link href="/productos?coleccion=cocina" className="hover:text-clay">Cocina</Link></li>
            <li><Link href="/productos?coleccion=mascotas" className="hover:text-clay">Mascotas</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-espresso">
            Contacto
          </p>
          <ul className="mt-3 space-y-2 text-sm text-cocoa">
            <li>{brand.email}</li>
            <li>Instagram {brand.instagram}</li>
            <li>{brand.city}</li>
            <li>Despachos con Starken y BlueExpress</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-linen/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-cocoa md:flex-row">
          <p>
            © {new Date().getFullYear()} {brand.name} · Pagos seguros
            procesados por Shopify
          </p>
          <p className="rounded-full border border-cocoa/30 px-3 py-1">
            Demo interna · datos simulados
          </p>
        </div>
      </div>
    </footer>
  );
}
