"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { brand } from "@/lib/brand";
import { useCart } from "./cart-context";

const nav = [
  { href: "/productos", label: "Todos" },
  { href: "/productos?coleccion=organizacion", label: "Organización" },
  { href: "/productos?coleccion=cocina", label: "Cocina" },
  { href: "/productos?coleccion=mascotas", label: "Mascotas" },
];

export function Header() {
  const { count, openCart } = useCart();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Sobre el hero de la home el header flota transparente; al hacer scroll se vuelve sólido
  const overHero = pathname === "/" && !scrolled;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          overHero
            ? "bg-transparent text-cream"
            : "border-b border-linen bg-cream/90 text-espresso shadow-sm shadow-espresso/5 backdrop-blur"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <Link
            href="/"
            className="font-display text-2xl font-semibold tracking-tight"
          >
            {brand.name}
            <span className="text-clay">.</span>
          </Link>

          <nav
            className={`hidden items-center gap-7 text-sm md:flex ${
              overHero ? "text-cream/85" : "text-cocoa"
            }`}
          >
            {nav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`transition-colors ${
                  overHero ? "hover:text-cream" : "hover:text-clay"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            onClick={openCart}
            className={`relative flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              overHero
                ? "border-cream/40 bg-cream/10 text-cream backdrop-blur hover:bg-cream hover:text-espresso"
                : "border-espresso/15 bg-white/60 text-espresso hover:border-clay hover:text-clay"
            }`}
            aria-label="Abrir carrito"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            Carrito
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-clay px-1.5 text-xs font-bold text-cream">
                {count}
              </span>
            )}
          </button>
        </div>

        {!overHero && (
          <nav className="flex items-center gap-5 overflow-x-auto px-5 pb-3 text-sm text-cocoa md:hidden">
            {nav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="whitespace-nowrap transition-colors hover:text-clay"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      {/* Compensa la altura del header fijo fuera de la home */}
      {pathname !== "/" && <div className="h-[104px] md:h-[68px]" aria-hidden />}
    </>
  );
}
