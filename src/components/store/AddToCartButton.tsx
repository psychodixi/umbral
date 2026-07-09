"use client";

import type { Product } from "@/lib/commerce";
import { NotifyMeButton } from "./NotifyMeButton";
import { useCart } from "./cart-context";

export function AddToCartButton({ product }: { product: Product }) {
  const { addLine } = useCart();

  if (product.availability !== "disponible") {
    return (
      <NotifyMeButton
        productId={product.id}
        productTitle={product.title}
        availability={product.availability}
      />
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
      className="w-full rounded-full bg-clay px-8 py-4 font-medium text-cream transition-all hover:bg-clay-dark hover:shadow-lg hover:shadow-clay/25"
    >
      Agregar al carrito
    </button>
  );
}
