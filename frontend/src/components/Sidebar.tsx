import type { ViewKey } from "../App";

interface NavItem {
  key: ViewKey;
  label: string;
  icon: string;
}

const NAV: NavItem[] = [
  { key: "overview", label: "Overview", icon: "▦" },
  { key: "pipelines", label: "Pipelines", icon: "⌥" },
  { key: "containers", label: "Containers", icon: "▤" },
  { key: "alerts", label: "Alerts", icon: "!" },
];

interface Props {
  current: ViewKey;
  onSelect: (key: ViewKey) => void;
  firingCount: number;
}

export function Sidebar({ current, onSelect, firingCount }: Props) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">CI</div>
        <div>
          <div className="brand-title">Observability</div>
          <div className="brand-subtitle">v1.0.0</div>
        </div>
      </div>

      <nav className="nav">
        {NAV.map((item) => (
          <button
            key={item.key}
            className={`nav-item ${current === item.key ? "active" : ""}`}
            onClick={() => onSelect(item.key)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
            {item.key === "alerts" && firingCount > 0 && (
              <span className="badge badge-critical">{firingCount}</span>
            )}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="footer-row">
          <span className="dot dot-success" />
          <span>Prometheus connected</span>
        </div>
        <div className="footer-row">
          <span className="dot dot-success" />
          <span>Grafana connected</span>
        </div>
      </div>
    </aside>
  );
}
