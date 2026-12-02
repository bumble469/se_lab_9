
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

function BarChartCard({ data, title = "Average Marks by Subject" }) {
  const chartHeight = Math.max(260, data.length * 42);

  return (
    <div className="chart-card">
      <h3>{title}</h3>

      {data.length === 0 ? (
        <p className="hint">No chart data available</p>
      ) : (
        <div className="chart-scroll">
          <div style={{ width: "100%", height: chartHeight }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                layout="vertical"
                margin={{ top: 5, right: 25, left: 10, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis
                  type="number"
                  domain={[0, 100]}
                />

                <YAxis
                  type="category"
                  dataKey="name"
                  width={110}
                  interval={0}
                  tick={{ fontSize: 12 }}
                />

                <Tooltip
                  formatter={(value) => [`${value}%`, "Average Marks"]}
                />

                <Bar
                  dataKey="value"
                  fill="#2e7d32"
                  radius={[0, 5, 5, 0]}
                  barSize={22}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}

export default BarChartCard;
