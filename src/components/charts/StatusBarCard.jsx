import {
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  LabelList,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const STATUS_COLORS = { Active: "#2e7d32", Inactive: "#c62828" };
const FALLBACK = "#1565c0";

function StatusBarCard({ data, title = "Student Status Distribution" }) {
  return (
    <div className="chart-card">
      <h3>{title}</h3>

      {data.length === 0 ? (
        <p className="hint">No chart data available</p>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data} margin={{ top: 20, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip formatter={(value) => [value, "Students"]} />
            <Bar dataKey="value" barSize={60} radius={[5, 5, 0, 0]}>
              {data.map((d) => (
                <Cell key={d.name} fill={STATUS_COLORS[d.name] || FALLBACK} />
              ))}
              <LabelList dataKey="value" position="top" />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default StatusBarCard;
