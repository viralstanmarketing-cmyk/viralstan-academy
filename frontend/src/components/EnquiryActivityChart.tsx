"use client";

import { useMemo, useState } from "react";
import type { EnquiryRecord } from "@/lib/api-types";

interface EnquiryActivityChartProps {
  enquiries: EnquiryRecord[];
}

interface DayPoint {
  key: string;
  label: string;
  fullLabel: string;
  count: number;
}

function toLocalDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function buildSmoothPath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  let path = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i === 0 ? i : i - 1];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2 < points.length ? i + 2 : i + 1];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    path += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return path;
}

export function EnquiryActivityChart({ enquiries }: EnquiryActivityChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const days = useMemo<DayPoint[]>(() => {
    const countsByDay = new Map<string, number>();
    for (const enq of enquiries) {
      const parsed = new Date(enq.createdAt);
      if (Number.isNaN(parsed.getTime())) continue;
      const key = toLocalDateKey(parsed);
      countsByDay.set(key, (countsByDay.get(key) ?? 0) + 1);
    }

    const result: DayPoint[] = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let offset = 13; offset >= 0; offset--) {
      const d = new Date(today);
      d.setDate(today.getDate() - offset);
      const key = toLocalDateKey(d);
      result.push({
        key,
        label: d.toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
        fullLabel: d.toLocaleDateString("en-IN", {
          weekday: "short",
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
        count: countsByDay.get(key) ?? 0,
      });
    }
    return result;
  }, [enquiries]);

  const rawMax = Math.max(...days.map((d) => d.count), 0);
  const yMax = Math.max(4, Math.ceil(rawMax / 2) * 2);
  const yStep = Math.max(1, Math.ceil(yMax / 4));
  const yTicks: number[] = [];
  for (let v = 0; v <= yMax; v += yStep) {
    yTicks.push(v);
  }
  if (yTicks[yTicks.length - 1] !== yMax) {
    yTicks.push(yMax);
  }

  const svgWidth = 840;
  const svgHeight = 230;
  const padLeft = 36;
  const padRight = 18;
  const padTop = 16;
  const padBottom = 34;
  const plotW = svgWidth - padLeft - padRight;
  const plotH = svgHeight - padTop - padBottom;

  const coords = days.map((d, idx) => {
    const x = padLeft + (idx / Math.max(1, days.length - 1)) * plotW;
    const y = padTop + plotH - (d.count / yMax) * plotH;
    return { x, y };
  });

  const linePath = buildSmoothPath(coords);
  const areaPath =
    coords.length > 0
      ? `${linePath} L ${coords[coords.length - 1].x.toFixed(2)} ${(padTop + plotH).toFixed(2)} L ${coords[0].x.toFixed(2)} ${(padTop + plotH).toFixed(2)} Z`
      : "";

  const activePoint = hoveredIdx !== null ? days[hoveredIdx] : null;
  const activeCoord = hoveredIdx !== null ? coords[hoveredIdx] : null;

  return (
    <div className="relative w-full select-none">
      <div className="w-full overflow-x-auto">
        <div className="min-w-[540px]">
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="h-56 w-full overflow-visible sm:h-64"
            role="img"
            aria-label="Enquiry activity over the last 14 days"
            onMouseLeave={() => setHoveredIdx(null)}
          >
            <defs>
              <linearGradient id="viralstanEnquiryArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2546F0" stopOpacity="0.20" />
                <stop offset="55%" stopColor="#8b5cf6" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#2546F0" stopOpacity="0.0" />
              </linearGradient>
              <linearGradient id="viralstanEnquiryLine" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#2546F0" />
                <stop offset="65%" stopColor="#7c3aed" />
                <stop offset="100%" stopColor="#ff2d75" />
              </linearGradient>
            </defs>

            {/* Horizontal dashed gridlines & Y ticks */}
            {yTicks.map((tick) => {
              const y = padTop + plotH - (tick / yMax) * plotH;
              return (
                <g key={tick}>
                  <line
                    x1={padLeft}
                    y1={y}
                    x2={svgWidth - padRight}
                    y2={y}
                    stroke="#E2E8F0"
                    strokeDasharray="4 4"
                    strokeWidth={1}
                  />
                  <text
                    x={padLeft - 10}
                    y={y + 4}
                    textAnchor="end"
                    className="fill-[#64748B] text-[11px] font-medium"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            {/* Area & smooth line */}
            {areaPath && <path d={areaPath} fill="url(#viralstanEnquiryArea)" />}
            {linePath && (
              <path
                d={linePath}
                fill="none"
                stroke="url(#viralstanEnquiryLine)"
                strokeWidth={2.75}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {/* Hover vertical guide */}
            {activeCoord && (
              <line
                x1={activeCoord.x}
                y1={padTop}
                x2={activeCoord.x}
                y2={padTop + plotH}
                stroke="#CBD5E1"
                strokeDasharray="3 3"
                strokeWidth={1}
              />
            )}

            {/* Data points & X labels */}
            {days.map((day, idx) => {
              const { x, y } = coords[idx];
              const showLabel = idx % 2 === 0 || idx === days.length - 1;
              const isHovered = hoveredIdx === idx;
              const sliceWidth = plotW / Math.max(1, days.length - 1);

              return (
                <g key={day.key}>
                  {showLabel && (
                    <text
                      x={x}
                      y={svgHeight - 8}
                      textAnchor="middle"
                      className="fill-[#64748B] text-[11px] font-medium"
                    >
                      {day.label}
                    </text>
                  )}

                  {(day.count > 0 || isHovered) && (
                    <circle
                      cx={x}
                      cy={y}
                      r={isHovered ? 5.5 : 3.5}
                      fill="#ffffff"
                      stroke={isHovered ? "#ff2d75" : "#2546F0"}
                      strokeWidth={isHovered ? 3 : 2.25}
                    />
                  )}

                  {/* Invisible generous hover hit zone */}
                  <rect
                    x={x - sliceWidth / 2}
                    y={padTop}
                    width={sliceWidth}
                    height={plotH + padBottom}
                    fill="transparent"
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredIdx(idx)}
                  />
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Floating tooltip */}
      {activePoint && activeCoord && (
        <div
          className="pointer-events-none absolute top-2 z-10 -translate-x-1/2 rounded-xl bg-[#0b0b1a] px-3 py-1.5 text-xs font-medium text-white shadow-lg"
          style={{
            left: `${Math.min(88, Math.max(12, (activeCoord.x / svgWidth) * 100))}%`,
          }}
        >
          <span className="text-white/70">{activePoint.fullLabel}:</span>{" "}
          <strong className="font-semibold text-white">
            {activePoint.count} {activePoint.count === 1 ? "enquiry" : "enquiries"}
          </strong>
        </div>
      )}
    </div>
  );
}
