import { usePolling } from "../hooks/usePolling";
import { api } from "../api/client";
import type {
  AlertSummary,
  ContainerSummary,
  MetricPoint,
  PipelineSummary,
  Pipeline,
  Alert,
} from "../types";
import { KpiCard } from "../components/KpiCard";
import { MetricsChart } from "../components/MetricsChart";
import { PipelineRow } from "../components/PipelineRow";
import { AlertItem } from "../components/AlertItem";

export function Overview() {
  const pipelineSummary = usePolling<PipelineSummary>(() => api.pipelineSummary() as Promise<PipelineSummary>, 5000);
  const containerSummary = usePolling<ContainerSummary>(() => api.containerSummary() as Promise<ContainerSummary>, 5000);
  const alertSummary = usePolling<AlertSummary>(() => api.alertSummary() as Promise<AlertSummary>, 5000);
  const history = usePolling<MetricPoint[]>(() => api.metricsHistory() as Promise<MetricPoint[]>, 10000);
  const pipelines = usePolling<Pipeline[]>(() => api.pipelines() as Promise<Pipeline[]>, 7000);
  const alerts = usePolling<Alert[]>(() => api.alerts() as Promise<Alert[]>, 7000);

  const recentPipelines = (pipelines.data ?? []).slice(0, 4);
  const firingAlerts = (alerts.data ?? []).filter((a) => a.status === "firing").slice(0, 3);

  return (
    <div className="page">
      <div className="kpi-grid">
        <KpiCard
          label="Pipelines running"
          value={pipelineSummary.data?.running ?? "—"}
          hint={`${pipelineSummary.data?.total ?? 0} tracked`}
          tone="default"
        />
        <KpiCard
          label="Success rate (24h)"
          value={pipelineSummary.data ? `${pipelineSummary.data.successRate}%` : "—"}
          hint={`${pipelineSummary.data?.failed ?? 0} failed`}
          tone={
            pipelineSummary.data && pipelineSummary.data.successRate < 80
              ? "warning"
              : "success"
          }
        />
        <KpiCard
          label="Containers healthy"
          value={
            containerSummary.data
              ? `${containerSummary.data.running - containerSummary.data.unhealthy}/${containerSummary.data.total}`
              : "—"
          }
          hint={`${containerSummary.data?.unhealthy ?? 0} unhealthy`}
          tone={
            containerSummary.data && containerSummary.data.unhealthy > 0 ? "warning" : "success"
          }
        />
        <KpiCard
          label="Alerts firing"
          value={alertSummary.data?.total ?? "—"}
          hint={`${alertSummary.data?.critical ?? 0} critical · ${alertSummary.data?.warning ?? 0} warning`}
          tone={
            alertSummary.data && alertSummary.data.critical > 0
              ? "critical"
              : alertSummary.data && alertSummary.data.warning > 0
              ? "warning"
              : "success"
          }
        />
      </div>

      <MetricsChart data={history.data ?? []} />

      <div className="split-grid">
        <section className="panel">
          <div className="panel-header">
            <h3>Recent Pipelines</h3>
            <span className="panel-sub">last builds across tracked repos</span>
          </div>
          <div className="panel-body">
            {recentPipelines.length === 0 && <div className="empty">Loading pipelines…</div>}
            {recentPipelines.map((p) => (
              <PipelineRow key={p.id} pipeline={p} />
            ))}
          </div>
        </section>

        <section className="panel">
          <div className="panel-header">
            <h3>Active Alerts</h3>
            <span className="panel-sub">routed from Prometheus Alertmanager</span>
          </div>
          <div className="panel-body">
            {firingAlerts.length === 0 && <div className="empty">No firing alerts. Quiet skies.</div>}
            {firingAlerts.map((a) => (
              <AlertItem key={a.id} alert={a} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
