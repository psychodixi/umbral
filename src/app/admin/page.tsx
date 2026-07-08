import Link from "next/link";
import { SalesChart } from "@/components/admin/SalesChart";
import { StatCard } from "@/components/admin/StatCard";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { getCommerce } from "@/lib/commerce";
import { formatCLP, formatShortDate } from "@/lib/format";

export default async function AdminHomePage() {
  const commerce = getCommerce();
  const [orders, sales, inventory] = await Promise.all([
    commerce.getOrders(),
    commerce.getDailySales(30),
    commerce.getInventory(),
  ]);

  const totalRevenue = sales.reduce((s, d) => s + d.revenue, 0);
  const totalOrders = sales.reduce((s, d) => s + d.orders, 0);
  const today = sales[sales.length - 1];
  const yesterday = sales[sales.length - 2];
  const avgTicket = totalOrders ? Math.round(totalRevenue / totalOrders) : 0;

  const firstHalf = sales.slice(0, 15).reduce((s, d) => s + d.revenue, 0);
  const secondHalf = sales.slice(15).reduce((s, d) => s + d.revenue, 0);
  const growth = firstHalf
    ? Math.round(((secondHalf - firstHalf) / firstHalf) * 100)
    : 0;

  const todayDelta = yesterday?.revenue
    ? Math.round(((today.revenue - yesterday.revenue) / yesterday.revenue) * 100)
    : 0;

  // Top productos por ingresos (desde los pedidos)
  const byProduct = new Map<string, { title: string; units: number; revenue: number }>();
  for (const o of orders) {
    for (const l of o.lines) {
      const acc = byProduct.get(l.productId) ?? {
        title: l.title,
        units: 0,
        revenue: 0,
      };
      acc.units += l.quantity;
      acc.revenue += l.quantity * l.unitPrice.amount;
      byProduct.set(l.productId, acc);
    }
  }
  const topProducts = [...byProduct.values()]
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 4);
  const maxRevenue = topProducts[0]?.revenue ?? 1;

  const critical = inventory.filter(
    (i) => i.criticalThreshold > 0 && i.stock <= i.criticalThreshold,
  );
  const recentOrders = orders.slice(0, 6);

  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Resumen</h1>
          <p className="mt-1 text-sm text-espresso/55">
            Últimos 30 días · actualizado hoy
          </p>
        </div>
        <Link
          href="/admin/pedidos"
          className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-clay"
        >
          Ver pedidos
        </Link>
      </header>

      {/* Alertas de stock crítico */}
      {critical.length > 0 && (
        <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-red-900">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
              <path d="M12 9v4M12 17h.01" />
            </svg>
            Stock crítico ({critical.length})
          </div>
          <ul className="mt-2 space-y-1 text-sm text-red-900/80">
            {critical.map((i) => (
              <li key={i.sku}>
                <strong>{i.title}</strong> — quedan {i.stock} unidades (umbral:{" "}
                {i.criticalThreshold}). Proveedor: {i.supplier.name}.
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Stat tiles */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Ventas últimos 30 días"
          value={formatCLP(totalRevenue)}
          delta={`${growth >= 0 ? "+" : ""}${growth}%`}
          deltaGood={growth >= 0}
          hint="vs 15 días previos"
        />
        <StatCard
          label="Ventas de hoy"
          value={formatCLP(today.revenue)}
          delta={`${todayDelta >= 0 ? "+" : ""}${todayDelta}%`}
          deltaGood={todayDelta >= 0}
          hint="vs ayer"
        />
        <StatCard
          label="Pedidos (30 días)"
          value={String(totalOrders)}
          hint={`${today.orders} hoy`}
        />
        <StatCard
          label="Ticket promedio"
          value={formatCLP(avgTicket)}
          hint="por pedido"
        />
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        {/* Gráfico de ventas */}
        <section className="rounded-2xl border border-espresso/8 bg-white p-5 xl:col-span-2">
          <h2 className="text-sm font-semibold">Ventas diarias (CLP)</h2>
          <p className="text-xs text-espresso/50">Últimos 30 días</p>
          <div className="mt-4">
            <SalesChart data={sales} />
          </div>
        </section>

        {/* Top productos */}
        <section className="rounded-2xl border border-espresso/8 bg-white p-5">
          <h2 className="text-sm font-semibold">Top productos</h2>
          <p className="text-xs text-espresso/50">Por ingresos, últimos 30 días</p>
          <ul className="mt-5 space-y-4">
            {topProducts.map((p) => (
              <li key={p.title}>
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="truncate font-medium">{p.title}</span>
                  <span className="shrink-0 text-espresso/60" style={{ fontVariantNumeric: "tabular-nums" }}>
                    {formatCLP(p.revenue)}
                  </span>
                </div>
                <div className="mt-1.5 h-3 rounded-r-[4px] bg-paper">
                  <div
                    className="h-full rounded-r-[4px] bg-clay"
                    style={{ width: `${(p.revenue / maxRevenue) * 100}%` }}
                  />
                </div>
                <p className="mt-1 text-xs text-espresso/50">
                  {p.units} unidades
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Últimos pedidos */}
      <section className="mt-6 rounded-2xl border border-espresso/8 bg-white">
        <div className="flex items-center justify-between px-5 pt-5">
          <div>
            <h2 className="text-sm font-semibold">Últimos pedidos</h2>
            <p className="text-xs text-espresso/50">Los 6 más recientes</p>
          </div>
          <Link
            href="/admin/pedidos"
            className="text-sm font-medium text-clay hover:underline"
          >
            Ver todos →
          </Link>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-y border-espresso/8 text-left text-xs uppercase tracking-wide text-espresso/50">
                <th className="px-5 py-3 font-medium">Pedido</th>
                <th className="px-5 py-3 font-medium">Fecha</th>
                <th className="px-5 py-3 font-medium">Cliente</th>
                <th className="px-5 py-3 font-medium text-right">Total</th>
                <th className="px-5 py-3 font-medium">Estado</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((o) => (
                <tr key={o.id} className="border-b border-espresso/5 last:border-0 hover:bg-paper/60">
                  <td className="px-5 py-3">
                    <Link href={`/admin/pedidos/${o.id}`} className="font-medium text-clay hover:underline">
                      #{o.number}
                    </Link>
                  </td>
                  <td className="px-5 py-3 text-espresso/70">{formatShortDate(o.date)}</td>
                  <td className="px-5 py-3">{o.customer.name}</td>
                  <td className="px-5 py-3 text-right" style={{ fontVariantNumeric: "tabular-nums" }}>
                    {formatCLP(o.total.amount)}
                  </td>
                  <td className="px-5 py-3">
                    <StatusBadge status={o.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
