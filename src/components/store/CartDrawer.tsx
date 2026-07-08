"use client";

import Image from "next/image";
import { formatCLP } from "@/lib/format";
import { useCart } from "./cart-context";

export function CartDrawer() {
  const { lines, subtotal, isOpen, closeCart, setQuantity, removeLine } =
    useCart();

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-espresso/40"
          onClick={closeCart}
          aria-hidden
        />
      )}

      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md transform flex-col bg-cream shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Carrito de compras"
      >
        <div className="flex items-center justify-between border-b border-linen px-6 py-5">
          <h2 className="font-display text-xl font-semibold">Tu carrito</h2>
          <button
            onClick={closeCart}
            className="rounded-full p-2 text-cocoa transition-colors hover:bg-sand hover:text-espresso"
            aria-label="Cerrar carrito"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <p className="font-display text-lg text-espresso">
              Tu carrito está vacío
            </p>
            <p className="text-sm text-cocoa">
              Los buenos espacios parten con un buen objeto.
            </p>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
              {lines.map((line) => (
                <li key={line.productId} className="flex gap-4">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-sand">
                    <Image
                      src={line.image}
                      alt={line.title}
                      width={80}
                      height={80}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <p className="text-sm font-medium leading-snug">
                      {line.title}
                    </p>
                    <p className="mt-1 text-sm text-cocoa">
                      {formatCLP(line.unitPrice)}
                    </p>
                    <div className="mt-auto flex items-center gap-3">
                      <div className="flex items-center rounded-full border border-linen">
                        <button
                          onClick={() =>
                            setQuantity(line.productId, line.quantity - 1)
                          }
                          className="px-3 py-1 text-cocoa hover:text-clay"
                          aria-label="Quitar uno"
                        >
                          −
                        </button>
                        <span className="min-w-6 text-center text-sm">
                          {line.quantity}
                        </span>
                        <button
                          onClick={() =>
                            setQuantity(line.productId, line.quantity + 1)
                          }
                          className="px-3 py-1 text-cocoa hover:text-clay"
                          aria-label="Agregar uno"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeLine(line.productId)}
                        className="text-xs text-cocoa underline hover:text-clay"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-linen px-6 py-5">
              <div className="flex items-center justify-between text-sm text-cocoa">
                <span>Subtotal</span>
                <span className="font-display text-xl font-semibold text-espresso">
                  {formatCLP(subtotal)}
                </span>
              </div>
              <button
                className="mt-4 w-full rounded-full bg-clay px-6 py-3.5 font-medium text-cream transition-colors hover:bg-clay-dark"
                onClick={() =>
                  alert(
                    "Demo: en producción este botón lleva al checkout seguro de Shopify (pagos con tarjeta, Webpay y boleta electrónica).",
                  )
                }
              >
                Ir a pagar · {formatCLP(subtotal)}
              </button>
              <p className="mt-3 text-center text-xs text-cocoa">
                Pago procesado de forma segura por Shopify · Webpay, tarjetas y
                más
              </p>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
