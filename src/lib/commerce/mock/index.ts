import type { CommerceProvider } from "../provider";
import { collections, inventory, products } from "./catalog";
import { dailySales, orders } from "./orders";

export const mockProvider: CommerceProvider = {
  async getCollections() {
    return collections;
  },
  async getProducts(collectionHandle?: string) {
    if (!collectionHandle) return products;
    return products.filter((p) => p.collectionHandle === collectionHandle);
  },
  async getProduct(handle: string) {
    return products.find((p) => p.handle === handle) ?? null;
  },
  async getInventory() {
    return inventory;
  },
  async getOrders() {
    return orders;
  },
  async getOrder(id: string) {
    return orders.find((o) => o.id === id) ?? null;
  },
  async getDailySales(days: number) {
    return dailySales(days);
  },
};
