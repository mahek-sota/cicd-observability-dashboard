import type { Alert } from "../types";
import { StatusBadge } from "./StatusBadge";
import { formatRelative } from "../lib/format";

interface Props {
  alert: Alert;
}

export function AlertItem({ alert }: Props) {
  return (
    <div className={`alert-item alert-${alert.severity} ${alert.status === "resolved" ? "alert-resolved" : ""}`}>
      <div className="alert-bar" />
      <div className="alert-body">
        <div className="alert-head">
          <h4>{alert.title}</h4>
          <div className="alert-badges">
            <StatusBadge status={alert.severity} />
            <StatusBadge status={alert.status} />
          </div>
        </div>
        <p className="alert-desc">{alert.description}</p>
        <div className="alert-meta">
          <code>{alert.source}</code>
          <span>·</span>
          <span>fired {formatRelative(alert.firedAt)}</span>
          {alert.resolvedAt && (
            <>
              <span>·</span>
              <span>resolved {formatRelative(alert.resolvedAt)}</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
