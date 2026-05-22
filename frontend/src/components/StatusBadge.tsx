interface Props {
  status: string;
}

const TONE: Record<string, string> = {
  success: "success",
  running: "info",
  failed: "critical",
  cancelled: "muted",
  pending: "muted",
  skipped: "muted",
  healthy: "success",
  unhealthy: "critical",
  starting: "info",
  stopped: "muted",
  exited: "muted",
  restarting: "warning",
  firing: "critical",
  resolved: "success",
  critical: "critical",
  warning: "warning",
  info: "info",
};

export function StatusBadge({ status }: Props) {
  const tone = TONE[status] ?? "muted";
  return <span className={`status-badge status-${tone}`}>{status}</span>;
}
