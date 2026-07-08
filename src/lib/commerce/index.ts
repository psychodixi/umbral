import type { CommerceProvider } from "./provider";
import { mockProvider } from "./mock";

/**
 * Punto único de acceso a datos para toda la UI.
 * Cuando exista la tienda Shopify, aquí se cambia mockProvider
 * por shopifyProvider y el resto de la app no se toca.
 */
export function getCommerce(): CommerceProvider {
  return mockProvider;
}

export * from "./types";
