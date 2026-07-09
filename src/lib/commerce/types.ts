/**
 * Tipos calcados al modelo de datos de Shopify (Storefront + Admin API),
 * para que reemplazar el MockProvider por un ShopifyProvider no toque la UI.
 */

export type Money = {
  amount: number;
  currencyCode: "CLP";
};

export type ProductImage = {
  url: string;
  altText: string;
};

export type ProductVariant = {
  id: string;
  title: string;
  sku: string;
  price: Money;
  availableForSale: boolean;
};

export type Collection = {
  handle: string;
  title: string;
  description: string;
  image: string;
};

/**
 * Estado comercial del producto (mecánica de escasez):
 * - disponible: se puede comprar
 * - agotado: existió y se vendió — prueba social, se puede pedir aviso de reposición
 * - proximamente: llamativo para testear interés, aún no llega
 */
export type Availability = "disponible" | "agotado" | "proximamente";

export type ProductRating = {
  value: number; // 0-5
  count: number;
};

export type Product = {
  id: string;
  handle: string;
  title: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  collectionHandle: string;
  tags: string[];
  images: ProductImage[];
  variants: ProductVariant[];
  featured: boolean;
  availability: Availability;
  /** Reseñas simuladas en la demo; en producción vienen de una app de reviews. */
  rating: ProductRating | null;
};

/* ── Datos administrativos (equivalen a Admin API / metafields) ── */

export type Supplier = {
  name: string;
  country: string;
};

export type InventoryItem = {
  productId: string;
  handle: string;
  title: string;
  sku: string;
  stock: number;
  /** Bajo este umbral se considera stock crítico. */
  criticalThreshold: number;
  costPerUnit: Money;
  price: Money;
  supplier: Supplier;
};

export type OrderStatus = "pagado" | "preparando" | "despachado" | "entregado";

export type OrderLine = {
  productId: string;
  handle: string;
  title: string;
  sku: string;
  quantity: number;
  unitPrice: Money;
  supplier: Supplier;
};

export type Order = {
  id: string;
  number: number;
  date: string; // ISO yyyy-mm-dd
  customer: {
    name: string;
    email: string;
    comuna: string;
    region: string;
  };
  lines: OrderLine[];
  total: Money;
  status: OrderStatus;
  carrier: "Starken" | "BlueExpress" | null;
  trackingCode: string | null;
};

export type DailySales = {
  date: string; // ISO yyyy-mm-dd
  revenue: number;
  orders: number;
};
