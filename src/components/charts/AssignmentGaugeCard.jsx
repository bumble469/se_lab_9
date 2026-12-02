import { ResponsiveContainer, RadialBarChart, RadialBar, PolarAngleAxis } from "recharts";

function AssignmentGaugeCard({ completed, total, title = "Assignment Completion" }) {
  const pct = total ? Math.round((completed / total) * 100) : 0;
  const color = pct >= 75 ? "#2e7d32" : pct >= 50 ? "#f9a825" : "#c62828";

  return (
    <div className="chart-card">
      <h3>{title}</h3>

      <div className="gauge-wrap">
        <ResponsiveContainer width="100%" height={260}>
          <RadialBarChart
            data={[{ name: "Completed", value: pct, fill: color }]}
            innerRadius="70%"
            outerRadius="100%"
            startAngle={90}
            endAngle={-270}
          >
            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
            <RadialBar dataKey="value" background cornerRadius={12} />
          </RadialBarChart>
        </ResponsiveContainer>

        <div className="gauge-center">
          <strong>{pct}%</strong>
          <span>{completed} of {total} completed</span>
        </div>
      </div>

      <p className="chart-note">{total - completed} pending</p>
    </div>
  );
}

export default AssignmentGaugeCard;
