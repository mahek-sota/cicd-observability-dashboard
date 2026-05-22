interface Props {
  label: string;
  value: string | number;
  hint?: string;
  tone?: "default" | "success" | "warning" | "critical";
  trend?: string;
}

export function KpiCard({ label, value, hint, tone = "default", trend }: Props) {
  return (
    <div className={`kpi-card kpi-${tone}`}>
      <div className="kpi-label">{label}</div>
      <div className="kpi-value">{value}</div>
      <div className="kpi-footer">
        {hint && <span className="kpi-hint">{hint}</span>}
        {trend && <span className="kpi-trend">{trend}</span>}
      </div>
    </div>
  );
}
