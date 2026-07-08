import type { OrderStatus } from "@/lib/commerce";

const styles: Record<OrderStatus, string> = {
  pagado: "bg-sky-100 text-sky-900",
  preparando: "bg-amber-100 text-amber-900",
  despachado: "bg-violet-100 text-violet-900",
  entregado: "bg-emerald-100 text-emerald-900",
};

const labels: Record<OrderStatus, string> = {
  pagado: "Pagado",
  preparando: "Preparando",
  despachado: "Despachado",
  entregado: "Entregado",
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${styles[status]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
      {labels[status]}
    </span>
  );
}
