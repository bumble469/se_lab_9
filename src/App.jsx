import { useState, useEffect } from "react";
import Header from "./components/Header";
import ClassSelector from "./components/ClassSelector";
import StudentPicker from "./components/StudentPicker";
import Tabs from "./components/Tabs";
import SummaryCard from "./components/SummaryCard";
import SearchFilterBar from "./components/SearchFilterBar";
import StudentTable from "./components/StudentTable";
import StudentDetails from "./components/StudentDetails";
import Leaderboard from "./components/Leaderboard";
import BarChartCard from "./components/charts/BarChartCard";
import StatusPieCard from "./components/charts/StatusPieCard";
import ScatterChartCard from "./components/charts/ScatterChartCard";
import { avgMarks, isAtRisk, studentLabel } from "./utils";
import { icons } from "./icons";
import "./App.css";

const tabList = [
  { key: "analytics", label: "Analytics" },
  { key: "list", label: "Student List" },
];

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [classFilter, setClassFilter] = useState("");
  const [tab, setTab] = useState("analytics");
  const [studentQuery, setStudentQuery] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sortKey, setSortKey] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    fetch("/students.json")
      .then((res) => res.json())
      .then((data) => {
        setStudents(data);
        setLoading(false);
      });
  }, []);

  const classes = [...new Set(students.map((s) => s.class))];
  const statuses = [...new Set(students.map((s) => s.status))];
  const subjects = students.length ? Object.keys(students[0].marks) : [];

  const classStudents = classFilter
    ? students.filter((s) => s.class === classFilter)
    : students;

  const total = classStudents.length;
  const avgAttendance = total
    ? (classStudents.reduce((sum, s) => sum + s.attendance, 0) / total).toFixed(1)
    : 0;
  const avgOverall = total
    ? (classStudents.reduce((sum, s) => sum + avgMarks(s), 0) / total).toFixed(1)
    : 0;
  const atRiskCount = classStudents.filter(isAtRisk).length;

  const barData = subjects.map((sub) => ({
    name: sub,
    value: total
      ? Math.round(classStudents.reduce((sum, s) => sum + s.marks[sub], 0) / total)
      : 0,
  }));

  const statusData = statuses.map((st) => ({
      name: st,
      value: classStudents.filter((s) => s.status === st).length,
    }))
    .filter((d) => d.value > 0);

  const scatterData = classStudents.map((s) => ({
    id: s.id,
    name: s.name,
    attendance: s.attendance,
    marks: Math.round(avgMarks(s)),
    risk: isAtRisk(s),
  }));

  const q = search.toLowerCase();
  const getValue = (s) => {
    if (sortKey === "avgMarks") return avgMarks(s);
    if (sortKey === "assignments") return s.assignments.completed / s.assignments.total;
    return s[sortKey];
  };
  const visibleStudents = classStudents
    .filter((s) => s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q))
    .filter((s) => !statusFilter || s.status === statusFilter)
    .sort((a, b) => {
      const x = getValue(a);
      const y = getValue(b);
      const result = typeof x === "string" ? x.localeCompare(y) : x - y;
      return sortOrder === "asc" ? result : -result;
    });

  const handleSort = (key) => {
    if (key === sortKey) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
  };

  const handleClassChange = (c) => {
    setClassFilter(c);
    setStudentQuery("");
    setSelectedStudent(null);
    setSearch("");
    setStatusFilter("");
  };

  const handleStudentQuery = (value) => {
    setStudentQuery(value);
    const match = classStudents.find((s) => studentLabel(s) === value);
    setSelectedStudent(match || null);
  };

  const handleRowSelect = (s) => {
    setClassFilter(s.class);
    setStudentQuery(studentLabel(s));
    setSelectedStudent(s);
  };

  if (loading) return <p className="muted">Loading...</p>;

  return (
    <div className="app">
      <Header />
      <main className="container">
        <div className="filter-row">
          <ClassSelector
            classes={classes}
            selected={classFilter}
            onChange={handleClassChange}
          />

          {classFilter && (
            <StudentPicker
              students={classStudents}
              value={studentQuery}
              onChange={handleStudentQuery}
            />
          )}
        </div>

        {selectedStudent ? (
          <StudentDetails student={selectedStudent} peers={classStudents} />
        ) : (
          <>
            <Tabs tabs={tabList} active={tab} onChange={setTab} />

            {tab === "analytics" && (
              <>
                <h2>{classFilter ? `${classFilter} Analytics` : "Overall Analytics"}</h2>

                <section className="cards-grid">
                  <SummaryCard title="Total Students" value={total} iconSrc={icons.students} />
                  <SummaryCard title="Avg Attendance" value={`${avgAttendance}%`} iconSrc={icons.attendance} />
                  <SummaryCard title="Avg Marks" value={`${avgOverall}%`} iconSrc={icons.marks} />
                  <SummaryCard title="At-Risk Students" value={atRiskCount} iconSrc={icons.risk} variant="danger" />
                </section>

                <section className="charts-grid">
                  <BarChartCard data={barData} />
                  <StatusPieCard data={statusData} />
                </section>

                <section className="charts-grid">
                  <ScatterChartCard data={scatterData} />
                </section>

                <Leaderboard students={classStudents} />
              </>
            )}

            {tab === "list" && (
              <section className="records">
                <SearchFilterBar
                  search={search}
                  onSearch={setSearch}
                  statusFilter={statusFilter}
                  onStatusChange={setStatusFilter}
                  statuses={statuses}
                />
                <StudentTable
                  students={visibleStudents}
                  onSelect={handleRowSelect}
                  onSort={handleSort}
                  sortKey={sortKey}
                  sortOrder={sortOrder}
                />
              </section>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
