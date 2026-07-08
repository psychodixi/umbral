import { getCommerce } from "@/lib/commerce";
import { formatCLP } from "@/lib/format";

export const metadata = { title: "Productos" };

export default async function AdminProductsPage() {
  const inventory = await getCommerce().getInventory();

  const active = inventory.filter((i) => i.criticalThreshold > 0);
  const upcoming = inventory.filter((i) => i.criticalThreshold === 0);

  return (
    <>
      <header>
        <h1 className="text-2xl font-semibold">Productos e inventario</h1>
        <p className="mt-1 text-sm text-espresso/55">
          Stock, costos de importación y márgenes por producto
        </p>
      </header>

      <section className="mt-6 rounded-2xl border border-espresso/8 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-espresso/8 text-left text-xs uppercase tracking-wide text-espresso/50">
                <th className="px-5 py-3.5 font-medium">Producto</th>
                <th className="px-5 py-3.5 font-medium">SKU</th>
                <th className="px-5 py-3.5 font-medium">Proveedor</th>
                <th className="px-5 py-3.5 font-medium text-right">Costo</th>
                <th className="px-5 py-3.5 font-medium text-right">Precio</th>
                <th className="px-5 py-3.5 font-medium text-right">Margen</th>
                <th className="px-5 py-3.5 font-medium text-right">Stock</th>
                <th className="px-5 py-3.5 font-medium">Estado</th>
              </tr>
            </thead>
            <tbody>
              {active.map((i) => {
                const margin = Math.round(
                  ((i.price.amount - i.costPerUnit.amount) / i.price.amount) * 100,
                );
                const isCritical = i.stock <= i.criticalThreshold;
                return (
                  <tr key={i.sku} className="border-b border-espresso/5 hover:bg-paper/60">
                    <td className="px-5 py-3 font-medium">{i.title}</td>
                    <td className="px-5 py-3 text-espresso/70" style={{ fontVariantNumeric: "tabular-nums" }}>
                      {i.sku}
                    </td>
                    <td className="px-5 py-3 text-espresso/70">
                      {i.supplier.name} ({i.supplier.country})
                    </td>
                    <td className="px-5 py-3 text-right" style={{ fontVariantNumeric: "tabular-nums" }}>
                      {formatCLP(i.costPerUnit.amount)}
                    </td>
                    <td className="px-5 py-3 text-right" style={{ fontVariantNumeric: "tabular-nums" }}>
                      {formatCLP(i.price.amount)}
                    </td>
                    <td className="px-5 py-3 text-right font-medium text-emerald-700" style={{ fontVariantNumeric: "tabular-nums" }}>
                      {margin}%
                    </td>
                    <td className="px-5 py-3 text-right" style={{ fontVariantNumeric: "tabular-nums" }}>
                      {i.stock}
                    </td>
                    <td className="px-5 py-3">
                      {isCritical ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-2.5 py-1 text-xs font-medium text-red-900">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                            <path d="M12 9v4M12 17h.01" />
                          </svg>
                          Stock crítico
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-900">
                          <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
                          Disponible
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
              {upcoming.map((i) => {
                const margin = Math.round(
                  ((i.price.amount - i.costPerUnit.amount) / i.price.amount) * 100,
                );
                return (
                  <tr key={i.sku} className="border-b border-espresso/5 text-espresso/60 last:border-0 hover:bg-paper/60">
                    <td className="px-5 py-3 font-medium">{i.title}</td>
                    <td className="px-5 py-3" style={{ fontVariantNumeric: "tabular-nums" }}>
                      {i.sku}
                    </td>
                    <td className="px-5 py-3">
                      {i.supplier.name} ({i.supplier.country})
                    </td>
                    <td className="px-5 py-3 text-right" style={{ fontVariantNumeric: "tabular-nums" }}>
                      {formatCLP(i.costPerUnit.amount)}
                    </td>
                    <td className="px-5 py-3 text-right" style={{ fontVariantNumeric: "tabular-nums" }}>
                      {formatCLP(i.price.amount)}
                    </td>
                    <td className="px-5 py-3 text-right" style={{ fontVariantNumeric: "tabular-nums" }}>
                      {margin}% est.
                    </td>
                    <td className="px-5 py-3 text-right" style={{ fontVariantNumeric: "tabular-nums" }}>
                      —
                    </td>
                    <td className="px-5 py-3">
                      <span className="inline-flex items-center rounded-full bg-sand px-2.5 py-1 text-xs font-medium text-cocoa">
                        Próximamente
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <p className="mt-4 text-xs text-espresso/45">
        Los costos incluyen flete e internación prorrateados. En producción
        estos datos vienen de Shopify Admin API + planilla de importación.
      </p>
    </>
  );
}
