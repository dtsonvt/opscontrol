import { useState, useMemo } from "react";
import { Activity, RefreshCw } from "lucide-react";
import type { MetricPoint, MetricRange } from "../../api";
import { useLanguage } from "../../languageContext";

interface ResourceTrendChartProps {
  points: MetricPoint[];
  range: MetricRange;
  onRangeChange: (next: MetricRange) => void;
  loading?: boolean;
  error?: string;
}

type SeriesKey = "cpu" | "mem" | "disk";

const RANGES: MetricRange[] = ["1h", "6h", "24h", "3d"];

const SERIES_META: Array<{
  key: SeriesKey;
  field: "cpuPercent" | "memPercent" | "diskPercent";
  stroke: string;
  fill: string;
  dot: string;
  pillActive: string;
}> = [
  {
    key: "cpu",
    field: "cpuPercent",
    stroke: "#6366f1",
    fill: "rgba(99, 102, 241, 0.14)",
    dot: "bg-indigo-500",
    pillActive: "bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/30",
  },
  {
    key: "mem",
    field: "memPercent",
    stroke: "#10b981",
    fill: "rgba(16, 185, 129, 0.12)",
    dot: "bg-emerald-500",
    pillActive: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  },
  {
    key: "disk",
    field: "diskPercent",
    stroke: "#f59e0b",
    fill: "rgba(245, 158, 11, 0.10)",
    dot: "bg-amber-500",
    pillActive: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30",
  },
];

const SVG_W = 760;
const SVG_H = 220;
const PAD_L = 38;
const PAD_R = 14;
const PAD_T = 14;
const PAD_B = 26;
const PLOT_W = SVG_W - PAD_L - PAD_R;
const PLOT_H = SVG_H - PAD_T - PAD_B;
const Y_TICKS = [0, 25, 50, 75, 100];

function formatAxisTime(tsSec: number, range: MetricRange, isVi: boolean): string {
  const d = new Date(tsSec * 1000);
  const locale = isVi ? "vi-VN" : "en-US";
  if (range === "3d") {
    return d.toLocaleString(locale, { month: "2-digit", day: "2-digit", hour: "2-digit", hour12: false });
  }
  return d.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit", hour12: false });
}

