import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

const STATUS_COLORS = { Active: "#2e7d32", Inactive: "#c62828" };
const FALLBACK = "#1565c0";

function StatusPieCard({ data, title = "Student Status Distribution" }) {
  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="chart-card">
      <h3>{title}</h3>

      {data.length === 0 ? (
        <p className="hint">No chart data available</p>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={55}
              outerRadius={90}
              paddingAngle={3}
              label={({ name, value }) => `${name}: ${value}`}
            >
              {data.map((d) => (
                <Cell key={d.name} fill={STATUS_COLORS[d.name] || FALLBACK} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value, name) => [
                `${value} (${Math.round((value / total) * 100)}%)`,
                name,
              ]}
            />
            <Legend verticalAlign="bottom" />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default StatusPieCard;
