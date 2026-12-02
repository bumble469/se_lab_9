import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  Cell,
  XAxis,
  YAxis,
  ZAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
} from "recharts";

function ScatterTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  const p = payload[0].payload;
  return (
    <div className="chart-tooltip">
      <strong>{p.name}</strong>
      <div>{p.id}</div>
      <div>Attendance: {p.attendance}%</div>
      <div>Avg Marks: {p.marks}%</div>
    </div>
  );
}

function ScatterChartCard({ data, title = "Attendance vs Avg Marks" }) {
  return (
    <div className="chart-card">
      <h3>{title}</h3>

      {data.length === 0 ? (
        <p className="hint">No chart data available</p>
      ) : (
        <>
          <ResponsiveContainer width="100%" height={340}>
            <ScatterChart margin={{ top: 10, right: 25, bottom: 25, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                type="number"
                dataKey="attendance"
                name="Attendance"
                unit="%"
                domain={[40, 100]}
                label={{ value: "Attendance %", position: "insideBottom", offset: -12 }}
              />
              <YAxis
                type="number"
                dataKey="marks"
                name="Avg Marks"
                unit="%"
                domain={[0, 100]}
                label={{ value: "Avg Marks %", angle: -90, position: "insideLeft" }}
              />
              <ZAxis range={[80, 80]} />
              <Tooltip content={<ScatterTooltip />} cursor={{ strokeDasharray: "3 3" }} />
              <ReferenceLine x={75} stroke="#c62828" strokeDasharray="4 4" />
              <ReferenceLine y={40} stroke="#c62828" strokeDasharray="4 4" />
              <Scatter data={data}>
                {data.map((d) => (
                  <Cell key={d.id} fill={d.risk ? "#c62828" : "#2e7d32"} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
          <p className="chart-note">
            Each dot is a student. Red = at risk (attendance below 75% or avg marks below 40%).
          </p>
        </>
      )}
    </div>
  );
}

export default ScatterChartCard;
