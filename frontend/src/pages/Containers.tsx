import { useState } from "react";
import { usePolling } from "../hooks/usePolling";
import { api } from "../api/client";
import type { Container, ContainerSummary } from "../types";
import { ContainerCard } from "../components/ContainerCard";
import { KpiCard } from "../components/KpiCard";

type EnvFilter = "all" | "production" | "staging";

export function Containers() {
  const [env, setEnv] = useState<EnvFilter>("all");
  const containers = usePolling<Container[]>(() => api.containers() as Promise<Container[]>, 4000);
  const summary = usePolling<ContainerSummary>(() => api.containerSummary() as Promise<ContainerSummary>, 5000);

  const list = (containers.data ?? []).filter((c) => env === "all" || c.environment === env);

  return (
    <div className="page">
      <div className="kpi-grid">
        <KpiCard label="Total" value={summary.data?.total ?? "—"} />
        <KpiCard label="Running" value={summary.data?.running ?? "—"} tone="success" />
        <KpiCard
          label="Unhealthy"
          value={summary.data?.unhealthy ?? "—"}
          tone={summary.data && summary.data.unhealthy > 0 ? "critical" : "default"}
        />
        <KpiCard label="Avg CPU" value={summary.data ? `${summary.data.avgCpu}%` : "—"} />
      </div>

      <section className="panel">
        <div className="panel-header">
          <h3>Containers</h3>
          <div className="filter-row">
            {(["all", "production", "staging"] as EnvFilter[]).map((f) => (
              <button
                key={f}
                className={`filter-chip ${env === f ? "active" : ""}`}
                onClick={() => setEnv(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="container-grid">
          {list.length === 0 && <div className="empty">No containers in this environment.</div>}
          {list.map((c) => (
            <ContainerCard key={c.id} container={c} />
          ))}
        </div>
      </section>
    </div>
  );
}
