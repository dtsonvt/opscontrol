// Thin typed wrapper around the Go API. Cookies carry the session.

export type User = { id: number; username: string; role: "admin" | "viewer"; createdAt: string };

export type SystemSnapshot = {
  hostname: string;
  os: string;
  arch: string;
  cpuCores: number;
  cpuPercent: number;
  load1: number;
  load5: number;
  load15: number;
  memTotal: number;
  memUsed: number;
  diskPath: string;
  diskTotal: number;
  diskUsed: number;
  uptimeSec: number;
  collectedAt: string;
  supported: boolean;
};

export type MetricRange = "1h" | "6h" | "24h" | "3d";

export type MetricPoint = {
  ts: number;
  cpuPercent: number;
  memPercent: number;
  diskPercent: number;
  load1: number;
  memUsedMb: number;
  diskUsedMb: number;
  containersRunning: number;
};

export type MetricsHistory = {
  range: MetricRange;
  bucketSeconds: number;
  retentionHours: number;
  sampleIntervalSec: number;
  points: MetricPoint[];
};

export type DockerStatus = {
  reachable: boolean;
  error?: string;
  version?: { Version: string; ApiVersion: string; Os: string; Arch: string; KernelVersion: string };
  info?: {
    Containers: number;
    ContainersRunning: number;
    ContainersStopped: number;
    Images: number;
    OperatingSystem: string;
    Swarm: { LocalNodeState: string; ControlAvailable: boolean; Nodes: number };
  };
};

export type Registry = {
  id: number;
  name: string;
  host: string;
  username: string;
  createdAt: string;
};

export type CreateRegistryInput = {
  name: string;
  host: string;
  username: string;
  token: string;
};

export type App = {
  id: number;
  name: string;
  slug: string;
  imageRepo: string;
  currentTag: string;
  ports: string[];
  env: Record<string, string>;
  healthcheckUrl: string;
  memoryLimitMb: number;
  cpuLimitCores: number;
  createdAt: string;
  updatedAt: string;
};

export type CreateAppInput = {
  name: string;
  slug?: string;
  imageRepo: string;
  currentTag?: string;
  ports?: string[];
  env?: Record<string, string>;
  healthcheckUrl?: string;
  memoryLimitMb?: number;
  cpuLimitCores?: number;
};

export type CreateAppResponse = {
  app: App;
  webhookToken: string;
};

export type Release = {
  id: number;
  appId: number;
  versionTag: string;
  imageDigest: string;
  gitCommit: string;
  triggeredBy: "webhook" | "manual" | "rollback";
  status: "pending" | "deploying" | "healthy" | "failed" | "rolled_back";
  logs: string;
  startedAt: string;
  finishedAt?: string;
};

export type ReleaseWithApp = Release & {
  appName: string;
  appSlug: string;
};

export type GovernorStatus = {
  lastPruneTime?: string;
  lastPruneBytes: number;
  autoPruneActive: boolean;
  diskUsagePercent: number;
  isDiskWarning: boolean;
  isDiskCritical: boolean;
};

export type PruneResult = {
  imagesDeleted: number;
  containersDeleted: number;
  spaceReclaimed: number;
};

export type UpdateStatus = {
  enabled: boolean;
  currentVersion: string;
};

export type TriggerUpdateResult = {
  status: string;
  message?: string;
};

export type AuditEntry = {
  id: number;
  userId?: number;
  username: string;
  action: string;
  detail: string;
  ip: string;
  createdAt: string;
};

export type ContainerSummary = {
  Id: string;
  Names: string[];
  Image: string;
  State: string;
  Status: string;
  Created: number;
};

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout

  try {
    const res = await fetch(path, {
      method,
      credentials: "same-origin",
      signal: controller.signal,
      headers: body !== undefined ? { "Content-Type": "application/json" } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    clearTimeout(timeoutId);
    if (res.status === 204) return undefined as T;
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new ApiError(res.status, data.error ?? res.statusText);
    return data as T;
  } catch (err) {
    clearTimeout(timeoutId);
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new Error("Request timed out - Please check the service", {
        cause: err,
      });
    }
    throw err;
  }
}

export const api = {
  setupStatus: () => request<{ needsSetup: boolean }>("GET", "/api/setup/status"),
  setup: (username: string, password: string, setupToken: string) =>
    request<User>("POST", "/api/setup", { username, password, setupToken }),
  login: (username: string, password: string) => request<User>("POST", "/api/auth/login", { username, password }),
  logout: () => request<void>("POST", "/api/auth/logout"),
  me: () => request<User>("GET", "/api/auth/me"),
  system: () => request<SystemSnapshot>("GET", "/api/system"),
  systemHistory: (range: MetricRange) =>
    request<MetricsHistory>("GET", `/api/system/history?range=${encodeURIComponent(range)}`),
  docker: () => request<DockerStatus>("GET", "/api/docker"),

  // Registries (Phase 2)
  registries: {
    list: () => request<Registry[]>("GET", "/api/registries"),
    create: (input: CreateRegistryInput) => request<Registry>("POST", "/api/registries", input),
    delete: (id: number) => request<void>("DELETE", `/api/registries/${id}`),
  },

  // Apps (Phase 2)
  apps: {
    list: () => request<App[]>("GET", "/api/apps"),
    get: (id: number) => request<App>("GET", `/api/apps/${id}`),
    create: (input: CreateAppInput) => request<CreateAppResponse>("POST", "/api/apps", input),
    update: (id: number, input: Partial<CreateAppInput>) => request<App>("PUT", `/api/apps/${id}`, input),
    delete: (id: number) => request<void>("DELETE", `/api/apps/${id}`),
    resetToken: (id: number) => request<{ webhookToken: string }>("POST", `/api/apps/${id}/reset-token`),
    releases: (id: number) => request<Release[]>("GET", `/api/apps/${id}/releases`),
    deploy: (id: number, input?: { versionTag?: string }) =>
      request<{ status: string; app: string; versionTag: string }>("POST", `/api/apps/${id}/deploy`, input),
    rollback: (id: number, releaseId: number) =>
      request<{ status: string; app: string; targetReleaseId: number }>(
        "POST",
        `/api/apps/${id}/rollback/${releaseId}`,
      ),
    containers: (id: number) => request<ContainerSummary[]>("GET", `/api/apps/${id}/containers`),
  },

  // Releases (Phase 3)
  releases: {
    list: () => request<ReleaseWithApp[]>("GET", "/api/releases"),
    get: (id: number) => request<Release>("GET", `/api/releases/${id}`),
  },

  // Resource Governance & Maintenance (Phase 4)
  governor: {
    status: () => request<GovernorStatus>("GET", "/api/governor/status"),
    prune: () => request<PruneResult>("POST", "/api/governor/prune"),
  },
  update: {
    status: () => request<UpdateStatus>("GET", "/api/system/update/status"),
    trigger: () => request<TriggerUpdateResult>("POST", "/api/system/update"),
  },
  audit: {
    list: () => request<AuditEntry[]>("GET", "/api/audit-logs"),
  },
  containers: {
    restart: (id: string) => request<{ status: string; containerId: string }>("POST", `/api/containers/${id}/restart`),
  },
};
