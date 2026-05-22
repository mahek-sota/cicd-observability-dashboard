import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { MetricPoint } from "../types";
import { formatTimestamp } from "../lib/format";

interface Props {
  data: MetricPoint[];
}

export function MetricsChart({ data }: Props) {
  const formatted = data.map((p) => ({ ...p, label: formatTimestamp(p.timestamp) }));

  return (
    <div className="chart-card">
      <div className="chart-header">
        <h3>Cluster Resource Usage</h3>
        <span className="chart-sub">last 30 minutes · scraped every 10s</span>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={formatted} margin={{ top: 10, right: 24, left: -8, bottom: 0 }}>
          <defs>
            <linearGradient id="cpuFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#58a6ff" stopOpacity={0.55} />
              <stop offset="100%" stopColor="#58a6ff" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="memFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3fb950" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#3fb950" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="netFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d29922" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#d29922" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#21262d" />
          <XAxis dataKey="label" stroke="#7d8590" tick={{ fontSize: 11 }} />
          <YAxis stroke="#7d8590" tick={{ fontSize: 11 }} domain={[0, 100]} />
          <Tooltip
            contentStyle={{
              background: "#161b22",
              border: "1px solid #30363d",
              borderRadius: 6,
              fontSize: 12,
            }}
          />
          <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
          <Area
            type="monotone"
            dataKey="cpu"
            stroke="#58a6ff"
            strokeWidth={2}
            fill="url(#cpuFill)"
            name="CPU %"
          />
          <Area
            type="monotone"
            dataKey="memory"
            stroke="#3fb950"
            strokeWidth={2}
            fill="url(#memFill)"
            name="Memory %"
          />
          <Area
            type="monotone"
            dataKey="network"
            stroke="#d29922"
            strokeWidth={2}
            fill="url(#netFill)"
            name="Network MB/s"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
