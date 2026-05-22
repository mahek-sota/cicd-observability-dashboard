import { useState } from "react";
import { usePolling } from "../hooks/usePolling";
import { api } from "../api/client";
import type { Alert, AlertSummary } from "../types";
import { AlertItem } from "../components/AlertItem";
import { KpiCard } from "../components/KpiCard";

type AlertFilter = "all" | "firing" | "resolved";

export function Alerts() {
  const [filter, setFilter] = useState<AlertFilter>("firing");
  const alerts = usePolling<Alert[]>(() => api.alerts() as Promise<Alert[]>, 5000);
  const summary = usePolling<AlertSummary>(() => api.alertSummary() as Promise<AlertSummary>, 5000);

  const list = (alerts.data ?? []).filter((a) => filter === "all" || a.status === filter);

  return (
    <div className="page">
      <div className="kpi-grid">
        <KpiCard
          label="Firing"
          value={summary.data?.total ?? "—"}
          tone={summary.data && summary.data.total > 0 ? "warning" : "success"}
        />
        <KpiCard label="Critical" value={summary.data?.critical ?? "—"} tone="critical" />
        <KpiCard label="Warning" value={summary.data?.warning ?? "—"} tone="warning" />
        <KpiCard label="Info" value={summary.data?.info ?? "—"} />
      </div>

      <section className="panel">
        <div className="panel-header">
          <h3>Alert History</h3>
          <div className="filter-row">
            {(["firing", "resolved", "all"] as AlertFilter[]).map((f) => (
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
          {list.length === 0 && <div className="empty">No alerts in this view.</div>}
          {list.map((a) => (
            <AlertItem key={a.id} alert={a} />
          ))}
        </div>
      </section>
    </div>
  );
}
