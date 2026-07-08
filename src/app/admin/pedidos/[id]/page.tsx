import Link from "next/link";
import { notFound } from "next/navigation";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { getCommerce } from "@/lib/commerce";
import { formatCLP, formatFullDate } from "@/lib/format";

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await getCommerce().getOrder(id);
  if (!order) notFound();

  return (
    <>
      <Link
        href="/admin/pedidos"
        className="text-sm text-espresso/55 hover:text-clay"
      >
        ← Volver a pedidos
      </Link>

      <header className="mt-3 flex flex-wrap items-center gap-4">
        <h1 className="text-2xl font-semibold">Pedido #{order.number}</h1>
        <StatusBadge status={order.status} />
      </header>
      <p className="mt-1 text-sm text-espresso/55">
        {formatFullDate(order.date)}
      </p>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {/* Productos: trazabilidad completa para reclamos */}
        <section className="rounded-2xl border border-espresso/8 bg-white lg:col-span-2">
          <h2 className="px-5 pt-5 text-sm font-semibold">Productos</h2>
          <p className="px-5 text-xs text-espresso/50">
            Con SKU y proveedor para trazabilidad ante reclamos
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-y border-espresso/8 text-left text-xs uppercase tracking-wide text-espresso/50">
                  <th className="px-5 py-3 font-medium">Producto</th>
                  <th className="px-5 py-3 font-medium">SKU</th>
                  <th className="px-5 py-3 font-medium">Proveedor</th>
                  <th className="px-5 py-3 font-medium text-right">Cant.</th>
                  <th className="px-5 py-3 font-medium text-right">Precio</th>
                  <th className="px-5 py-3 font-medium text-right">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {order.lines.map((l) => (
                  <tr key={l.sku} className="border-b border-espresso/5 last:border-0">
                    <td className="px-5 py-3 font-medium">{l.title}</td>
                    <td className="px-5 py-3 text-espresso/70" style={{ fontVariantNumeric: "tabular-nums" }}>
                      {l.sku}
                    </td>
                    <td className="px-5 py-3 text-espresso/70">
                      {l.supplier.name} ({l.supplier.country})
                    </td>
                    <td className="px-5 py-3 text-right" style={{ fontVariantNumeric: "tabular-nums" }}>
                      {l.quantity}
                    </td>
                    <td className="px-5 py-3 text-right" style={{ fontVariantNumeric: "tabular-nums" }}>
                      {formatCLP(l.unitPrice.amount)}
                    </td>
                    <td className="px-5 py-3 text-right font-medium" style={{ fontVariantNumeric: "tabular-nums" }}>
                      {formatCLP(l.unitPrice.amount * l.quantity)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-espresso/8">
                  <td colSpan={5} className="px-5 py-3.5 text-right font-medium">
                    Total
                  </td>
                  <td className="px-5 py-3.5 text-right text-base font-semibold" style={{ fontVariantNumeric: "tabular-nums" }}>
                    {formatCLP(order.total.amount)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>

        <div className="space-y-4">
          {/* Cliente */}
          <section className="rounded-2xl border border-espresso/8 bg-white p-5">
            <h2 className="text-sm font-semibold">Cliente</h2>
            <dl className="mt-3 space-y-2 text-sm">
              <div>
                <dt className="text-espresso/50">Nombre</dt>
                <dd className="font-medium">{order.customer.name}</dd>
              </div>
              <div>
                <dt className="text-espresso/50">Correo</dt>
                <dd>{order.customer.email}</dd>
              </div>
              <div>
                <dt className="text-espresso/50">Destino</dt>
                <dd>
                  {order.customer.comuna}, {order.customer.region}
                </dd>
              </div>
            </dl>
          </section>

          {/* Envío */}
          <section className="rounded-2xl border border-espresso/8 bg-white p-5">
            <h2 className="text-sm font-semibold">Envío</h2>
            {order.carrier ? (
              <dl className="mt-3 space-y-2 text-sm">
                <div>
                  <dt className="text-espresso/50">Transporte</dt>
                  <dd className="font-medium">{order.carrier}</dd>
                </div>
                <div>
                  <dt className="text-espresso/50">Seguimiento</dt>
                  <dd style={{ fontVariantNumeric: "tabular-nums" }}>
                    {order.trackingCode}
                  </dd>
                </div>
              </dl>
            ) : (
              <p className="mt-3 text-sm text-espresso/55">
                Aún no despachado. Se asigna transporte (Starken o BlueExpress)
                al momento del despacho.
              </p>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
