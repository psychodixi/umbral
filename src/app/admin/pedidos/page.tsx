import Link from "next/link";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { getCommerce } from "@/lib/commerce";
import { formatCLP, formatShortDate } from "@/lib/format";

export const metadata = { title: "Pedidos" };

export default async function OrdersPage() {
  const orders = await getCommerce().getOrders();

  return (
    <>
      <header>
        <h1 className="text-2xl font-semibold">Pedidos</h1>
        <p className="mt-1 text-sm text-espresso/55">
          {orders.length} pedidos en los últimos 30 días
        </p>
      </header>

      <section className="mt-6 rounded-2xl border border-espresso/8 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-espresso/8 text-left text-xs uppercase tracking-wide text-espresso/50">
                <th className="px-5 py-3.5 font-medium">Pedido</th>
                <th className="px-5 py-3.5 font-medium">Fecha</th>
                <th className="px-5 py-3.5 font-medium">Cliente</th>
                <th className="px-5 py-3.5 font-medium">Destino</th>
                <th className="px-5 py-3.5 font-medium text-right">Ítems</th>
                <th className="px-5 py-3.5 font-medium text-right">Total</th>
                <th className="px-5 py-3.5 font-medium">Estado</th>
                <th className="px-5 py-3.5 font-medium">Transporte</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr
                  key={o.id}
                  className="border-b border-espresso/5 last:border-0 hover:bg-paper/60"
                >
                  <td className="px-5 py-3">
                    <Link
                      href={`/admin/pedidos/${o.id}`}
                      className="font-medium text-clay hover:underline"
                    >
                      #{o.number}
                    </Link>
                  </td>
                  <td className="px-5 py-3 text-espresso/70">
                    {formatShortDate(o.date)}
                  </td>
                  <td className="px-5 py-3">{o.customer.name}</td>
                  <td className="px-5 py-3 text-espresso/70">
                    {o.customer.comuna}, {o.customer.region}
                  </td>
                  <td className="px-5 py-3 text-right" style={{ fontVariantNumeric: "tabular-nums" }}>
                    {o.lines.reduce((s, l) => s + l.quantity, 0)}
                  </td>
                  <td className="px-5 py-3 text-right font-medium" style={{ fontVariantNumeric: "tabular-nums" }}>
                    {formatCLP(o.total.amount)}
                  </td>
                  <td className="px-5 py-3">
                    <StatusBadge status={o.status} />
                  </td>
                  <td className="px-5 py-3 text-espresso/70">
                    {o.carrier ? (
                      <span>
                        {o.carrier}
                        <span className="ml-1.5 text-xs text-espresso/45" style={{ fontVariantNumeric: "tabular-nums" }}>
                          {o.trackingCode}
                        </span>
                      </span>
                    ) : (
                      "—"
                    )}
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
