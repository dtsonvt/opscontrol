import { useEffect, useState, useCallback, useId } from "react";
import {
  Archive,
  Plus,
  Trash2,
  ShieldCheck,
  User,
  AlertCircle,
  X,
  Loader2,
} from "lucide-react";
import { api, type Registry } from "../api";
import { ConfirmModal } from "../components/ui/ConfirmModal";
import { useToast } from "../toastContext";
import { useLanguage } from "../languageContext";

export default function Registries() {
  const { t } = useLanguage();
  const toast = useToast();

  const [registries, setRegistries] = useState<Registry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [registryToDelete, setRegistryToDelete] = useState<Registry | null>(null);

  // Form states
  const [name, setName] = useState("");
  const [host, setHost] = useState("docker.io");
  const [username, setUsername] = useState("");
  const [token, setToken] = useState("");
  const [formError, setFormError] = useState("");

  const nameInputId = useId();
  const hostSelectId = useId();
  const userInputId = useId();
  const tokenInputId = useId();

  const refreshRegistries = useCallback(async () => {
    try {
      const data = await api.registries.list();
      setRegistries(data);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : t("common.error"));
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    let isMounted = true;
    api.registries.list()
      .then((data) => {
        if (!isMounted) return;
        setRegistries(data);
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

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !host.trim() || !username.trim() || !token.trim()) {
      setFormError(t("common.required"));
      return;
    }

    setSubmitting(true);
    setFormError("");
    try {
      await api.registries.create({
        name: name.trim(),
        host: host.trim(),
        username: username.trim(),
        token: token.trim(),
      });
      setModalOpen(false);
      setName("");
      setUsername("");
      setToken("");
      toast.success(t("toasts.registryAdded"));
      refreshRegistries();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : t("common.error"));
    } finally {
      setSubmitting(false);
    }
  };

  const confirmDelete = async () => {
    if (!registryToDelete) return;
    setDeletingId(registryToDelete.id);
    try {
      await api.registries.delete(registryToDelete.id);
      setRegistries((prev) => prev.filter((r) => r.id !== registryToDelete.id));
      toast.success(t("toasts.registryDeleted"));
      setRegistryToDelete(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("common.error"));
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t("registries.title")}
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {t("registries.subtitle")}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setFormError("");
            setModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-500 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>{t("registries.addRegistry")}</span>
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-3 rounded-2xl bg-rose-500/10 border border-rose-500/20 p-4 text-xs text-rose-700 dark:text-rose-400">
          <AlertCircle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
          <span>{error}</span>
        </div>
      )}

      {/* Registries List */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-slate-500">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-500 mb-3" />
          <p className="text-xs font-medium">{t("common.loading")}</p>
        </div>
      ) : registries.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 p-12 text-center bg-white dark:bg-slate-800/50">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 mb-3">
            <Archive className="h-6 w-6" />
          </div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{t("registries.noRegistries")}</h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            {t("registries.noRegistriesDesc")}
          </p>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="mt-4 inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer shadow-2xs"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{t("registries.addRegistry")}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {registries.map((r) => (
            <div
              key={r.id}
              className="rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-800/90 p-5 shadow-xs transition-all hover:border-slate-300 dark:hover:border-slate-700"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200/50 dark:border-indigo-800/40">
                    <Archive className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{r.name}</h3>
                    <p className="font-mono text-xs text-slate-500 dark:text-slate-400">{r.host}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setRegistryToDelete(r)}
                  disabled={deletingId === r.id}
                  title={t("registries.deleteRegistry")}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer disabled:opacity-50"
                  aria-label={t("registries.deleteRegistry")}
                >
                  {deletingId === r.id ? (
                    <Loader2 className="h-4 w-4 animate-spin text-rose-500" />
                  ) : (
                    <Trash2 className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/60 space-y-2 text-xs">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5" />
                    <span>{t("registries.username")}:</span>
                  </span>
                  <span className="font-medium text-slate-900 dark:text-slate-200">{r.username}</span>
                </div>

                <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                    <span>Token:</span>
                  </span>
                  <span className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-md border border-emerald-200/50 dark:border-emerald-800/40">
                    AES-256-GCM
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Add Registry */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 dark:bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                  <Archive className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {t("registries.addModalTitle")}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                aria-label={t("common.close")}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {formError && (
              <div className="mb-4 flex items-center gap-2 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900/50 p-3 text-xs text-rose-700 dark:text-rose-400">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleCreate} className="space-y-4 text-xs">
              <div>
                <label htmlFor={nameInputId} className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t("apps.appName")} <span className="text-rose-500">*</span>
                </label>
                <input
                  id={nameInputId}
                  type="text"
                  required
                  placeholder="e.g. My GitLab, Docker Hub"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 px-3.5 py-2.5 text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label htmlFor={hostSelectId} className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t("registries.host")} <span className="text-rose-500">*</span>
                </label>
                <select
                  id={hostSelectId}
                  value={host}
                  onChange={(e) => setHost(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 px-3.5 py-2.5 text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="docker.io">Docker Hub (docker.io)</option>
                  <option value="ghcr.io">GitHub Packages (ghcr.io)</option>
                  <option value="registry.gitlab.com">GitLab Registry (registry.gitlab.com)</option>
                  <option value="quay.io">Quay.io</option>
                </select>
              </div>

              <div>
                <label htmlFor={userInputId} className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t("registries.username")} <span className="text-rose-500">*</span>
                </label>
                <input
                  id={userInputId}
                  type="text"
                  required
                  placeholder={t("registries.userPlaceholder")}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 px-3.5 py-2.5 text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label htmlFor={tokenInputId} className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t("registries.tokenOrPassword")} <span className="text-rose-500">*</span>
                </label>
                <input
                  id={tokenInputId}
                  type="password"
                  required
                  placeholder={t("registries.passPlaceholder")}
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 px-3.5 py-2.5 text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500 font-mono"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  {t("common.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-all disabled:opacity-50"
                >
                  {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  <span>{t("common.save")}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirm Delete Registry Modal */}
      <ConfirmModal
        isOpen={registryToDelete !== null}
        title={t("registries.deleteConfirmTitle")}
        description={t("registries.deleteConfirmDesc", { host: registryToDelete?.host || "" })}
        confirmText={t("common.delete")}
        cancelText={t("common.cancel")}
        variant="danger"
        isLoading={deletingId !== null}
        onConfirm={confirmDelete}
        onCancel={() => setRegistryToDelete(null)}
      />
    </div>
  );
}
