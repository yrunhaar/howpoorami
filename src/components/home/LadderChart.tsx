"use client";

import { useState } from "react";
import type { IncomePageModel } from "@/lib/income-page";
import { useWidth } from "./useWidth";

export interface LadderChartProps {
  readonly model: IncomePageModel;
  readonly usd: number;
  readonly youLabel: string;
  readonly fmt: (n: number) => string;
  readonly ariaLabel: string;
}

const H = 300;
const PAD = { l: 52, r: 96, t: 16, b: 32 };

/** Percentile thresholds as a line (draw-in, end label, hover crosshair) with the reader's income as a reference. */
export function LadderChart({ model, usd, youLabel, fmt, ariaLabel }: LadderChartProps) {
  const [hostRef, width] = useWidth<HTMLDivElement>();
  const [hover, setHover] = useState<number | null>(null);
  const pts = model.thresholds;
  const yMax = Math.max(...pts.map((p) => p.usd), usd) * 1.08;
  const iw = Math.max(120, width - PAD.l - PAD.r);
  const ih = H - PAD.t - PAD.b;
  const x = (p: number) => PAD.l + (p / 100) * iw;
  const y = (v: number) => PAD.t + ih - (v / yMax) * ih;
  const line = pts.map((p, i) => `${i ? "L" : "M"}${x(p.p).toFixed(1)},${y(p.usd).toFixed(1)}`).join(" ");
  const area = `${line} L${x(pts[pts.length - 1].p).toFixed(1)},${y(0)} L${x(pts[0].p).toFixed(1)},${y(0)} Z`;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => f * yMax);
  const last = pts[pts.length - 1];
  const youY = y(usd);
  const h = hover === null ? null : pts[hover];

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const p = ((e.clientX - rect.left - PAD.l) / iw) * 100;
    let best = 0;
    pts.forEach((q, i) => {
      if (Math.abs(q.p - p) < Math.abs(pts[best].p - p)) best = i;
    });
    setHover(best);
  };

  return (
    <div ref={hostRef} className="relative">
      <svg
        role="img"
        aria-label={ariaLabel}
        width={width}
        height={H}
        viewBox={`0 0 ${width} ${H}`}
        className="block h-auto w-full overflow-visible font-sans"
        onPointerMove={onMove}
        onPointerLeave={() => setHover(null)}
      >
        <g>
          {ticks.map((v, i) => (
            <g key={v}>
              <line x1={PAD.l} x2={PAD.l + iw} y1={y(v)} y2={y(v)} className={i === 0 ? "stroke-fg" : "stroke-hairline"} />
              <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" className="num fill-fg-subtle text-[12px] [font-stretch:85%]">
                {fmt(v)}
              </text>
            </g>
          ))}
          {[10, 50, 90, 99].map((p) => (
            <text key={p} x={x(p)} y={H - 8} textAnchor="middle" className="num fill-fg-subtle text-[12px] [font-stretch:85%]">
              {`p${p}`}
            </text>
          ))}
        </g>
        <path d={area} className="draw-area fill-accent opacity-10" />
        <path d={line} pathLength={1} className="draw-line fill-none stroke-accent [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:3]" />
        {usd > 0 && usd < yMax ? (
          <g className="end-label" style={{ ["--i" as string]: 1 }}>
            <line x1={PAD.l} x2={PAD.l + iw} y1={youY} y2={youY} className="stroke-fg-muted [stroke-dasharray:2_4]" />
            <text x={PAD.l + iw + 8} y={youY + 4} className="fill-fg text-[13px] font-semibold">{youLabel}</text>
          </g>
        ) : null}
        <g className="end-label">
          <circle cx={x(last.p)} cy={y(last.usd)} r={4} className="fill-accent" />
          <text x={x(last.p) + 8} y={y(last.usd) - 2} className="fill-accent text-[13px] font-semibold">{`p${last.p}`}</text>
          <text x={x(last.p) + 8} y={y(last.usd) + 14} className="num fill-fg-muted text-[13px]">{fmt(last.usd)}</text>
        </g>
        {h ? (
          <g className="pointer-events-none">
            <line x1={x(h.p)} x2={x(h.p)} y1={PAD.t} y2={y(0)} className="stroke-fg" />
            <circle cx={x(h.p)} cy={y(h.usd)} r={5} className="fill-accent stroke-surface [stroke-width:2]" />
          </g>
        ) : null}
      </svg>
      {h ? (
        <div
          className="pointer-events-none absolute top-0 grid min-w-[120px] -translate-x-1/2 rounded-[3px] bg-surface-inverse px-2.5 py-2 text-xs text-fg-inverse"
          style={{ left: x(h.p) }}
        >
          <strong className="font-semibold">{`p${h.p}`}</strong>
          <span className="num">{fmt(h.usd)}</span>
        </div>
      ) : null}
    </div>
  );
}
