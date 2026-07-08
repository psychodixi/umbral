"use client";

import type { Product } from "@/lib/commerce";
import { useCart } from "./cart-context";

export function AddToCartButton({ product }: { product: Product }) {
  const { addLine } = useCart();

  if (product.comingSoon) {
    return (
      <button
        className="w-full rounded-full border-2 border-espresso px-8 py-4 font-medium text-espresso transition-colors hover:bg-espresso hover:text-cream"
        onClick={() =>
          alert(
            "Demo: aquí se registra el interés del cliente (correo) para avisarle cuando llegue el producto.",
          )
        }
      >
        Avísame cuando llegue
      </button>
    );
  }

  return (
    <button
      onClick={() =>
        addLine({
          productId: product.id,
          handle: product.handle,
          title: product.title,
          image: product.images[0].url,
          unitPrice: product.variants[0].price.amount,
        })
      }
      className="w-full rounded-full bg-clay px-8 py-4 font-medium text-cream transition-colors hover:bg-clay-dark"
    >
      Agregar al carrito
    </button>
  );
}
