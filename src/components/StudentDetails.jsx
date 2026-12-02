import SummaryCard from "./SummaryCard";
import BarChartCard from "./charts/BarChartCard";
import AssignmentGaugeCard from "./charts/AssignmentGaugeCard";
import LineChartCard from "./charts/LineChartCard";
import { avgMarks, isAtRisk } from "../utils";
import { icons } from "../icons";

const studentLines = [
  { key: "student", label: "Student", color: "#2e7d32" },
  { key: "classAvg", label: "Class Average", color: "#1565c0" },
];

function StudentDetails({ student, peers }) {
  const subjects = Object.keys(student.marks);
  const { completed, total } = student.assignments;
  const atRisk = isAtRisk(student);

  const barData = subjects.map((sub) => ({ name: sub, value: student.marks[sub] }));

  const lineData = subjects.map((sub) => ({
    name: sub,
    student: student.marks[sub],
    classAvg: Math.round(peers.reduce((sum, s) => sum + s.marks[sub], 0) / peers.length),
  }));

  return (
    <section className="student-details">
      <h2>{student.name}</h2>
      <p className="muted">{student.id} • {student.class}</p>

      {atRisk && (
        <div className="risk-banner">
          ⚠️ At risk:
          {student.attendance < 75 && " attendance below 75%."}
          {avgMarks(student) < 40 && " average marks below 40%."}
        </div>
      )}

      <section className="cards-grid">
        <SummaryCard title="Attendance" value={`${student.attendance}%`} iconSrc={icons.attendance} />
        <SummaryCard title="Avg Marks" value={`${avgMarks(student).toFixed(1)}%`} iconSrc={icons.marks} />
        <SummaryCard title="Assignments" value={`${completed}/${total}`} iconSrc={icons.assignments} />
        <SummaryCard
          title="Status"
          value={atRisk ? "At Risk" : "On Track"}
          icon={atRisk ? "⚠️" : "✅"}
          variant={atRisk ? "danger" : ""}
        />
      </section>

      <section className="charts-grid">
        <BarChartCard data={barData} title="Subject-wise Marks" />
        <AssignmentGaugeCard completed={completed} total={total} />
      </section>

      <section className="charts-grid">
        <LineChartCard data={lineData} lines={studentLines} title="Student vs Class Average" />
      </section>
    </section>
  );
}

export default StudentDetails;