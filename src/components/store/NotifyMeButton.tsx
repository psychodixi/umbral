"use client";

import { useState } from "react";
import type { Availability } from "@/lib/commerce";

/**
 * Captura el interés del cliente por un producto agotado o próximo.
 * Demo: guarda en localStorage. Producción: se conecta a Shopify
 * (app back-in-stock) para el aviso real por correo.
 */
export function NotifyMeButton({
  productId,
  productTitle,
  availability,
  compact = false,
}: {
  productId: string;
  productTitle: string;
  availability: Availability;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const isAgotado = availability === "agotado";
  const cta = isAgotado ? "Avísame cuando vuelva" : "Avísame cuando llegue";

  function submit() {
    if (!/.+@.+\..+/.test(email)) return;
    try {
      const key = "umbral-avisame";
      const prev = JSON.parse(localStorage.getItem(key) ?? "[]");
      prev.push({ productId, email, date: new Date().toISOString() });
      localStorage.setItem(key, JSON.stringify(prev));
    } catch {
      // demo: si localStorage falla, solo mostramos la confirmación
    }
    setDone(true);
  }

  function close() {
    setOpen(false);
    setTimeout(() => {
      setDone(false);
      setEmail("");
    }, 300);
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={
          compact
            ? "rounded-full border border-cream/40 px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-cream hover:text-espresso"
            : "w-full rounded-full border-2 border-espresso px-8 py-4 font-medium text-espresso transition-colors hover:bg-espresso hover:text-cream"
        }
      >
        {cta}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-5"
          role="dialog"
          aria-modal="true"
          aria-label={`Aviso de disponibilidad para ${productTitle}`}
        >
          <div
            className="absolute inset-0 bg-espresso/50 backdrop-blur-sm"
            onClick={close}
            aria-hidden
          />
          <div className="relative w-full max-w-md rounded-3xl bg-cream p-8 text-espresso shadow-2xl">
            <button
              onClick={close}
              className="absolute right-5 top-5 rounded-full p-2 text-cocoa transition-colors hover:bg-sand"
              aria-label="Cerrar"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>

            {done ? (
              <div className="py-6 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage/20">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-sage" aria-hidden>
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <h3 className="mt-4 font-display text-2xl font-semibold">
                  ¡Listo!
                </h3>
                <p className="mt-2 text-sm text-cocoa">
                  Serás de los primeros en saber cuando{" "}
                  <strong>{productTitle}</strong>{" "}
                  {isAgotado ? "vuelva a stock" : "llegue a Umbral"}.
                </p>
              </div>
            ) : (
              <>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clay">
                  {isAgotado ? "Agotado por ahora" : "Muy pronto"}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold leading-snug">
                  {productTitle}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-cocoa">
                  Déjanos tu correo y te avisamos{" "}
                  {isAgotado
                    ? "apenas vuelva a estar disponible."
                    : "apenas llegue, antes que a nadie."}
                </p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && submit()}
                    placeholder="tu@correo.cl"
                    className="w-full flex-1 rounded-full border border-linen bg-white px-5 py-3 text-sm outline-none transition-colors focus:border-clay"
                  />
                  <button
                    onClick={submit}
                    className="rounded-full bg-clay px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-clay-dark"
                  >
                    Avisarme
                  </button>
                </div>
                <p className="mt-3 text-center text-[11px] text-cocoa/70">
                  Solo te escribimos para esto. Nada de spam.
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
