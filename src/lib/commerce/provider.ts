import type {
  Collection,
  DailySales,
  InventoryItem,
  Order,
  Product,
} from "./types";

/**
 * Contrato entre la UI y la fuente de datos.
 *
 * Hoy lo implementa MockProvider (datos simulados con seed fija).
 * En producción lo implementará ShopifyProvider:
 *  - métodos de tienda  → Shopify Storefront API
 *  - métodos de admin   → Shopify Admin API (GraphQL)
 */
export interface CommerceProvider {
  // Tienda
  getCollections(): Promise<Collection[]>;
  getProducts(collectionHandle?: string): Promise<Product[]>;
  getProduct(handle: string): Promise<Product | null>;

  // Admin
  getInventory(): Promise<InventoryItem[]>;
  getOrders(): Promise<Order[]>;
  getOrder(id: string): Promise<Order | null>;
  getDailySales(days: number): Promise<DailySales[]>;
}
