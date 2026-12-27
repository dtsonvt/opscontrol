import { useEffect, useState, useCallback } from "react";
import {
  Trash2,
  HardDrive,
  Server,
  Database,
  Lock,
  Clock,
  RefreshCw,
  Loader2,
  AlertTriangle,
  History,
  Terminal,
  ArrowUpCircle,
} from "lucide-react";
import { api, type GovernorStatus, type AuditEntry, type SystemSnapshot, type UpdateStatus } from "../api";
import { StatusBadge } from "../components/ui/StatusBadge";
import { ConfirmModal } from "../components/ui/ConfirmModal";
import { useToast } from "../toastContext";
import { useLanguage } from "../languageContext";

function formatBytes(bytesCount: number): string {
  if (!bytesCount || bytesCount <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.min(
    Math.floor(Math.log(bytesCount) / Math.log(1024)),
    units.length - 1
  );
  return `${(bytesCount / 1024 ** i).toFixed(i ? 1 : 0)} ${units[i]}`;
}

export default function Settings() {
  const { t, lang } = useLanguage();
  const toast = useToast();

  const [govStatus, setGovStatus] = useState<GovernorStatus | null>(null);
  const [systemInfo, setSystemInfo] = useState<SystemSnapshot | null>(null);
  const [auditLogs, setAuditLogs] = useState<AuditEntry[]>([]);
  const [updateStatus, setUpdateStatus] = useState<UpdateStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [pruning, setPruning] = useState(false);
  const [isPruneModalOpen, setIsPruneModalOpen] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);

  const loadData = useCallback(async () => {
    try {
      const [govData, sysData, auditData, updData] = await Promise.all([
        api.governor.status(),
        api.system(),
        api.audit.list(),
        api.update.status(),
      ]);
      setGovStatus(govData);
      setSystemInfo(sysData);
      setAuditLogs(auditData);
      setUpdateStatus(updData);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : t("common.error"));
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    let isMounted = true;
    Promise.all([
      api.governor.status(),
      api.system(),
      api.audit.list(),
      api.update.status(),
    ])
      .then(([gData, sData, aData, uData]) => {
        if (!isMounted) return;
        setGovStatus(gData);
        setSystemInfo(sData);
        setAuditLogs(aData);
        setUpdateStatus(uData);
        setLoading(false);
      })
      .catch((err) => {
        if (!isMounted) return;
        setError(err instanceof Error ? err.message : t("common.error"));
        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [t]);

  const confirmPruneNow = async () => {
    setPruning(true);
    try {
      const res = await api.governor.prune();
      const freed = formatBytes(res.spaceReclaimed);
      toast.success(t("toasts.pruneSuccess", { space: freed }));
      setIsPruneModalOpen(false);
      loadData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("common.error"));
    } finally {
      setPruning(false);
    }
  };

  const confirmSelfUpdate = async () => {
    setUpdating(true);
    try {
      await api.update.trigger();
      toast.success(t("settings.updateTriggered"));
      setIsUpdateModalOpen(false);
      loadData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("common.error"));
    } finally {
      setUpdating(false);
    }
  };

  const diskPct = govStatus?.diskUsagePercent ?? 0;
  const diskTheme =
    diskPct >= 90
      ? { bar: "bg-rose-500", text: "text-rose-600 dark:text-rose-400" }
      : diskPct >= 85
      ? { bar: "bg-amber-500", text: "text-amber-600 dark:text-amber-400" }
      : { bar: "bg-emerald-500", text: "text-emerald-600 dark:text-emerald-400" };

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t("settings.title")}
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {t("settings.subtitle")}
          </p>
        </div>

        <button
          type="button"
          onClick={loadData}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/80 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 shadow-2xs transition-colors cursor-pointer self-start sm:self-auto"
        >
          <RefreshCw className="h-3.5 w-3.5 text-slate-500" />
          <span>{t("common.refresh")}</span>
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-3 rounded-2xl bg-rose-500/10 border border-rose-500/20 p-4 text-xs text-rose-700 dark:text-rose-400">
          <AlertTriangle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-slate-500">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-500 mb-3" />
          <p className="text-xs font-medium">{t("common.loading")}</p>
        </div>
      ) : (
        <>
          {/* Section 1: Resource Governance & Auto-Prune */}
          <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-800/90 p-5 sm:p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200/50 dark:border-indigo-800/40 shadow-2xs">
                  <HardDrive className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {t("settings.diskHeader")}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t("settings.diskDesc")}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsPruneModalOpen(true)}
                disabled={pruning}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-500 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-all disabled:opacity-60 cursor-pointer self-start sm:self-auto"
              >
                <Trash2 className="h-4 w-4" />
                <span>{pruning ? t("settings.pruning") : t("settings.pruneNowBtn")}</span>
              </button>
            </div>

            {/* Disk Gauge Meter */}
            <div className="space-y-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800/60">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  {t("settings.diskUsage")}: {formatBytes(systemInfo?.diskUsed ?? 0)} / {formatBytes(systemInfo?.diskTotal ?? 0)}
                </span>
                <span className={`font-bold ${diskTheme.text}`}>
                  {diskPct.toFixed(1)}%
                </span>
              </div>

              <div className="relative h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${diskTheme.bar}`}
                  style={{ width: `${Math.min(100, Math.max(0, diskPct))}%` }}
                />
              </div>

              {/* Thresholds Explanation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/60 shadow-2xs">
                  <StatusBadge status="warning" label="85%" />
                  <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                    {t("settings.threshold85")}
                  </p>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/60 shadow-2xs">
                  <StatusBadge status="critical" label="90%" />
                  <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                    {t("settings.threshold90")}
                  </p>
                </div>
              </div>
            </div>

            {/* Last Prune Info */}
            <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-1">
              <span>
                {t("settings.lastPrune")}: {govStatus?.lastPruneTime ? new Date(govStatus.lastPruneTime).toLocaleString(lang === "vi" ? "vi-VN" : "en-US") : t("settings.neverPruned")}
              </span>
              <span>
                {t("settings.freedSpace")}: {formatBytes(govStatus?.lastPruneBytes ?? 0)}
              </span>
            </div>
          </div>

          {/* Section 1b: Self-Update via Watchtower */}
          <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-800/90 p-5 sm:p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-800/40 shadow-2xs">
                  <ArrowUpCircle className="h-6 w-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {t("settings.updateHeader")}
                    </h3>
                    <StatusBadge
                      status={updateStatus?.enabled ? "healthy" : "neutral"}
                      label={updateStatus?.enabled ? t("settings.updateEnabled") : t("settings.updateDisabled")}
                    />
                  </div>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {t("settings.updateDesc")}
                  </p>
                  <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                    {t("settings.updateCurrentVersion")}:{" "}
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {updateStatus?.currentVersion || "dev"}
                    </span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsUpdateModalOpen(true)}
                disabled={updating || !updateStatus?.enabled}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer self-start sm:self-auto shrink-0"
              >
                <ArrowUpCircle className={`h-4 w-4 ${updating ? "animate-spin" : ""}`} />
                <span>{updating ? t("settings.updating") : t("settings.updateBtn")}</span>
              </button>
            </div>

            {!updateStatus?.enabled && (
              <div className="mt-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800/60 px-3.5 py-2.5 text-[11px] text-slate-600 dark:text-slate-400">
                {t("settings.updateDisabledHint")}
              </div>
            )}
          </div>

          {/* Section 2: Architecture & Runtime Specs */}
          <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-800/90 p-5 sm:p-6 shadow-xs">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-2">
              <Server className="h-4 w-4 text-indigo-500" />
              <span>{t("settings.specsHeader")}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800/60 space-y-1">
                <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                  <Database className="h-3.5 w-3.5 text-indigo-500" />
                  {t("settings.sqliteMode")}
                </span>
                <span className="font-bold text-sm text-slate-900 dark:text-white block">WAL Mode</span>
                <p className="text-[11px] text-slate-500">Single-writer lock, synchronous NORMAL</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800/60 space-y-1">
                <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                  <Lock className="h-3.5 w-3.5 text-indigo-500" />
                  {t("settings.tokenSecurity")}
                </span>
                <span className="font-bold text-sm text-slate-900 dark:text-white block">AES-256-GCM</span>
                <p className="text-[11px] text-slate-500">Nonce 12-byte random with crypto/rand</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800/60 space-y-1">
                <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-indigo-500" />
                  {t("settings.dockerApi")}
                </span>
                <span className="font-bold text-sm text-slate-900 dark:text-white block">Unix Socket / Proxy</span>
                <p className="text-[11px] text-slate-500">100% Native API, zero external shell</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800/60 space-y-1">
                <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                  <Clock className="h-3.5 w-3.5 text-indigo-500" />
                  {t("settings.sessionDuration")}
                </span>
                <span className="font-bold text-sm text-slate-900 dark:text-white block">7 Days</span>
                <p className="text-[11px] text-slate-500">HttpOnly, SameSite=Lax, CSRF Guard</p>
              </div>
            </div>
          </div>

          {/* Section 3: Audit Logs Timeline */}
          <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-800/90 p-5 sm:p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <History className="h-4 w-4 text-indigo-500" />
                <span>{t("settings.auditHeader")}</span>
              </h3>
              <span className="text-xs text-slate-400">{auditLogs.length} events</span>
            </div>

            {auditLogs.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">{t("settings.noAuditLogs")}</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="pb-3 font-semibold">{t("settings.auditTime")}</th>
                      <th className="pb-3 font-semibold">{t("settings.auditUser")}</th>
                      <th className="pb-3 font-semibold">{t("settings.auditAction")}</th>
                      <th className="pb-3 font-semibold">{t("settings.auditDetails")}</th>
                      <th className="pb-3 font-semibold">{t("settings.auditIp")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-mono text-[11px]">
                    {auditLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-700/30 transition-colors">
                        <td className="py-2.5 text-slate-500 whitespace-nowrap">
                          {new Date(log.createdAt).toLocaleString(lang === "vi" ? "vi-VN" : "en-US")}
                        </td>
                        <td className="py-2.5 text-slate-900 dark:text-slate-100 font-semibold font-sans">
                          {log.username}
                        </td>
                        <td className="py-2.5">
                          <span className="rounded-md bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 text-indigo-600 dark:text-indigo-400 font-bold border border-indigo-200/50 dark:border-indigo-800/40">
                            {log.action}
                          </span>
                        </td>
                        <td className="py-2.5 text-slate-600 dark:text-slate-300 font-sans max-w-md truncate">
                          {log.detail || "-"}
                        </td>
                        <td className="py-2.5 text-slate-400">
                          {log.ip || "127.0.0.1"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}

      {/* Custom Popup Modal for Prune Confirmation */}
      <ConfirmModal
        isOpen={isPruneModalOpen}
        title={t("settings.pruneConfirmTitle")}
        description={t("settings.pruneConfirmDesc")}
        confirmText={t("settings.pruneNowBtn")}
        cancelText={t("common.cancel")}
        variant="warning"
        isLoading={pruning}
        onConfirm={confirmPruneNow}
        onCancel={() => setIsPruneModalOpen(false)}
      />

      {/* Custom Popup Modal for Self-Update Confirmation */}
      <ConfirmModal
        isOpen={isUpdateModalOpen}
        title={t("settings.updateConfirmTitle")}
        description={t("settings.updateConfirmDesc")}
        confirmText={t("settings.updateBtn")}
        cancelText={t("common.cancel")}
        variant="warning"
        isLoading={updating}
        onConfirm={confirmSelfUpdate}
        onCancel={() => setIsUpdateModalOpen(false)}
      />
    </div>
  );
}
