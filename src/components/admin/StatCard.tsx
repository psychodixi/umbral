export function StatCard({
  label,
  value,
  delta,
  deltaGood,
  hint,
}: {
  label: string;
  value: string;
  delta?: string;
  deltaGood?: boolean;
  hint?: string;
}) {
  return (
    <div className="rounded-2xl border border-espresso/8 bg-white px-5 py-4">
      <p className="text-sm text-espresso/60">{label}</p>
      <p className="mt-1.5 text-3xl font-semibold text-ink">{value}</p>
      <div className="mt-1.5 flex items-center gap-2 text-xs">
        {delta && (
          <span
            className={`font-medium ${deltaGood ? "text-emerald-700" : "text-red-700"}`}
          >
            {delta}
          </span>
        )}
        {hint && <span className="text-espresso/45">{hint}</span>}
      </div>
    </div>
  );
}
