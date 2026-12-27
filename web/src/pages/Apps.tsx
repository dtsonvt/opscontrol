import { useEffect, useState, type FormEvent } from "react";
import {
  Layers,
  Plus,
  Trash2,
  Edit2,
  Copy,
  Check,
  Key,
  Cpu,
  HardDrive,
  Network,
  Activity,
  Loader2,
  AlertCircle,
  RefreshCw,
  X,
  Code2,
  Rocket,
  Eye,
  EyeOff,
  FileText,
  Sparkles,
} from "lucide-react";
import { api, type App, type CreateAppInput } from "../api";
import { StatusBadge } from "../components/ui/StatusBadge";
import { ConfirmModal } from "../components/ui/ConfirmModal";
import { useToast } from "../toastContext";
import { useLanguage } from "../languageContext";

export default function Apps() {
  const { t, lang } = useLanguage();
  const toast = useToast();

  const [apps, setApps] = useState<App[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Create / Edit modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingApp, setEditingApp] = useState<App | null>(null);

  // Platform & KeyVault Presets
  const [platform, setPlatform] = useState<string>("nodejs");
  const [bulkModalOpen, setBulkModalOpen] = useState(false);
  const [bulkText, setBulkText] = useState("");

  // CI/CD Template Modal
  const [cicdModalApp, setCicdModalApp] = useState<App | null>(null);
  const [cicdTab, setCicdTab] = useState<"github" | "gitlab">("github");
  const [copiedYaml, setCopiedYaml] = useState(false);

  // Form states
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [imageRepo, setImageRepo] = useState("");
  const [currentTag, setCurrentTag] = useState("latest");
  const [portsInput, setPortsInput] = useState("8080:80");
  const [envPairs, setEnvPairs] = useState<{ key: string; value: string }[]>([
    { key: "NODE_ENV", value: "production" },
  ]);
  const [healthcheckUrl, setHealthcheckUrl] = useState("/healthz");
  const [memoryLimitMb, setMemoryLimitMb] = useState(256);
  const [cpuLimitCores, setCpuLimitCores] = useState(0.5);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [revealedEnv, setRevealedEnv] = useState<Record<number, boolean>>({});

  const isSensitiveKey = (key: string) =>
    /secret|token|key|pass|password|auth|private|database_url/i.test(key);

  const toggleRevealEnv = (idx: number) => {
    setRevealedEnv((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  // Webhook token revealed modal state
  const [tokenModalApp, setTokenModalApp] = useState<{ slug: string; token: string } | null>(null);
  const [copied, setCopied] = useState(false);

  // Reset token loading state
  const [resettingId, setResettingId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  // Confirm modals state
  const [appToDelete, setAppToDelete] = useState<App | null>(null);
  const [appToResetToken, setAppToResetToken] = useState<App | null>(null);

  // Manual deploy modal state
  const [deployModalApp, setDeployModalApp] = useState<App | null>(null);
  const [deployTag, setDeployTag] = useState("");
  const [deploying, setDeploying] = useState(false);

  const refreshApps = async () => {
    try {
      const data = await api.apps.list();
      setApps(data);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load applications");
    }
  };

  useEffect(() => {
    let isMounted = true;
    api.apps.list()
      .then((data) => {
        if (isMounted) {
          setApps(data);
          setError("");
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err instanceof Error ? err.message : "Failed to load applications");
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handlePlatformChange = (p: string) => {
    setPlatform(p);
    if (editingApp) return;

    if (p === "dotnet") {
      setPortsInput("8080:8080");
      setHealthcheckUrl("/healthz");
      setEnvPairs([
        { key: "ASPNETCORE_ENVIRONMENT", value: "Production" },
        { key: "ASPNETCORE_URLS", value: "http://+:8080" },
        { key: "ConnectionStrings__DefaultConnection", value: "Server=10.0.0.1;Database=appdb;User Id=postgres;Password=your_secret;" },
      ]);
    } else if (p === "nodejs") {
      setPortsInput("3000:3000");
      setHealthcheckUrl("/healthz");
      setEnvPairs([
        { key: "NODE_ENV", value: "production" },
        { key: "PORT", value: "3000" },
        { key: "DATABASE_URL", value: "postgres://postgres:password@10.0.0.1:5432/appdb" },
      ]);
    } else if (p === "python") {
      setPortsInput("8000:8000");
      setHealthcheckUrl("/healthz");
      setEnvPairs([
        { key: "PYTHONUNBUFFERED", value: "1" },
        { key: "PORT", value: "8000" },
      ]);
    } else if (p === "go") {
      setPortsInput("8080:8080");
      setHealthcheckUrl("/healthz");
      setEnvPairs([
        { key: "GIN_MODE", value: "release" },
        { key: "PORT", value: "8080" },
      ]);
    } else if (p === "java") {
      setPortsInput("8080:8080");
      setHealthcheckUrl("/actuator/health");
      setEnvPairs([
        { key: "SPRING_PROFILES_ACTIVE", value: "prod" },
        { key: "JAVA_OPTS", value: "-Xmx512m -Xms256m" },
      ]);
    }
  };

  const handleBulkImport = (raw: string) => {
    if (!raw.trim()) return;
    const parsedPairs: { key: string; value: string }[] = [];

    const trimmed = raw.trim();
    if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
      try {
        const json = JSON.parse(trimmed);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const flatten = (obj: Record<string, any>, prefix = "") => {
          for (const [k, v] of Object.entries(obj)) {
            const separator = platform === "dotnet" ? "__" : "_";
            const fullKey = prefix ? `${prefix}${separator}${k}` : k;
            if (v !== null && typeof v === "object" && !Array.isArray(v)) {
              flatten(v, fullKey);
            } else {
              parsedPairs.push({ key: fullKey, value: String(v) });
            }
          }
        };
        flatten(json);
      } catch {
        // Fallback
      }
    }

    if (parsedPairs.length === 0) {
      const lines = raw.split(/\r?\n/);
      for (const line of lines) {
        const l = line.trim();
        if (!l || l.startsWith("#")) continue;
        const eqIdx = l.indexOf("=");
        if (eqIdx > 0) {
          let k = l.substring(0, eqIdx).trim();
          let v = l.substring(eqIdx + 1).trim();
          if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
            v = v.substring(1, v.length - 1);
          }
          if (platform === "dotnet" && k.includes(":")) {
            k = k.replaceAll(":", "__");
          }
          parsedPairs.push({ key: k, value: v });
        }
      }
    }

    if (parsedPairs.length > 0) {
      const mergedMap = new Map<string, string>();
      for (const pair of envPairs) {
        if (pair.key.trim()) mergedMap.set(pair.key.trim(), pair.value);
      }
      for (const pair of parsedPairs) {
        mergedMap.set(pair.key, pair.value);
      }
      const newPairs = Array.from(mergedMap.entries()).map(([key, value]) => ({ key, value }));
      setEnvPairs(newPairs);
      toast.success(lang === "vi" ? `Đã nhập thành công ${parsedPairs.length} biến môi trường!` : `Successfully imported ${parsedPairs.length} variables!`);
      setBulkModalOpen(false);
      setBulkText("");
    } else {
      toast.error(lang === "vi" ? "Không tìm thấy biến hợp lệ trong nội dung vừa dán!" : "No valid variables found!");
    }
  };

  const openCreateModal = () => {
    setEditingApp(null);
    setName("");
    setSlug("");
    setImageRepo("");
    setCurrentTag("latest");
    setPlatform("nodejs");
    setPortsInput("3000:3000");
    setEnvPairs([
      { key: "NODE_ENV", value: "production" },
      { key: "PORT", value: "3000" },
    ]);
    setHealthcheckUrl("/healthz");
    setMemoryLimitMb(256);
    setCpuLimitCores(0.5);
    setFormError("");
    setModalOpen(true);
  };

  const openEditModal = (app: App) => {
    setEditingApp(app);
    setName(app.name);
    setSlug(app.slug);
    setImageRepo(app.imageRepo);
    setCurrentTag(app.currentTag || "latest");
    setPortsInput(app.ports.join(", "));
    const pairs = Object.entries(app.env).map(([k, v]) => ({ key: k, value: v }));
    setEnvPairs(pairs.length > 0 ? pairs : [{ key: "", value: "" }]);
    setHealthcheckUrl(app.healthcheckUrl || "");
    setMemoryLimitMb(app.memoryLimitMb);
    setCpuLimitCores(app.cpuLimitCores);
    setFormError("");
    setModalOpen(true);
  };

  const handleNameChange = (val: string) => {
    setName(val);
    if (!editingApp) {
      const generated = val
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
      setSlug(generated);
    }
  };

  const handleAddEnv = () => {
    setEnvPairs([...envPairs, { key: "", value: "" }]);
  };

  const handleRemoveEnv = (index: number) => {
    setEnvPairs(envPairs.filter((_, i) => i !== index));
  };

  const handleEnvChange = (index: number, field: "key" | "value", val: string) => {
    const next = [...envPairs];
    next[index][field] = val;
    setEnvPairs(next);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError("");
    setSubmitting(true);

    const ports = portsInput
      .split(",")
      .map((p) => p.trim())
      .filter(Boolean);

    const envMap: Record<string, string> = {};
    for (const pair of envPairs) {
      if (pair.key.trim()) {
        envMap[pair.key.trim()] = pair.value;
      }
    }

    try {
      if (editingApp) {
        await api.apps.update(editingApp.id, {
          name: name.trim(),
          imageRepo: imageRepo.trim(),
          currentTag: currentTag.trim(),
          ports,
          env: envMap,
          healthcheckUrl: healthcheckUrl.trim(),
          memoryLimitMb,
          cpuLimitCores,
        });
        setModalOpen(false);
        refreshApps();
      } else {
        const payload: CreateAppInput = {
          name: name.trim(),
          slug: slug.trim(),
          imageRepo: imageRepo.trim(),
          currentTag: currentTag.trim(),
          ports,
          env: envMap,
          healthcheckUrl: healthcheckUrl.trim(),
          memoryLimitMb,
          cpuLimitCores,
        };
        const res = await api.apps.create(payload);
        setModalOpen(false);
        refreshApps();
        // Show token modal
        setTokenModalApp({ slug: res.app.slug, token: res.webhookToken });
      }
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Failed to save application configuration");
    } finally {
      setSubmitting(false);
    }
  };

  const confirmDeleteApp = async () => {
    if (!appToDelete) return;
    setDeletingId(appToDelete.id);
    try {
      await api.apps.delete(appToDelete.id);
      setApps((prev) => prev.filter((a) => a.id !== appToDelete.id));
      toast.success(t("toasts.appDeleted"));
      setAppToDelete(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("common.error"));
    } finally {
      setDeletingId(null);
    }
  };

  const confirmResetToken = async () => {
    if (!appToResetToken) return;
    setResettingId(appToResetToken.id);
    try {
      const res = await api.apps.resetToken(appToResetToken.id);
      setTokenModalApp({ slug: appToResetToken.slug, token: res.webhookToken });
      toast.success(t("toasts.tokenRegenerated"));
      setAppToResetToken(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("common.error"));
    } finally {
      setResettingId(null);
    }
  };

  const handleOpenDeployModal = (app: App) => {
    setDeployModalApp(app);
    setDeployTag(app.currentTag || "latest");
  };

  const handleManualDeploySubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!deployModalApp) return;
    setDeploying(true);
    try {
      await api.apps.deploy(deployModalApp.id, { versionTag: deployTag.trim() });
      toast.success(t("toasts.deployStarted", { name: deployModalApp.name }));
      setDeployModalApp(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("common.error"));
    } finally {
      setDeploying(false);
    }
  };

  const copyWebhookCommand = (tokenSlug: string, tokenVal: string) => {
    const origin = window.location.origin;
    const cmd = `curl -X POST "${origin}/api/webhooks/deploy/${tokenSlug}" \\\n  -H "X-Deploy-Token: ${tokenVal}" \\\n  -H "Content-Type: application/json" \\\n  -d '{"versionTag":"v1.0.0"}'`;
    navigator.clipboard.writeText(cmd);
    setCopied(true);
    toast.success(t("toasts.copiedSuccess"));
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t("apps.title")}
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {t("apps.subtitle")}
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-4 py-2.5 text-xs font-semibold text-white shadow-xs shadow-indigo-600/30 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>{t("apps.newApp")}</span>
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-3 rounded-2xl bg-rose-500/10 border border-rose-500/20 p-4 text-xs text-rose-700 dark:text-rose-400">
          <AlertCircle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
          <span>{error}</span>
        </div>
      )}

      {/* Apps Grid */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-slate-500">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-500 mb-3" />
          <p className="text-xs font-medium">{t("common.loading")}</p>
        </div>
      ) : apps.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 p-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 mb-3">
            <Layers className="h-6 w-6" />
          </div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{t("apps.noApps")}</h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            {t("apps.noAppsDesc")}
          </p>
          <button
            type="button"
            onClick={openCreateModal}
            className="mt-4 inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{t("apps.newApp")}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {apps.map((a) => (
            <div
              key={a.id}
              className="rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/90 p-5 shadow-xs transition-all hover:border-slate-300 dark:hover:border-slate-700"
            >
              {/* App Topbar */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200/50 dark:border-indigo-800/40">
                    <Layers className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">{a.name}</h3>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                        {a.slug}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400 truncate max-w-xs sm:max-w-md">
                      {a.imageRepo}
                      <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
                        :{a.currentTag || "latest"}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEditModal(a)}
                    title={t("common.edit")}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    aria-label={t("common.edit")}
                  >
                    <Edit2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setAppToDelete(a)}
                    disabled={deletingId === a.id}
                    title={t("common.delete")}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer disabled:opacity-50"
                    aria-label={t("common.delete")}
                  >
                    {deletingId === a.id ? (
                      <Loader2 className="h-4 w-4 animate-spin text-rose-500" />
                    ) : (
                      <Trash2 className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Resource & Config Badges */}
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 p-2.5">
                  <span className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                    <HardDrive className="h-3 w-3" />
                    RAM Limit
                  </span>
                  <span className="mt-1 block font-semibold text-slate-900 dark:text-white">
                    {a.memoryLimitMb} MB
                  </span>
                </div>

                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 p-2.5">
                  <span className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                    <Cpu className="h-3 w-3" />
                    CPU Limit
                  </span>
                  <span className="mt-1 block font-semibold text-slate-900 dark:text-white">
                    {a.cpuLimitCores} Cores
                  </span>
                </div>

                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 p-2.5">
                  <span className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                    <Network className="h-3 w-3" />
                    Ports
                  </span>
                  <span className="mt-1 block font-mono text-[11px] font-semibold text-slate-900 dark:text-white truncate">
                    {a.ports.length > 0 ? a.ports.join(", ") : "Host only"}
                  </span>
                </div>

                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 p-2.5">
                  <span className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                    <Activity className="h-3 w-3" />
                    Healthcheck
                  </span>
                  <span className="mt-1 block font-mono text-[11px] font-semibold text-slate-900 dark:text-white truncate">
                    {a.healthcheckUrl || "None"}
                  </span>
                </div>
              </div>

              {/* Webhook & Actions Footer */}
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                  <Key className="h-3.5 w-3.5 text-amber-500" />
                  <span className="font-mono text-[11px]">/api/webhooks/deploy/{a.slug}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCicdModalApp(a)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 text-xs font-semibold shadow-2xs transition-all cursor-pointer"
                    title={t("apps.viewCicd")}
                  >
                    <Code2 className="h-3.5 w-3.5 text-indigo-500" />
                    <span>{t("apps.viewCicd")}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAppToResetToken(a)}
                    disabled={resettingId === a.id}
                    className="inline-flex items-center gap-1 text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 text-xs font-semibold cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw className={`h-3 w-3 ${resettingId === a.id ? "animate-spin" : ""}`} />
                    <span>{t("apps.regenerateToken")}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenDeployModal(a)}
                    className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/50 dark:border-indigo-800/40 px-2.5 py-1 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-500 text-xs font-semibold transition-all cursor-pointer"
                  >
                    <Rocket className="h-3 w-3" />
                    <span>Deploy</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Add / Edit App */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
          <div className="w-full max-w-xl rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl my-8">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                  <Layers className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {editingApp ? `${t("common.edit")}: ${editingApp.name}` : t("apps.createModalTitle")}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {formError && (
              <div className="mb-4 flex items-center gap-2 rounded-xl bg-rose-500/10 border border-rose-500/20 p-3 text-xs text-rose-700 dark:text-rose-400">
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                    {t("apps.appName")}
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => handleNameChange(e.target.value)}
                    placeholder={t("apps.appNamePlaceholder")}
                    required
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 px-3.5 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-indigo-500 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                    {t("apps.slug")}
                  </label>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    disabled={!!editingApp}
                    placeholder="my-web-service"
                    required
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 px-3.5 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-indigo-500 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 font-mono disabled:opacity-60"
                  />
                </div>
              </div>

              {/* Platform Selector for KeyVault Optimization */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
                  <span>{t("apps.platform")}</span>
                </label>
                <select
                  value={platform}
                  onChange={(e) => handlePlatformChange(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 px-3.5 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 font-medium"
                >
                  <option value="dotnet">{t("apps.platformDotnet")}</option>
                  <option value="nodejs">{t("apps.platformNode")}</option>
                  <option value="python">{t("apps.platformPython")}</option>
                  <option value="go">{t("apps.platformGo")}</option>
                  <option value="java">{t("apps.platformJava")}</option>
                  <option value="custom">{t("apps.platformCustom")}</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                    Docker Image Repository
                  </label>
                  <input
                    type="text"
                    value={imageRepo}
                    onChange={(e) => setImageRepo(e.target.value)}
                    placeholder="ghcr.io/org/project or nginx"
                    required
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 px-3.5 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-indigo-500 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                    {t("apps.activeTag")}
                  </label>
                  <input
                    type="text"
                    value={currentTag}
                    onChange={(e) => setCurrentTag(e.target.value)}
                    placeholder="latest"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 px-3.5 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-indigo-500 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                    {t("apps.ports")} (Host:Container)
                  </label>
                  <input
                    type="text"
                    value={portsInput}
                    onChange={(e) => setPortsInput(e.target.value)}
                    placeholder="8080:80, 8443:443"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 px-3.5 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-indigo-500 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                    Healthcheck URL Path
                  </label>
                  <input
                    type="text"
                    value={healthcheckUrl}
                    onChange={(e) => setHealthcheckUrl(e.target.value)}
                    placeholder="/healthz"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 px-3.5 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-indigo-500 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 font-mono"
                  />
                </div>
              </div>

              {/* Resource Limits (Slider & Number) */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800/60 space-y-4">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  {lang === "vi" ? "Giới Hạn Tài Nguyên (Resource Governance)" : "Resource Limits (Governance)"}
                </span>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-600 dark:text-slate-400">RAM Limit:</span>
                    <span className="font-bold text-indigo-600 dark:text-indigo-400">{memoryLimitMb} MB</span>
                  </div>
                  <input
                    type="range"
                    min="128"
                    max="4096"
                    step="64"
                    value={memoryLimitMb}
                    onChange={(e) => setMemoryLimitMb(Number(e.target.value))}
                    className="w-full accent-indigo-600"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-600 dark:text-slate-400">CPU Limit:</span>
                    <span className="font-bold text-indigo-600 dark:text-indigo-400">{cpuLimitCores} Cores</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="4.0"
                    step="0.1"
                    value={cpuLimitCores}
                    onChange={(e) => setCpuLimitCores(Number(e.target.value))}
                    className="w-full accent-indigo-600"
                  />
                </div>
              </div>

              {/* Environment Variables / KeyVault */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    {t("apps.envVars")}
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setBulkModalOpen(true)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1 rounded-lg shadow-2xs transition-colors cursor-pointer"
                      title={t("apps.bulkImportDesc")}
                    >
                      <FileText className="h-3 w-3 text-indigo-500" />
                      <span>{t("apps.bulkImport")}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleAddEnv}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 cursor-pointer"
                    >
                      <Plus className="h-3 w-3" />
                      <span>{t("apps.addEnvRow")}</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                  {envPairs.map((pair, idx) => {
                    const isSensitive = isSensitiveKey(pair.key);
                    const isRevealed = !!revealedEnv[idx];
                    return (
                      <div key={idx} className="flex items-center gap-2">
                        <input
                          type="text"
                          placeholder="KEY"
                          value={pair.key}
                          onChange={(e) => handleEnvChange(idx, "key", e.target.value)}
                          className="w-1/2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 px-3 py-1.5 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 font-mono"
                        />
                        <div className="relative w-1/2">
                          <input
                            type={isSensitive && !isRevealed ? "password" : "text"}
                            placeholder="VALUE"
                            value={pair.value}
                            onChange={(e) => handleEnvChange(idx, "value", e.target.value)}
                            className={`w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 px-3 py-1.5 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 font-mono ${
                              isSensitive ? "pr-8" : ""
                            }`}
                          />
                          {isSensitive && (
                            <button
                              type="button"
                              onClick={() => toggleRevealEnv(idx)}
                              className="absolute inset-y-0 right-0 flex items-center pr-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                              title={isRevealed ? "Hide secret" : "Show secret"}
                            >
                              {isRevealed ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                            </button>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveEnv(idx)}
                          className="p-1.5 text-slate-400 hover:text-rose-500 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  {t("common.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-4 py-2.5 text-xs font-semibold text-white shadow-xs shadow-indigo-600/30 transition-all disabled:opacity-60 cursor-pointer"
                >
                  {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  <span>{submitting ? t("common.loading") : editingApp ? t("common.save") : t("apps.createSubmit")}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Webhook Token Revealed Modal */}
      {tokenModalApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400">
                  <Key className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Webhook Deploy Token
                  </h3>
                  <StatusBadge status="warning" label={lang === "vi" ? "Chỉ hiển thị 1 lần duy nhất" : "Shown only once"} />
                </div>
              </div>
              <button
                type="button"
                onClick={() => setTokenModalApp(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/50 p-4 border border-slate-200/60 dark:border-slate-800/60 mb-4">
              <span className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                Deploy Token:
              </span>
              <div className="flex items-center justify-between gap-2">
                <code className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 break-all select-all">
                  {tokenModalApp.token}
                </code>
              </div>
            </div>

            <div className="space-y-2 mb-6">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <Code2 className="h-4 w-4 text-indigo-500" />
                  {lang === "vi" ? "Mẫu lệnh cURL kích hoạt từ GitHub Actions / GitLab CI:" : "cURL trigger example for GitHub Actions / GitLab CI:"}
                </span>
                <button
                  type="button"
                  onClick={() => copyWebhookCommand(tokenModalApp.slug, tokenModalApp.token)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? t("common.copied") : "Copy cURL"}</span>
                </button>
              </div>

              <pre className="rounded-2xl bg-slate-950 p-3.5 text-[11px] font-mono text-slate-200 overflow-x-auto leading-relaxed border border-slate-800">
{`curl -X POST "${window.location.origin}/api/webhooks/deploy/${tokenModalApp.slug}" \\
  -H "X-Deploy-Token: ${tokenModalApp.token}" \\
  -H "Content-Type: application/json" \\
  -d '{"versionTag":"v1.0.0"}'`}
              </pre>
            </div>

            <button
              type="button"
              onClick={() => setTokenModalApp(null)}
              className="w-full rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-2.5 text-xs font-semibold hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors cursor-pointer"
            >
              {lang === "vi" ? "Tôi đã lưu Token an toàn, đóng hộp thoại" : "I have saved the token securely, close"}
            </button>
          </div>
        </div>
      )}

      {/* Manual Deploy Modal */}
      {deployModalApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                  <Rocket className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {lang === "vi" ? "Kích Hoạt Deploy Thủ Công" : "Trigger Manual Deploy"}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {deployModalApp.name}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDeployModalApp(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleManualDeploySubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                  Docker Image Repo
                </label>
                <input
                  type="text"
                  value={deployModalApp.imageRepo}
                  disabled
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/80 px-3.5 py-2 text-xs font-mono text-slate-700 dark:text-slate-300 opacity-80"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                  {lang === "vi" ? "Phiên Bản Tag Cần Triển Khai" : "Version Tag to Deploy"}
                </label>
                <input
                  type="text"
                  value={deployTag}
                  onChange={(e) => setDeployTag(e.target.value)}
                  placeholder="v1.0.0 or latest"
                  required
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 px-3.5 py-2 text-sm font-mono text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
                />
                <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                  {lang === "vi" ? (
                    <>Hệ thống sẽ kéo image <code className="font-mono text-indigo-600 dark:text-indigo-400">{deployModalApp.imageRepo}:{deployTag || "latest"}</code> và kiểm tra ổn định 15 giây.</>
                  ) : (
                    <>Pulls <code className="font-mono text-indigo-600 dark:text-indigo-400">{deployModalApp.imageRepo}:{deployTag || "latest"}</code> and runs a 15-second stability healthcheck gate.</>
                  )}
                </p>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setDeployModalApp(null)}
                  disabled={deploying}
                  className="rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  {t("common.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={deploying}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-4 py-2.5 text-xs font-semibold text-white shadow-xs shadow-indigo-600/30 transition-all disabled:opacity-60 cursor-pointer"
                >
                  {deploying && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  <span>{deploying ? t("common.loading") : (lang === "vi" ? "Kích Hoạt Safe Release" : "Start Safe Release")}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Bulk Import .env / JSON Modal */}
      {bulkModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 dark:bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-indigo-500" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {t("apps.bulkImportModalTitle")}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setBulkModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              {t("apps.bulkImportDesc")}
            </p>
            <textarea
              rows={8}
              value={bulkText}
              onChange={(e) => setBulkText(e.target.value)}
              placeholder={t("apps.bulkImportPlaceholder")}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-3 font-mono text-xs text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-hidden"
            />
            <div className="mt-4 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setBulkModalOpen(false)}
                className="px-4 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"
              >
                {t("common.cancel")}
              </button>
              <button
                type="button"
                onClick={() => handleBulkImport(bulkText)}
                className="px-4 py-2 text-xs font-medium rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs"
              >
                {t("apps.bulkImportApply")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CI/CD Template Modal */}
      {cicdModalApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 dark:bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl flex flex-col max-h-[85vh]">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Code2 className="h-5 w-5 text-indigo-500" />
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {t("apps.cicdModalTitle")}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    App: <span className="font-semibold text-slate-800 dark:text-slate-200">{cicdModalApp.name}</span> ({cicdModalApp.slug})
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCicdModalApp(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Tab switch */}
            <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2 mb-3">
              <button
                type="button"
                onClick={() => setCicdTab("github")}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                  cicdTab === "github"
                    ? "bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                GitHub Actions (.github/workflows/deploy.yml)
              </button>
              <button
                type="button"
                onClick={() => setCicdTab("gitlab")}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                  cicdTab === "gitlab"
                    ? "bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                GitLab CI (.gitlab-ci.yml)
              </button>
            </div>

            {/* YAML Code Display */}
            {(() => {
              const origin = window.location.origin;
              const webhookUrl = `${origin}/api/webhooks/deploy/${cicdModalApp.slug}`;
              const githubYaml = `name: Build & Safe Deploy
on:
  push:
    branches: [ "main" ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Build and Push Docker Image
        run: |
          docker build -t ${cicdModalApp.imageRepo}:\${{ github.sha }} -t ${cicdModalApp.imageRepo}:latest .
          # docker push ${cicdModalApp.imageRepo}:\${{ github.sha }}

      - name: Trigger OpsControl Safe Rolling Release
        run: |
          curl -f -X POST "${webhookUrl}" \\
            -H "X-Deploy-Token: \${{ secrets.OPSCONTROL_TOKEN }}" \\
            -H "Content-Type: application/json" \\
            -d '{"versionTag": "'\${{ github.sha }}'", "gitCommit": "'\${{ github.sha }}'"}'`;

              const gitlabYaml = `stages:
  - build
  - deploy

build_and_deploy:
  stage: deploy
  script:
    - docker build -t ${cicdModalApp.imageRepo}:$CI_COMMIT_SHORT_SHA .
    # - docker push ${cicdModalApp.imageRepo}:$CI_COMMIT_SHORT_SHA
    - |
      curl -f -X POST "${webhookUrl}" \\
        -H "X-Deploy-Token: $OPSCONTROL_TOKEN" \\
        -H "Content-Type: application/json" \\
        -d '{"versionTag": "'$CI_COMMIT_SHORT_SHA'", "gitCommit": "'$CI_COMMIT_SHA'"}'
  only:
    - main`;

              const activeYaml = cicdTab === "github" ? githubYaml : gitlabYaml;

              return (
                <div className="flex-1 flex flex-col min-h-0">
                  <div className="flex-1 overflow-y-auto rounded-xl bg-slate-950 p-4 font-mono text-xs text-slate-200 border border-slate-800">
                    <pre className="whitespace-pre-wrap">{activeYaml}</pre>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500">
                      {lang === "vi" ? (
                        <>* Nhớ thêm secret <code className="font-mono text-indigo-500">OPSCONTROL_TOKEN</code> vào Repository Settings.</>
                      ) : (
                        <>* Remember to add secret <code className="font-mono text-indigo-500">OPSCONTROL_TOKEN</code> in Repository Settings.</>
                      )}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(activeYaml);
                        setCopiedYaml(true);
                        toast.success(t("toasts.copiedSuccess"));
                        setTimeout(() => setCopiedYaml(false), 2000);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs cursor-pointer"
                    >
                      {copiedYaml ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      <span>{copiedYaml ? t("common.copied") : t("apps.copyYaml")}</span>
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* Confirm Delete App Modal */}
      <ConfirmModal
        isOpen={appToDelete !== null}
        title={t("apps.deleteConfirmTitle")}
        description={t("apps.deleteConfirmDesc", { name: appToDelete?.name || "" })}
        confirmText={t("common.delete")}
        cancelText={t("common.cancel")}
        variant="danger"
        isLoading={deletingId !== null}
        onConfirm={confirmDeleteApp}
        onCancel={() => setAppToDelete(null)}
      />

      {/* Confirm Reset Webhook Token Modal */}
      <ConfirmModal
        isOpen={appToResetToken !== null}
        title={t("apps.regenTokenConfirmTitle")}
        description={t("apps.regenTokenConfirmDesc", { slug: appToResetToken?.slug || "" })}
        confirmText={t("common.confirm")}
        cancelText={t("common.cancel")}
        variant="warning"
        isLoading={resettingId !== null}
        onConfirm={confirmResetToken}
        onCancel={() => setAppToResetToken(null)}
      />
    </div>
  );
}
