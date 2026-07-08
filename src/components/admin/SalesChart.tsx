"use client";

import { useMemo, useRef, useState } from "react";
import type { DailySales } from "@/lib/commerce";
import { formatCLP, formatShortDate } from "@/lib/format";

const W = 720;
const H = 240;
const PAD = { top: 16, right: 16, bottom: 26, left: 56 };
const SERIES = "#b0532c"; // clay — validado contra la superficie clara
const SURFACE = "#ffffff";

/** Paso "bonito" (1/2/2.5/5 × 10^k) para que las marcas del eje sean números redondos. */
function niceStep(v: number): number {
  const pow = 10 ** Math.floor(Math.log10(v || 1));
  const unit = v / pow;
  const nice = unit <= 1 ? 1 : unit <= 2 ? 2 : unit <= 2.5 ? 2.5 : unit <= 5 ? 5 : 10;
  return nice * pow;
}

export function SalesChart({ data }: { data: DailySales[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const { points, ticks } = useMemo(() => {
    const dataMax = Math.max(...data.map((d) => d.revenue));
    const step = niceStep(dataMax / 4);
    const max = step * Math.ceil(dataMax / step);
    const innerW = W - PAD.left - PAD.right;
    const innerH = H - PAD.top - PAD.bottom;
    const pts = data.map((d, i) => ({
      x: PAD.left + (i / (data.length - 1)) * innerW,
      y: PAD.top + innerH - (d.revenue / max) * innerH,
      d,
    }));
    const t = Array.from({ length: Math.round(max / step) + 1 }, (_, i) => {
      const value = step * i;
      return {
        value,
        y: PAD.top + innerH - (value / max) * innerH,
      };
    });
    return { points: pts, ticks: t };
  }, [data]);

  const linePath = points.map((p, i) => `${i ? "L" : "M"}${p.x},${p.y}`).join(" ");
  const baseline = H - PAD.bottom;
  const areaPath = `${linePath} L${points[points.length - 1].x},${baseline} L${points[0].x},${baseline} Z`;
  const last = points[points.length - 1];
  const active = hover !== null ? points[hover] : null;

  function onMove(e: React.PointerEvent<SVGSVGElement>) {
    const rect = svgRef.current!.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * W;
    let nearest = 0;
    let best = Infinity;
    points.forEach((p, i) => {
      const dist = Math.abs(p.x - x);
      if (dist < best) {
        best = dist;
        nearest = i;
      }
    });
    setHover(nearest);
  }

  return (
    <div className="relative">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="w-full touch-none"
        role="img"
        aria-label={`Ventas diarias de los últimos ${data.length} días`}
        onPointerMove={onMove}
        onPointerLeave={() => setHover(null)}
      >
        {/* grilla horizontal */}
        {ticks.map((t) => (
          <g key={t.value}>
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={t.y}
              y2={t.y}
              stroke="#e9e5de"
              strokeWidth="1"
            />
            <text
              x={PAD.left - 8}
              y={t.y + 4}
              textAnchor="end"
              className="fill-espresso/50"
              fontSize="11"
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {t.value >= 1000000
                ? `$${(t.value / 1000000).toFixed(1)}M`
                : `$${Math.round(t.value / 1000)}K`}
            </text>
          </g>
        ))}

        {/* eje x: primera, media y última fecha */}
        {[0, Math.floor((data.length - 1) / 2), data.length - 1].map((i) => (
          <text
            key={i}
            x={points[i].x}
            y={H - 6}
            textAnchor={i === 0 ? "start" : i === data.length - 1 ? "end" : "middle"}
            className="fill-espresso/50"
            fontSize="11"
          >
            {formatShortDate(data[i].date)}
          </text>
        ))}

        {/* área y línea */}
        <path d={areaPath} fill={SERIES} opacity="0.1" />
        <path
          d={linePath}
          fill="none"
          stroke={SERIES}
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {/* crosshair */}
        {active && (
          <line
            x1={active.x}
            x2={active.x}
            y1={PAD.top}
            y2={baseline}
            stroke="#c9c2b8"
            strokeWidth="1"
          />
        )}

        {/* punto final con anillo de superficie */}
        <circle cx={last.x} cy={last.y} r="6" fill={SURFACE} />
        <circle cx={last.x} cy={last.y} r="4" fill={SERIES} />

        {/* punto activo */}
        {active && (
          <>
            <circle cx={active.x} cy={active.y} r="7" fill={SURFACE} />
            <circle cx={active.x} cy={active.y} r="5" fill={SERIES} />
          </>
        )}
      </svg>

      {/* tooltip */}
      {active && (
        <div
          className="pointer-events-none absolute -translate-x-1/2 rounded-xl border border-espresso/10 bg-white px-3.5 py-2.5 text-xs shadow-lg"
          style={{
            left: `${(active.x / W) * 100}%`,
            top: Math.max(0, (active.y / H) * 100 - 34) + "%",
          }}
        >
          <p className="font-medium text-ink">
            {formatShortDate(active.d.date)}
          </p>
          <p className="mt-0.5 whitespace-nowrap text-espresso/70">
            {formatCLP(active.d.revenue)} ·{" "}
            {active.d.orders === 1 ? "1 pedido" : `${active.d.orders} pedidos`}
          </p>
        </div>
      )}

      {/* tabla accesible con los mismos datos */}
      <table className="sr-only">
        <caption>Ventas diarias (CLP) de los últimos {data.length} días</caption>
        <thead>
          <tr>
            <th scope="col">Fecha</th>
            <th scope="col">Ventas</th>
            <th scope="col">Pedidos</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d) => (
            <tr key={d.date}>
              <td>{d.date}</td>
              <td>{formatCLP(d.revenue)}</td>
              <td>{d.orders}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
