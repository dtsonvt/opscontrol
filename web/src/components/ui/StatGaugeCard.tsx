import type { ReactNode } from "react";

interface StatGaugeCardProps {
  title: string;
  value: number; // percentage từ 0 đến 100
  displayValue?: string; // chuỗi hiển thị chính (vd: "45%", "2.1 GB")
  detail?: string; // mô tả phụ ở chân thẻ
  icon?: ReactNode;
  badge?: ReactNode;
  format?: "percent" | "raw";
  inverseThresholds?: boolean; // nếu là ngược lại (vd: dung lượng còn trống)
}

export function StatGaugeCard({
  title,
  value,
  displayValue,
  detail,
  icon,
  badge,
  format = "percent",
  inverseThresholds = false,
}: StatGaugeCardProps) {
  const clampedValue = Math.max(0, Math.min(100, Math.round(value)));

  // Tính ngưỡng màu sắc
  let colorTheme: {
    bar: string;
    text: string;
    bgSubtle: string;
  };

  const isWarning = inverseThresholds
    ? clampedValue <= 25 && clampedValue > 10
    : clampedValue >= 75 && clampedValue < 90;

  const isCritical = inverseThresholds
    ? clampedValue <= 10
    : clampedValue >= 90;

  if (isCritical) {
    colorTheme = {
      bar: "bg-rose-500",
      text: "text-rose-600 dark:text-rose-400",
      bgSubtle: "bg-rose-500/10",
    };
  } else if (isWarning) {
    colorTheme = {
      bar: "bg-amber-500",
      text: "text-amber-600 dark:text-amber-400",
      bgSubtle: "bg-amber-500/10",
    };
  } else {
    colorTheme = {
      bar: "bg-emerald-500",
      text: "text-emerald-600 dark:text-emerald-400",
      bgSubtle: "bg-emerald-500/10",
    };
  }

  const mainDisplay =
    displayValue !== undefined
      ? displayValue
      : format === "percent"
      ? `${clampedValue}%`
      : `${clampedValue}`;

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-all duration-200 hover:shadow-md hover:border-slate-300 dark:border-slate-800/80 dark:bg-slate-900/90 dark:hover:border-slate-700">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          {icon && (
            <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${colorTheme.bgSubtle} ${colorTheme.text} transition-colors`}>
              {icon}
            </div>
          )}
          <span className="text-sm font-medium leading-tight text-slate-600 dark:text-slate-400 truncate">
            {title}
          </span>
        </div>
        <div className="shrink-0">{badge}</div>
      </div>

      <div className="mt-4 flex items-baseline justify-between">
        <div className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          {mainDisplay}
        </div>
        <span className={`text-xs font-semibold ${colorTheme.text}`}>
          {clampedValue}%
        </span>
      </div>

      <div className="mt-3">
        <div className="relative h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className={`h-full rounded-full transition-all duration-500 ease-out ${colorTheme.bar}`}
            style={{ width: `${clampedValue}%` }}
          />
        </div>
      </div>

      {detail && (
        <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span className="truncate">{detail}</span>
        </div>
      )}
    </div>
  );
}

