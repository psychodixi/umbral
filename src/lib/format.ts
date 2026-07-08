const clp = new Intl.NumberFormat("es-CL", {
  style: "currency",
  currency: "CLP",
  maximumFractionDigits: 0,
});

export function formatCLP(amount: number): string {
  return clp.format(amount);
}

const shortDate = new Intl.DateTimeFormat("es-CL", {
  day: "numeric",
  month: "short",
});

export function formatShortDate(iso: string): string {
  return shortDate.format(new Date(iso + "T12:00:00"));
}

const fullDate = new Intl.DateTimeFormat("es-CL", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export function formatFullDate(iso: string): string {
  return fullDate.format(new Date(iso + "T12:00:00"));
}
