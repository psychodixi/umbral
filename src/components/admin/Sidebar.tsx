"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { brand } from "@/lib/brand";

const links = [
  {
    href: "/admin",
    label: "Resumen",
    icon: (
      <path d="M3 13h8V3H3v10Zm0 8h8v-6H3v6Zm10 0h8V11h-8v10Zm0-18v6h8V3h-8Z" />
    ),
  },
  {
    href: "/admin/pedidos",
    label: "Pedidos",
    icon: (
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4H6Zm0 4h12M16 10a4 4 0 0 1-8 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    ),
  },
  {
    href: "/admin/productos",
    label: "Productos",
    icon: (
      <path d="m12 2 9 4.9V17L12 22l-9-5V6.9L12 2Zm0 2.3L5 8v8.2l7 3.9 7-3.9V8l-7-3.7Z" />
    ),
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-white/10 bg-ink text-paper md:min-h-screen md:w-60 md:border-b-0">
      <div className="px-6 py-6">
        <Link href="/admin" className="font-display text-xl font-semibold">
          {brand.name}
          <span className="text-clay">.</span>
        </Link>
        <p className="mt-1 text-xs uppercase tracking-widest text-paper/50">
          Panel interno
        </p>
      </div>

      <nav className="flex gap-1 overflow-x-auto px-3 pb-4 md:flex-col md:pb-0">
        {links.map((l) => {
          const active =
            l.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(l.href);
          return (
            <Link
              key={l.href}
              href={l.href}
              className={`flex items-center gap-3 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-white/10 text-paper"
                  : "text-paper/60 hover:bg-white/5 hover:text-paper"
              }`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                {l.icon}
              </svg>
              {l.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto hidden px-6 py-6 md:block">
        <Link
          href="/"
          className="text-xs text-paper/50 transition-colors hover:text-paper"
        >
          ← Volver a la tienda
        </Link>
        <p className="mt-3 rounded-lg border border-white/10 px-3 py-2 text-[11px] leading-relaxed text-paper/40">
          Demo interna · datos simulados. En producción se conecta a Shopify
          Admin API.
        </p>
      </div>
    </aside>
  );
}
