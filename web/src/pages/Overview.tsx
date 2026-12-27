import { useEffect, useState, useCallback } from "react";
import {
  Cpu,
  HardDrive,
  Database,
  Box,
  Layers,
  RefreshCw,
  Server,
  AlertTriangle,
  Clock,
  Terminal,
  Info,
} from "lucide-react";
import { api, type DockerStatus, type MetricPoint, type MetricRange, type SystemSnapshot } from "../api";
import { StatGaugeCard } from "../components/ui/StatGaugeCard";
import { StatusBadge } from "../components/ui/StatusBadge";
import { ResourceTrendChart } from "../components/ui/ResourceTrendChart";
import { useLanguage } from "../languageContext";

const POLL_INTERVAL_MS = 5000;
const HISTORY_POLL_INTERVAL_MS = 60000;

function formatBytes(bytesCount: number): string {
  if (!bytesCount || bytesCount <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.min(
    Math.floor(Math.log(bytesCount) / Math.log(1024)),
    units.length - 1
  );
  return `${(bytesCount / 1024 ** i).toFixed(i ? 1 : 0)} ${units[i]}`;
}

function formatDuration(seconds: number, isVi: boolean): string {
  const d = Math.floor(seconds / 86400);
  const h = Math.floor((seconds % 86400) / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (d > 0) return isVi ? `${d} ngày ${h} giờ` : `${d}d ${h}h`;
  if (h > 0) return isVi ? `${h} giờ ${m} phút` : `${h}h ${m}m`;
  return isVi ? `${m} phút` : `${m}m`;
}

export default function Overview() {
  const { t, lang } = useLanguage();
  const [sys, setSys] = useState<SystemSnapshot | null>(null);
  const [dock, setDock] = useState<DockerStatus | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [historyRange, setHistoryRange] = useState<MetricRange>("1h");
  const [historyPoints, setHistoryPoints] = useState<MetricPoint[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState("");

  const fetchData = useCallback(async () => {
    try {
      const [sysRes, dockRes] = await Promise.allSettled([
        api.system(),
        api.docker(),
      ]);

      if (sysRes.status === "fulfilled") {
        setSys(sysRes.value);
      }
      if (dockRes.status === "fulfilled") {
        setDock(dockRes.value);
      }

      if (sysRes.status === "rejected" && dockRes.status === "rejected") {
        setError(t("common.error"));
      } else {
        setError("");
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : t("common.error")
      );
    } finally {
      setIsRefreshing(false);
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    let isMounted = true;

    const initialLoad = async () => {
      try {
        const [sysRes, dockRes] = await Promise.allSettled([
          api.system(),
          api.docker(),
        ]);
        if (!isMounted) return;

        if (sysRes.status === "fulfilled") {
          setSys(sysRes.value);
        }
        if (dockRes.status === "fulfilled") {
          setDock(dockRes.value);
        }

        if (sysRes.status === "rejected" && dockRes.status === "rejected") {
          setError(
            sysRes.reason instanceof Error
              ? sysRes.reason.message
              : "Unable to connect to system API"
          );
        } else {
          setError("");
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error ? err.message : "Error connecting to system API"
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    initialLoad();
    const intervalTimer = setInterval(() => {
      fetchData();
    }, POLL_INTERVAL_MS);

    return () => {
      isMounted = false;
      clearInterval(intervalTimer);
    };
  }, [fetchData]);

  const fetchHistory = useCallback(async (range: MetricRange) => {
    setHistoryLoading(true);
    try {
      const data = await api.systemHistory(range);
      setHistoryPoints(data.points ?? []);
      setHistoryError("");
    } catch (err) {
      setHistoryError(err instanceof Error ? err.message : t("overview.historyError"));
    } finally {
      setHistoryLoading(false);
    }
  }, [t]);

  useEffect(() => {
    let isMounted = true;
    api
      .systemHistory(historyRange)
      .then((data) => {
        if (!isMounted) return;
        setHistoryPoints(data.points ?? []);
        setHistoryError("");
        setHistoryLoading(false);
      })
      .catch((err) => {
        if (!isMounted) return;
        setHistoryError(err instanceof Error ? err.message : t("overview.historyError"));
        setHistoryLoading(false);
      });

    const historyTimer = setInterval(() => {
      fetchHistory(historyRange);
    }, HISTORY_POLL_INTERVAL_MS);

    return () => {
      isMounted = false;
      clearInterval(historyTimer);
    };
  }, [historyRange, fetchHistory, t]);

  const handleRangeChange = (next: MetricRange) => {
    setHistoryLoading(true);
    setHistoryRange(next);
  };

  const handleManualRefresh = () => {
    setIsRefreshing(true);
    fetchData();
    fetchHistory(historyRange);
  };

  // Skeleton UI for initial loading state
  if (loading && !sys) {
    return (
      <div className="space-y-6 animate-pulse">
        {/* Host card skeleton */}
        <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-800/90 p-6 shadow-xs">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-2xl bg-slate-200 dark:bg-slate-700" />
            <div className="space-y-2 flex-1">
              <div className="h-5 w-48 rounded-md bg-slate-200 dark:bg-slate-700" />
              <div className="h-3.5 w-72 rounded-md bg-slate-100 dark:bg-slate-800" />
            </div>
          </div>
        </div>

        {/* 4 Cards Skeleton */}
        <div>
          <div className="h-3.5 w-32 rounded-md bg-slate-200 dark:bg-slate-700 mb-3" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-36 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-800/90 p-5 shadow-xs flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <div className="h-4 w-20 rounded bg-slate-200 dark:bg-slate-700" />
                  <div className="h-8 w-8 rounded-lg bg-slate-100 dark:bg-slate-800" />
                </div>
                <div className="h-6 w-28 rounded bg-slate-200 dark:bg-slate-700" />
                <div className="h-2 w-full rounded bg-slate-100 dark:bg-slate-800" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Fallback safe snapshot if system sampler is still booting
  const currentSys: SystemSnapshot = sys ?? {
    hostname: "VPS-Host",
    os: "linux",
    arch: "amd64",
    cpuCores: 1,
    cpuPercent: 0,
    load1: 0,
    load5: 0,
    load15: 0,
    memTotal: 1024 * 1024 * 1024,
    memUsed: 0,
    diskPath: "/",
    diskTotal: 10 * 1024 * 1024 * 1024,
    diskUsed: 0,
    uptimeSec: 0,
    collectedAt: new Date().toISOString(),
    supported: true,
  };

  const memPct =
    currentSys.memTotal > 0 ? (currentSys.memUsed / currentSys.memTotal) * 100 : 0;
  const diskPct =
    currentSys.diskTotal > 0 ? (currentSys.diskUsed / currentSys.diskTotal) * 100 : 0;
  const runningContainers = dock?.info?.ContainersRunning ?? 0;
  const totalContainers = dock?.info?.Containers ?? 0;
  const containerPct =
    totalContainers > 0 ? (runningContainers / totalContainers) * 100 : 0;

  return (
    <div className="space-y-6">
      {/* Optional Warning Banner if API had errors */}
      {error && (
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 p-4 text-xs text-amber-700 dark:text-amber-400">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={handleManualRefresh}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-medium cursor-pointer transition-colors shadow-2xs"
          >
            <RefreshCw className="h-3 w-3" />
            <span>{t("common.refresh")}</span>
          </button>
        </div>
      )}

      {/* VPS Host Header Card */}
      <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-800/90 p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200/50 dark:border-indigo-800/40">
              <Server className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {currentSys.hostname || "VPS Host"}
                </h2>
                <StatusBadge
                  status="healthy"
                  label={lang === "vi" ? "Host Trực Tuyến" : "Online"}
                />
              </div>
              <p className="mt-1 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 flex-wrap">
                <span className="inline-flex items-center gap-1">
                  <Terminal className="h-3.5 w-3.5" />
                  {currentSys.os}/{currentSys.arch}
                </span>
                <span>•</span>
                <span>{currentSys.cpuCores} Cores</span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  Uptime: {formatDuration(currentSys.uptimeSec, lang === "vi")}
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-center">
            <button
              type="button"
              onClick={handleManualRefresh}
              disabled={isRefreshing}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors disabled:opacity-60 cursor-pointer shadow-2xs"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin text-indigo-500" : "text-slate-500"}`}
              />
              <span>{isRefreshing ? t("common.loading") : t("common.refresh")}</span>
            </button>
          </div>
        </div>

        {!currentSys.supported && (
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-amber-500/10 border border-amber-500/20 px-3.5 py-2 text-xs text-amber-800 dark:text-amber-300">
            <Info className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <span>
              Detailed hardware metrics are fully supported on native Linux VPS environments.
            </span>
          </div>
        )}
      </div>

      {/* Primary Hardware Metrics Grid */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 px-1">
          {t("overview.title")}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatGaugeCard
            title={t("overview.cpuUsage")}
            value={currentSys.cpuPercent}
            icon={<Cpu className="h-5 w-5" />}
            detail={`Load: ${currentSys.load1.toFixed(2)} · ${currentSys.load5.toFixed(2)} · ${currentSys.load15.toFixed(2)}`}
            badge={
              <StatusBadge
                status={currentSys.cpuPercent >= 90 ? "critical" : currentSys.cpuPercent >= 75 ? "warning" : "healthy"}
                label={currentSys.cpuPercent >= 90 ? "Critical" : currentSys.cpuPercent >= 75 ? "High" : "Healthy"}
              />
            }
          />

          <StatGaugeCard
            title={t("overview.ramUsage")}
            value={memPct}
            displayValue={formatBytes(currentSys.memUsed)}
            icon={<HardDrive className="h-5 w-5" />}
            detail={`${formatBytes(currentSys.memUsed)} / ${formatBytes(currentSys.memTotal)}`}
            badge={
              <StatusBadge
                status={memPct >= 90 ? "critical" : memPct >= 75 ? "warning" : "healthy"}
                label={`${memPct.toFixed(0)}%`}
              />
            }
          />

          <StatGaugeCard
            title={`${t("overview.diskUsage")} (${currentSys.diskPath || "/"})`}
            value={diskPct}
            displayValue={formatBytes(currentSys.diskUsed)}
            icon={<Database className="h-5 w-5" />}
            detail={`${formatBytes(currentSys.diskUsed)} / ${formatBytes(currentSys.diskTotal)}`}
            badge={
              <StatusBadge
                status={diskPct >= 90 ? "critical" : diskPct >= 85 ? "warning" : "healthy"}
                label={diskPct >= 90 ? ">=90%" : diskPct >= 85 ? "Prune" : "OK"}
              />
            }
          />

          <StatGaugeCard
            title={t("overview.containers")}
            value={containerPct}
            displayValue={`${runningContainers} / ${totalContainers}`}
            icon={<Box className="h-5 w-5" />}
            detail={`${dock?.info?.ContainersStopped ?? 0} ${t("overview.stoppedStatus")}`}
            inverseThresholds={totalContainers > 0}
            badge={
              <StatusBadge
                status={dock?.reachable ? "healthy" : "critical"}
                label={dock?.reachable ? (lang === "vi" ? "Docker Kết Nối" : "Connected") : "Offline"}
              />
            }
          />
        </div>
      </div>

      {/* 3-Day Resource Trend Chart */}
      <ResourceTrendChart
        points={historyPoints}
        range={historyRange}
        onRangeChange={handleRangeChange}
        loading={historyLoading}
        error={historyError}
      />

      {/* Docker Engine Info & Sub-metrics */}
      {dock && (
        <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-800/90 p-5 sm:p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <Layers className="h-4 w-4 text-indigo-500" />
              <span>{t("overview.dockerVersion")}</span>
            </h3>
            <span className="text-xs text-slate-400 font-mono">
              v{dock.version?.Version || "N/A"} ({dock.version?.ApiVersion || "API"})
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800/60">
              <span className="text-slate-500 block mb-1">{t("overview.runningStatus")}</span>
              <span className="font-bold text-base text-emerald-600 dark:text-emerald-400">
                {dock.info?.ContainersRunning ?? 0}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800/60">
              <span className="text-slate-500 block mb-1">{t("overview.stoppedStatus")}</span>
              <span className="font-bold text-base text-slate-700 dark:text-slate-300">
                {dock.info?.ContainersStopped ?? 0}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800/60">
              <span className="text-slate-500 block mb-1">Docker Images</span>
              <span className="font-bold text-base text-indigo-600 dark:text-indigo-400">
                {dock.info?.Images ?? 0}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800/60">
              <span className="text-slate-500 block mb-1">Server Architecture</span>
              <span className="font-bold text-base text-slate-800 dark:text-slate-200">
                {dock.version?.Arch || currentSys.arch}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
