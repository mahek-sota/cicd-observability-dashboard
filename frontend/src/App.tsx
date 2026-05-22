import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/TopBar";
import { Overview } from "./pages/Overview";
import { Pipelines } from "./pages/Pipelines";
import { Containers } from "./pages/Containers";
import { Alerts } from "./pages/Alerts";
import { usePolling } from "./hooks/usePolling";
import { api } from "./api/client";
import type { AlertSummary } from "./types";
import "./App.css";

export type ViewKey = "overview" | "pipelines" | "containers" | "alerts";

const TITLES: Record<ViewKey, { title: string; subtitle: string }> = {
  overview: {
    title: "Overview",
    subtitle: "Real-time pipeline health, container metrics, and alerts.",
  },
  pipelines: {
    title: "Pipelines",
    subtitle: "GitHub Actions runs and stage-by-stage status across services.",
  },
  containers: {
    title: "Containers",
    subtitle: "Docker workloads scraped via cAdvisor + Spring Boot Actuator.",
  },
  alerts: {
    title: "Alerts",
    subtitle: "Firing and resolved alerts from Prometheus rule files.",
  },
};

function App() {
  const [view, setView] = useState<ViewKey>("overview");
  const alertSummary = usePolling<AlertSummary>(() => api.alertSummary() as Promise<AlertSummary>, 5000);
  const heading = TITLES[view];

  return (
    <div className="app-shell">
      <Sidebar
        current={view}
        onSelect={setView}
        firingCount={alertSummary.data?.total ?? 0}
      />
      <main className="main">
        <TopBar title={heading.title} subtitle={heading.subtitle} />
        {view === "overview" && <Overview />}
        {view === "pipelines" && <Pipelines />}
        {view === "containers" && <Containers />}
        {view === "alerts" && <Alerts />}
      </main>
    </div>
  );
}

export default App;
