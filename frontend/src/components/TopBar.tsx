interface Props {
  title: string;
  subtitle: string;
  liveDot?: boolean;
}

export function TopBar({ title, subtitle, liveDot = true }: Props) {
  return (
    <header className="topbar">
      <div>
        <h1 className="topbar-title">{title}</h1>
        <p className="topbar-subtitle">{subtitle}</p>
      </div>
      <div className="topbar-right">
        {liveDot && (
          <div className="live-indicator">
            <span className="live-dot" />
            <span>Live</span>
          </div>
        )}
        <a className="external-link" href="http://localhost:3000" target="_blank" rel="noreferrer">
          Open Grafana ↗
        </a>
        <a className="external-link" href="http://localhost:9090" target="_blank" rel="noreferrer">
          Prometheus ↗
        </a>
      </div>
    </header>
  );
}
