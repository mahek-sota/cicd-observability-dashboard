const BASE = import.meta.env.VITE_API_URL ?? "http://localhost:8080";

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) throw new Error(`API error ${res.status}: ${path}`);
  return res.json() as Promise<T>;
}

export const api = {
  pipelines: () => get("/api/pipelines"),
  pipelineSummary: () => get("/api/pipelines/summary"),
  containers: () => get("/api/containers"),
  containerSummary: () => get("/api/containers/summary"),
  alerts: () => get("/api/alerts"),
  alertSummary: () => get("/api/alerts/summary"),
  metricsHistory: () => get("/api/metrics/history"),
  metricsCurrent: () => get("/api/metrics/current"),
};