function formatTooltipTime(tsSec: number, isVi: boolean): string {
  return new Date(tsSec * 1000).toLocaleString(isVi ? "vi-VN" : "en-US", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function clampPct(v: number): number {
  return Math.max(0, Math.min(100, v));
}

export function ResourceTrendChart({
  points,
  range,
  onRangeChange,
  loading = false,
  error = "",
}: ResourceTrendChartProps) {
  const { t, lang } = useLanguage();
  const isVi = lang === "vi";
  const [visible, setVisible] = useState<Record<SeriesKey, boolean>>({
    cpu: true,
    mem: true,
    disk: true,
  });
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const toggleSeries = (key: SeriesKey) => {
    setVisible((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      // Keep at least one series active so the chart never renders blank.
      if (!next.cpu && !next.mem && !next.disk) return prev;
      return next;
    });
  };

  const labelFor = (key: SeriesKey): string => {
    if (key === "cpu") return t("overview.historyCpu");
    if (key === "mem") return t("overview.historyRam");
    return t("overview.historyDisk");
  };

  const geometry = useMemo(() => {
    if (points.length === 0) return null;
    const minTs = points[0].ts;
    const maxTs = points[points.length - 1].ts;
    const spanTs = Math.max(1, maxTs - minTs);

    const xOf = (idx: number) =>
      points.length === 1 ? PAD_L + PLOT_W / 2 : PAD_L + ((points[idx].ts - minTs) / spanTs) * PLOT_W;
    const yOf = (val: number) => PAD_T + (1 - clampPct(val) / 100) * PLOT_H;

    const paths = SERIES_META.map((meta) => {
      const coords = points.map((pt, i) => ({ x: xOf(i), y: yOf(pt[meta.field]) }));
      const line = coords
        .map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(1)},${c.y.toFixed(1)}`)
        .join(" ");
      const firstX = coords[0].x.toFixed(1);
      const lastX = coords[coords.length - 1].x.toFixed(1);
      const baseY = (PAD_T + PLOT_H).toFixed(1);
      const area = `${line} L${lastX},${baseY} L${firstX},${baseY} Z`;
      return { meta, line, area, coords };
    });

    const tickCount = Math.min(5, points.length);
    const xTicks: Array<{ x: number; label: string }> = [];
    for (let i = 0; i < tickCount; i++) {
      const idx = tickCount === 1 ? 0 : Math.round((i * (points.length - 1)) / (tickCount - 1));
      xTicks.push({ x: xOf(idx), label: formatAxisTime(points[idx].ts, range, isVi) });
    }

    return { paths, xTicks, xOf, yOf };
  }, [points, range, isVi]);

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!geometry || points.length === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * SVG_W;
    let nearest = 0;
    let bestDist = Number.POSITIVE_INFINITY;
    for (let i = 0; i < points.length; i++) {
      const dist = Math.abs(geometry.xOf(i) - relX);
      if (dist < bestDist) {
        bestDist = dist;
        nearest = i;
      }
    }
    setHoverIdx(nearest);
  };

  const activePoint = hoverIdx !== null && points[hoverIdx] ? points[hoverIdx] : null;
  const activeX = hoverIdx !== null && geometry ? geometry.xOf(hoverIdx) : 0;

  return (
    <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-800/90 p-5 sm:p-6 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
            <Activity className="h-4 w-4 text-indigo-500" />
            <span>{t("overview.historyTitle")}</span>
            {loading && <RefreshCw className="h-3 w-3 animate-spin text-indigo-400" />}
          </h3>
          <p className="mt-0.5 text-[11px] text-slate-400 dark:text-slate-500">
            {t("overview.historyMeta")}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5">
            {SERIES_META.map((meta) => (
              <button
                key={meta.key}
                type="button"
                onClick={() => toggleSeries(meta.key)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-all cursor-pointer ${
                  visible[meta.key]
                    ? meta.pillActive
                    : "border-slate-200 dark:border-slate-700 text-slate-400 opacity-60"
                }`}
              >
                <span className={`h-2 w-2 rounded-full ${meta.dot}`} />
                <span>{labelFor(meta.key)}</span>
              </button>
            ))}
          </div>

          <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-0.5">
            {RANGES.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => onRangeChange(r)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                  range === r
                    ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-2xs"
                    : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-amber-500/20 bg-amber-500/10 px-3.5 py-2 text-xs text-amber-700 dark:text-amber-300 mb-3">
          {error}
        </div>
      )}

      {!geometry || points.length < 2 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 dark:border-slate-700/80 py-14 text-center px-4">
          <Activity className="h-6 w-6 text-slate-300 dark:text-slate-600 mb-2" />
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md">
            {t("overview.historyEmpty")}
          </p>
        </div>
      ) : (
        <div className="relative">
          <svg
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            className="w-full h-56 select-none overflow-visible"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setHoverIdx(null)}
            role="img"
            aria-label={t("overview.historyTitle")}
          >
            {/* Horizontal gridlines + Y labels */}
            {Y_TICKS.map((tick) => {
              const y = PAD_T + (1 - tick / 100) * PLOT_H;
              return (
                <g key={tick}>
                  <line
                    x1={PAD_L}
                    y1={y}
                    x2={SVG_W - PAD_R}
                    y2={y}
                    stroke="currentColor"
                    className="text-slate-200 dark:text-slate-700/70"
                    strokeDasharray={tick === 0 ? undefined : "3 4"}
                    strokeWidth={1}
                  />
                  <text
                    x={PAD_L - 8}
                    y={y + 3.5}
                    textAnchor="end"
                    className="fill-slate-400 dark:fill-slate-500 text-[10px] font-mono"
                  >
                    {tick}%
                  </text>
                </g>
              );
            })}

            {/* Area fills and lines */}
            {geometry.paths.map(({ meta, line, area }) =>
              visible[meta.key] ? (
                <g key={meta.key}>
                  <path d={area} fill={meta.fill} />
                  <path
                    d={line}
                    fill="none"
                    stroke={meta.stroke}
                    strokeWidth={2}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                </g>
              ) : null
            )}

            {/* X axis labels */}
            {geometry.xTicks.map((tick, i) => (
              <text
                key={`${tick.label}-${i}`}
                x={tick.x}
                y={SVG_H - 6}
                textAnchor={i === 0 ? "start" : i === geometry.xTicks.length - 1 ? "end" : "middle"}
                className="fill-slate-400 dark:fill-slate-500 text-[10px] font-mono"
              >
                {tick.label}
              </text>
            ))}

            {/* Hover crosshair & dots */}
            {activePoint && (
              <g>
                <line
                  x1={activeX}
                  y1={PAD_T}
                  x2={activeX}
                  y2={PAD_T + PLOT_H}
                  stroke="currentColor"
                  className="text-slate-400 dark:text-slate-500"
                  strokeDasharray="3 3"
                  strokeWidth={1}
                />
                {SERIES_META.map((meta) =>
                  visible[meta.key] ? (
                    <circle
                      key={meta.key}
                      cx={activeX}
                      cy={geometry.yOf(activePoint[meta.field])}
                      r={3.5}
                      fill={meta.stroke}
                      stroke="#ffffff"
                      strokeWidth={1.5}
                    />
                  ) : null
                )}
              </g>
            )}
          </svg>

          {/* Interactive Tooltip */}
          {activePoint && (
            <div
              className="pointer-events-none absolute top-2 z-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 px-3 py-2 text-[11px] shadow-lg backdrop-blur-xs min-w-36"
              style={{
                left: activeX > SVG_W * 0.65 ? undefined : `calc(${(activeX / SVG_W) * 100}% + 12px)`,
                right: activeX > SVG_W * 0.65 ? `calc(${((SVG_W - activeX) / SVG_W) * 100}% + 12px)` : undefined,
              }}
            >
              <div className="font-mono font-semibold text-slate-600 dark:text-slate-300 mb-1">
                {formatTooltipTime(activePoint.ts, isVi)}
              </div>
              <div className="space-y-0.5 font-mono">
                {visible.cpu && (
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-indigo-600 dark:text-indigo-400">{t("overview.historyCpu")}</span>
                    <span className="font-semibold text-slate-900 dark:text-white">{activePoint.cpuPercent.toFixed(1)}%</span>
                  </div>
                )}
                {visible.mem && (
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-emerald-600 dark:text-emerald-400">{t("overview.historyRam")}</span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {activePoint.memPercent.toFixed(1)}% ({activePoint.memUsedMb} MB)
                    </span>
                  </div>
                )}
                {visible.disk && (
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-amber-600 dark:text-amber-400">{t("overview.historyDisk")}</span>
                    <span className="font-semibold text-slate-900 dark:text-white">{activePoint.diskPercent.toFixed(1)}%</span>
                  </div>
                )}
                <div className="flex items-center justify-between gap-3 pt-0.5 border-t border-slate-100 dark:border-slate-800 text-slate-500">
                  <span>{t("overview.historyLoad")}</span>
                  <span>{activePoint.load1.toFixed(2)}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
