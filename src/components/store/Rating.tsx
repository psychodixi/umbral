import type { ProductRating } from "@/lib/commerce";

function Star({ fill }: { fill: number }) {
  return (
    <span className="relative inline-block h-3.5 w-3.5">
      <svg viewBox="0 0 24 24" className="absolute inset-0 h-full w-full fill-linen" aria-hidden>
        <path d="M12 2l2.9 6.6 7.1.7-5.4 4.8 1.6 7L12 17.5 5.8 21l1.6-7L2 9.3l7.1-.7L12 2z" />
      </svg>
      <span
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${fill * 100}%` }}
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-clay" aria-hidden>
          <path d="M12 2l2.9 6.6 7.1.7-5.4 4.8 1.6 7L12 17.5 5.8 21l1.6-7L2 9.3l7.1-.7L12 2z" />
        </svg>
      </span>
    </span>
  );
}

export function Rating({
  rating,
  showCount = true,
}: {
  rating: ProductRating;
  showCount?: boolean;
}) {
  return (
    <span
      className="inline-flex items-center gap-1.5"
      aria-label={`Calificación ${rating.value} de 5${showCount ? ` según ${rating.count} reseñas` : ""}`}
    >
      <span className="inline-flex gap-0.5">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} fill={Math.min(Math.max(rating.value - i, 0), 1)} />
        ))}
      </span>
      <span className="text-xs text-cocoa">
        {rating.value.toFixed(1)}
        {showCount && ` (${rating.count})`}
      </span>
    </span>
  );
}
