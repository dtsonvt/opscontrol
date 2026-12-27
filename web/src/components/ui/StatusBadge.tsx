import type { ReactNode } from "react";

export type StatusVariant =
  | "healthy"
  | "running"
  | "warning"
  | "critical"
  | "failed"
  | "stopped"
  | "deploying"
  | "rollback"
  | "neutral";

interface StatusBadgeProps {
  status: StatusVariant;
  label?: string;
  icon?: ReactNode;
  pulse?: boolean;
  className?: string;
}

const statusConfig: Record<
  StatusVariant,
  {
    bg: string;
    text: string;
    border: string;
    dot: string;
    defaultLabel: string;
    shouldPulse: boolean;
  }
> = {
  healthy: {
    bg: "bg-emerald-500/10",
    text: "text-emerald-700 dark:text-emerald-400",
    border: "border-emerald-500/20",
    dot: "bg-emerald-500",
    defaultLabel: "Khỏe mạnh",
    shouldPulse: false,
  },
  running: {
    bg: "bg-emerald-500/10",
    text: "text-emerald-700 dark:text-emerald-400",
    border: "border-emerald-500/20",
    dot: "bg-emerald-500",
    defaultLabel: "Đang chạy",
    shouldPulse: false,
  },
  warning: {
    bg: "bg-amber-500/10",
    text: "text-amber-700 dark:text-amber-400",
    border: "border-amber-500/20",
    dot: "bg-amber-500",
    defaultLabel: "Cảnh báo",
    shouldPulse: false,
  },
  critical: {
    bg: "bg-rose-500/10",
    text: "text-rose-700 dark:text-rose-400",
    border: "border-rose-500/20",
    dot: "bg-rose-500",
    defaultLabel: "Nghiêm trọng",
    shouldPulse: true,
  },
  failed: {
    bg: "bg-rose-500/10",
    text: "text-rose-700 dark:text-rose-400",
    border: "border-rose-500/20",
    dot: "bg-rose-500",
    defaultLabel: "Thất bại",
    shouldPulse: false,
  },
  stopped: {
    bg: "bg-slate-500/10",
    text: "text-slate-600 dark:text-slate-400",
    border: "border-slate-500/20",
    dot: "bg-slate-400 dark:bg-slate-500",
    defaultLabel: "Đã dừng",
    shouldPulse: false,
  },
  deploying: {
    bg: "bg-indigo-500/10",
    text: "text-indigo-700 dark:text-indigo-400",
    border: "border-indigo-500/20",
    dot: "bg-indigo-500",
    defaultLabel: "Đang triển khai",
    shouldPulse: true,
  },
  rollback: {
    bg: "bg-amber-500/10",
    text: "text-amber-700 dark:text-amber-400",
    border: "border-amber-500/20",
    dot: "bg-amber-500",
    defaultLabel: "Đã rollback",
    shouldPulse: false,
  },
  neutral: {
    bg: "bg-slate-100 dark:bg-slate-800",
    text: "text-slate-600 dark:text-slate-400",
    border: "border-slate-200 dark:border-slate-700",
    dot: "bg-slate-400",
    defaultLabel: "Không hoạt động",
    shouldPulse: false,
  },
};

export function StatusBadge({
  status,
  label,
  icon,
  pulse,
  className = "",
}: StatusBadgeProps) {
  const cfg = statusConfig[status] ?? statusConfig.neutral;
  const isPulsing = pulse ?? cfg.shouldPulse;
  const displayLabel = label ?? cfg.defaultLabel;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${cfg.bg} ${cfg.text} ${cfg.border} ${className}`}
    >
      {icon ? (
        icon
      ) : (
        <span className="relative flex h-2 w-2">
          {isPulsing && (
            <span
              className={`animate-ping absolute inline-flex h-full w-full rounded-full ${cfg.dot} opacity-75`}
            />
          )}
          <span className={`relative inline-flex rounded-full h-2 w-2 ${cfg.dot}`} />
        </span>
      )}
      <span>{displayLabel}</span>
    </span>
  );
}

