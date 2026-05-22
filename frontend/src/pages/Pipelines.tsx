import { useState } from "react";
import { usePolling } from "../hooks/usePolling";
import { api } from "../api/client";
import type { Pipeline, PipelineSummary } from "../types";
import { PipelineRow } from "../components/PipelineRow";
import { KpiCard } from "../components/KpiCard";

type Filter = "all" | "running" | "success" | "failed";

export function Pipelines() {
  const [filter, setFilter] = useState<Filter>("all");
  const pipelines = usePolling<Pipeline[]>(() => api.pipelines() as Promise<Pipeline[]>, 5000);
  const summary = usePolling<PipelineSummary>(() => api.pipelineSummary() as Promise<PipelineSummary>, 5000);

  const list = (pipelines.data ?? []).filter((p) => filter === "all" || p.status === filter);

  return (
    <div className="page">
      <div className="kpi-grid">
        <KpiCard label="Total tracked" value={summary.data?.total ?? "—"} />
        <KpiCard label="Running" value={summary.data?.running ?? "—"} tone="default" />
        <KpiCard label="Success" value={summary.data?.success ?? "—"} tone="success" />
        <KpiCard label="Failed" value={summary.data?.failed ?? "—"} tone="critical" />
      </div>

      <section className="panel">
        <div className="panel-header">
          <h3>Pipelines</h3>
          <div className="filter-row">
            {(["all", "running", "success", "failed"] as Filter[]).map((f) => (
              <button
                key={f}
                className={`filter-chip ${filter === f ? "active" : ""}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="panel-body">
          {list.length === 0 && <div className="empty">No pipelines match this filter.</div>}
          {list.map((p) => (
            <PipelineRow key={p.id} pipeline={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
