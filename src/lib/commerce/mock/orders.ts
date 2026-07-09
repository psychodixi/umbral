import type { DailySales, Order, OrderStatus } from "../types";
import { inventory, products } from "./catalog";

/**
 * Pedidos simulados de los últimos 30 días, generados con seed fija
 * para que la demo sea siempre reproducible.
 */

// mulberry32: PRNG determinístico simple
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(20260708);

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(rand() * arr.length)];
}

const firstNames = [
  "Camila", "Matías", "Valentina", "Benjamín", "Francisca", "Joaquín",
  "Antonia", "Vicente", "Catalina", "Diego", "Josefa", "Tomás",
  "Isidora", "Lucas", "Constanza", "Felipe", "Amanda", "Cristóbal",
];
const lastNames = [
  "González", "Muñoz", "Rojas", "Díaz", "Pérez", "Soto", "Contreras",
  "Silva", "Martínez", "Sepúlveda", "Morales", "Rodríguez", "López",
  "Fuentes", "Hernández", "Torres", "Araya", "Flores",
];
const comunas: Array<[string, string]> = [
  ["Providencia", "RM"], ["Ñuñoa", "RM"], ["Las Condes", "RM"],
  ["Maipú", "RM"], ["La Florida", "RM"], ["Puente Alto", "RM"],
  ["Santiago Centro", "RM"], ["Viña del Mar", "Valparaíso"],
  ["Valparaíso", "Valparaíso"], ["Concepción", "Biobío"],
  ["Temuco", "La Araucanía"], ["Antofagasta", "Antofagasta"],
  ["La Serena", "Coquimbo"], ["Rancagua", "O'Higgins"],
  ["Puerto Montt", "Los Lagos"], ["Talca", "Maule"],
];

// El historial incluye lo que se vendió: disponibles y el agotado (se vendió entero)
const sellable = products.filter((p) => p.availability !== "proximamente");
const supplierByProduct = new Map(inventory.map((i) => [i.productId, i.supplier]));

function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function buildOrders(): Order[] {
  const orders: Order[] = [];
  const today = new Date();
  let orderNumber = 1000;

  for (let daysAgo = 29; daysAgo >= 0; daysAgo--) {
    const date = new Date(today);
    date.setDate(today.getDate() - daysAgo);
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;

    // Tendencia creciente hacia el presente + más movimiento el fin de semana
    const growth = 1 + (29 - daysAgo) / 22;
    const base = isWeekend ? 3.2 : 2.1;
    const count = Math.max(0, Math.round(base * growth + (rand() - 0.5) * 3));

    for (let i = 0; i < count; i++) {
      orderNumber += 1 + Math.floor(rand() * 2);
      const name = `${pick(firstNames)} ${pick(lastNames)}`;
      const [comuna, region] = pick(comunas);

      const lineCount = rand() < 0.75 ? 1 : 2;
      const chosen = new Set<string>();
      const lines = [];
      for (let l = 0; l < lineCount; l++) {
        let product = pick(sellable);
        if (chosen.has(product.id)) product = pick(sellable);
        if (chosen.has(product.id)) continue;
        chosen.add(product.id);
        const variant = product.variants[0];
        lines.push({
          productId: product.id,
          handle: product.handle,
          title: product.title,
          sku: variant.sku,
          quantity: rand() < 0.8 ? 1 : 2,
          unitPrice: variant.price,
          supplier: supplierByProduct.get(product.id)!,
        });
      }
      if (lines.length === 0) continue;

      const total = lines.reduce(
        (sum, l) => sum + l.unitPrice.amount * l.quantity,
        0,
      );

      let status: OrderStatus;
      if (daysAgo >= 5) status = "entregado";
      else if (daysAgo >= 2) status = rand() < 0.7 ? "entregado" : "despachado";
      else if (daysAgo === 1) status = rand() < 0.5 ? "despachado" : "preparando";
      else status = rand() < 0.6 ? "pagado" : "preparando";

      const shipped = status === "despachado" || status === "entregado";
      const carrier = shipped ? (rand() < 0.55 ? "Starken" : "BlueExpress") : null;

      orders.push({
        id: `order-${orderNumber}`,
        number: orderNumber,
        date: isoDate(date),
        customer: {
          name,
          email: `${name.toLowerCase().replace(/[^a-z]+/g, ".")}@gmail.com`,
          comuna,
          region,
        },
        lines,
        total: { amount: total, currencyCode: "CLP" },
        status,
        carrier,
        trackingCode: carrier
          ? `${carrier === "Starken" ? "STK" : "BX"}-${String(
              Math.floor(rand() * 90000000) + 10000000,
            )}`
          : null,
      });
    }
  }

  return orders.reverse(); // más recientes primero
}

export const orders: Order[] = buildOrders();

export function dailySales(days: number): DailySales[] {
  const today = new Date();
  const series: DailySales[] = [];
  for (let daysAgo = days - 1; daysAgo >= 0; daysAgo--) {
    const date = new Date(today);
    date.setDate(today.getDate() - daysAgo);
    const iso = isoDate(date);
    const dayOrders = orders.filter((o) => o.date === iso);
    series.push({
      date: iso,
      revenue: dayOrders.reduce((s, o) => s + o.total.amount, 0),
      orders: dayOrders.length,
    });
  }
  return series;
}
