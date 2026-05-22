import type { Container } from "../types";
import { StatusBadge } from "./StatusBadge";
import { formatDuration } from "../lib/format";

interface Props {
  container: Container;
}

export function ContainerCard({ container }: Props) {
  const memPercent = container.memoryLimitMb
    ? Math.min(100, (container.memoryUsageMb / container.memoryLimitMb) * 100)
    : 0;
  const cpuPct = Math.min(100, container.cpuPercent);

  const memTone = memPercent > 85 ? "critical" : memPercent > 70 ? "warning" : "ok";
  const cpuTone = cpuPct > 85 ? "critical" : cpuPct > 70 ? "warning" : "ok";

  return (
    <div className="container-card">
      <div className="container-card-head">
        <div>
          <div className="container-name">{container.name}</div>
          <code className="container-image">{container.image}</code>
        </div>
        <div className="container-badges">
          <StatusBadge status={container.status} />
          <StatusBadge status={container.health} />
        </div>
      </div>

      <div className="container-meters">
        <div className="meter">
          <div className="meter-head">
            <span>CPU</span>
            <span>{cpuPct.toFixed(1)}%</span>
          </div>
          <div className="meter-bar">
            <div className={`meter-fill meter-${cpuTone}`} style={{ width: `${cpuPct}%` }} />
          </div>
        </div>
        <div className="meter">
          <div className="meter-head">
            <span>Memory</span>
            <span>
              {container.memoryUsageMb.toFixed(0)}MB / {container.memoryLimitMb}MB
            </span>
          </div>
          <div className="meter-bar">
            <div className={`meter-fill meter-${memTone}`} style={{ width: `${memPercent}%` }} />
          </div>
        </div>
      </div>

      <div className="container-footer">
        <span className={`env-tag env-${container.environment}`}>{container.environment}</span>
        <span>uptime {formatDuration(container.uptimeSeconds)}</span>
        <span>{container.restartCount} restarts</span>
      </div>
    </div>
  );
}
