export interface PipelineStage {
  name: string;
  status: "success" | "failed" | "running" | "pending" | "skipped" | "cancelled";
  durationSeconds: number;
}

export interface Pipeline {
  id: string;
  name: string;
  repo: string;
  branch: string;
  status: "running" | "success" | "failed" | "cancelled";
  triggeredBy: string;
  triggeredAt: string;
  durationSeconds: number;
  commitHash: string;
  commitMessage: string;
  stages: PipelineStage[];
}

export interface PipelineSummary {
  running: number;
  success: number;
  failed: number;
  total: number;
  successRate: number;
}

export interface Container {
  id: string;
  name: string;
  image: string;
  status: "running" | "stopped" | "restarting" | "exited";
  health: "healthy" | "unhealthy" | "starting";
  cpuPercent: number;
  memoryUsageMb: number;
  memoryLimitMb: number;
  uptimeSeconds: number;
  restartCount: number;
  environment: "production" | "staging" | "dev";
}

export interface ContainerSummary {
  total: number;
  running: number;
  stopped: number;
  unhealthy: number;
  avgCpu: number;
}

export interface Alert {
  id: string;
  title: string;
  description: string;
  severity: "critical" | "warning" | "info";
  status: "firing" | "resolved";
  source: string;
  firedAt: string;
  resolvedAt: string | null;
}

export interface AlertSummary {
  total: number;
  critical: number;
  warning: number;
  info: number;
}

export interface MetricPoint {
  timestamp: number;
  cpu: number;
  memory: number;
  network: number;
  activePipelines: number;
}
