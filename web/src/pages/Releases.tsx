import { useEffect, useState, useCallback } from "react";
import {
  GitBranch,
  RotateCcw,
  RefreshCw,
  Terminal,
  Loader2,
  Clock,
  User,
  Radio,
  AlertCircle,
  Copy,
  Check,
  X,
  ShieldAlert,
} from "lucide-react";
import { api, type ReleaseWithApp, type App } from "../api";
import { StatusBadge, type StatusVariant } from "../components/ui/StatusBadge";
import { useToast } from "../toastContext";
import { useLanguage } from "../languageContext";

export default function Releases() {
  const { t, lang } = useLanguage();
  const toast = useToast();

  const [releases, setReleases] = useState<ReleaseWithApp[]>([]);
  const [apps, setApps] = useState<App[]>([]);
  const [selectedAppId, setSelectedAppId] = useState<string>("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Modals state
  const [activeLogRelease, setActiveLogRelease] = useState<ReleaseWithApp | null>(null);
  const [rollbackTarget, setRollbackTarget] = useState<ReleaseWithApp | null>(null);
  const [rollingBack, setRollingBack] = useState(false);
  const [copiedLog, setCopiedLog] = useState(false);

  const fetchReleasesAndApps = useCallback(async () => {
    try {
      const [releaseData, appData] = await Promise.all([
        api.releases.list(),
        api.apps.list(),
      ]);
      setReleases(releaseData);
      setApps(appData);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : t("common.error"));
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, [t]);

  useEffect(() => {
    let isMounted = true;
    Promise.all([api.releases.list(), api.apps.list()])
      .then(([releaseData, appData]) => {
        if (!isMounted) return;
        setReleases(releaseData);
        setApps(appData);
        setLoading(false);
      })
      .catch((err) => {
        if (!isMounted) return;
        setError(err instanceof Error ? err.message : t("common.error"));
        setLoading(false);
      });

    // Auto refresh every 4s for latest release status
    const intervalTimer = setInterval(() => {
      api.releases
        .list()
        .then((updated) => {
          if (!isMounted) return;
          setReleases(updated);
          setError("");
        })
        .catch((err) => {
          if (!isMounted) return;
          setError(err instanceof Error ? err.message : t("common.error"));
        });
    }, 4000);

    return () => {
      isMounted = false;
      clearInterval(intervalTimer);
    };
  }, [t]);

  const handleManualRefresh = () => {
    setIsRefreshing(true);
    fetchReleasesAndApps();
  };

  const handleConfirmRollback = async () => {
    if (!rollbackTarget) return;
    setRollingBack(true);
    try {
      await api.apps.rollback(rollbackTarget.appId, rollbackTarget.id);
      toast.success(t("toasts.rollbackStarted"));
      setRollbackTarget(null);
      fetchReleasesAndApps();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("common.error"));
    } finally {
      setRollingBack(false);
    }
  };

  const copyLogText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedLog(true);
    toast.success(t("toasts.copiedSuccess"));
    setTimeout(() => setCopiedLog(false), 2000);
  };

  const filteredReleases = selectedAppId === "all"
    ? releases
    : releases.filter((r) => r.appId === Number(selectedAppId));

  const formatTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleString(lang === "vi" ? "vi-VN" : "en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
    } catch {
      return isoString;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t("releases.title")}
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {t("releases.subtitle")}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* App filter dropdown */}
          <select
            value={selectedAppId}
            onChange={(e) => setSelectedAppId(e.target.value)}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/80 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:border-indigo-500 focus:outline-hidden shadow-2xs"
          >
            <option value="all">{t("releases.allApps")}</option>
            {apps.map((app) => (
              <option key={app.id} value={app.id}>
                {app.name} ({app.slug})
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleManualRefresh}
            disabled={isRefreshing}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/80 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 shadow-2xs transition-colors disabled:opacity-60 cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin text-indigo-500" : "text-slate-500"}`} />
            <span className="hidden sm:inline">{t("common.refresh")}</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-3 rounded-2xl bg-rose-500/10 border border-rose-500/20 p-4 text-xs text-rose-700 dark:text-rose-400">
          <AlertCircle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
          <span>{error}</span>
        </div>
      )}

      {/* Releases Timeline List */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-slate-500">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-500 mb-3" />
          <p className="text-xs font-medium">{t("common.loading")}</p>
        </div>
      ) : filteredReleases.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 p-12 text-center bg-white dark:bg-slate-800/50">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 mb-3">
            <GitBranch className="h-6 w-6" />
          </div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{t("releases.noReleases")}</h3>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredReleases.map((r) => {
            const isDeploying = r.status === "deploying" || r.status === "pending";
            const badgeVariant: StatusVariant =
              r.status === "healthy"
                ? "healthy"
                : r.status === "deploying" || r.status === "pending"
                ? "deploying"
                : r.status === "rolled_back"
                ? "rollback"
                : "failed";

            return (
              <div
                key={r.id}
                className="rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-800/90 p-4 sm:p-5 shadow-xs transition-all hover:border-slate-300 dark:hover:border-slate-700"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  {/* Left: App & Version */}
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200/50 dark:border-indigo-800/40">
                      <GitBranch className="h-5 w-5" />
                    </div>

                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">
                          {r.appName || `App #${r.appId}`}
                        </span>
                        <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 px-2 py-0.5 rounded-md border border-indigo-200/50 dark:border-indigo-800/40">
                          {r.versionTag}
                        </span>
                        <StatusBadge
                          status={badgeVariant}
                          label={
                            r.status === "healthy"
                              ? (lang === "vi" ? "Hoàn tất" : "Healthy")
                              : isDeploying
                              ? (lang === "vi" ? "Đang chạy..." : "Deploying...")
                              : r.status === "rolled_back"
                              ? (lang === "vi" ? "Đã Rollback" : "Rolled Back")
                              : (lang === "vi" ? "Thất bại" : "Failed")
                          }
                          pulse={isDeploying}
                        />
                      </div>

                      <div className="mt-1 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 flex-wrap">
                        <span className="flex items-center gap-1">
                          {r.triggeredBy === "webhook" ? (
                            <Radio className="h-3 w-3 text-emerald-500" />
                          ) : r.triggeredBy === "rollback" ? (
                            <RotateCcw className="h-3 w-3 text-amber-500" />
                          ) : (
                            <User className="h-3 w-3 text-indigo-500" />
                          )}
                          <span className="capitalize">{r.triggeredBy}</span>
                        </span>

                        {r.gitCommit && (
                          <>
                            <span>•</span>
                            <span className="font-mono">
                              commit {r.gitCommit.slice(0, 7)}
                            </span>
                          </>
                        )}

                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {formatTime(r.startedAt)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => setActiveLogRelease(r)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                    >
                      <Terminal className="h-3.5 w-3.5" />
                      <span>{t("releases.viewLogs")}</span>
                    </button>

                    {r.status === "healthy" && (
                      <button
                        type="button"
                        onClick={() => setRollbackTarget(r)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400 hover:bg-amber-500/20 transition-colors cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>{t("releases.rollbackBtn")}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Release Logs Modal */}
      {activeLogRelease && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 dark:bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl flex flex-col max-h-[85vh]">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                  <Terminal className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {t("releases.logsModalTitle")}: {activeLogRelease.versionTag}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {activeLogRelease.appName} ({activeLogRelease.appSlug})
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => copyLogText(activeLogRelease.logs)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  title={t("common.copy")}
                >
                  {copiedLog ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveLogRelease(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  aria-label={t("common.close")}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto rounded-xl bg-slate-950 p-4 font-mono text-xs text-slate-200 leading-relaxed border border-slate-800/80">
              {activeLogRelease.logs ? (
                <pre className="whitespace-pre-wrap">{activeLogRelease.logs}</pre>
              ) : (
                <p className="text-slate-500">No logs recorded yet.</p>
              )}
            </div>

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveLogRelease(null)}
                className="rounded-xl bg-slate-100 dark:bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                {t("common.close")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Rollback Confirmation Modal */}
      {rollbackTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 dark:bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border border-amber-200/50 dark:border-amber-800/40">
                <ShieldAlert className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {t("releases.rollbackConfirmTitle")}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {rollbackTarget.appName}
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-amber-500/10 border border-amber-500/20 p-4 text-xs text-amber-900 dark:text-amber-300 space-y-2 mb-5">
              <p>
                {t("releases.rollbackConfirmDesc", { app: rollbackTarget.appName, tag: rollbackTarget.versionTag })}
              </p>
              <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 font-mono font-bold text-sm text-indigo-600 dark:text-indigo-400 border border-amber-500/30">
                {rollbackTarget.versionTag}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setRollbackTarget(null)}
                disabled={rollingBack}
                className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                {t("common.cancel")}
              </button>
              <button
                type="button"
                onClick={handleConfirmRollback}
                disabled={rollingBack}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-600 hover:bg-amber-700 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-all disabled:opacity-60 cursor-pointer"
              >
                {rollingBack && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>{rollingBack ? t("common.loading") : t("releases.rollbackBtn")}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
