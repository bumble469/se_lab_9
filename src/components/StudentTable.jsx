import { avgMarks, isAtRisk } from "../utils";

function StudentTable({ students, onSelect, onSort, sortKey, sortOrder }) {
  const arrow = (key) => (sortKey === key ? (sortOrder === "asc" ? " ▲" : " ▼") : "");

  return (
    <div className="table-wrap">
      <table className="student-table">
        <thead>
          <tr>
            <th onClick={() => onSort("id")}>ID{arrow("id")}</th>
            <th onClick={() => onSort("name")}>Name{arrow("name")}</th>
            <th onClick={() => onSort("class")}>Class{arrow("class")}</th>
            <th onClick={() => onSort("attendance")}>Attendance{arrow("attendance")}</th>
            <th onClick={() => onSort("avgMarks")}>Avg Marks{arrow("avgMarks")}</th>
            <th onClick={() => onSort("assignments")}>Assignments{arrow("assignments")}</th>
            <th onClick={() => onSort("status")}>Status{arrow("status")}</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr
              key={s.id}
              className={isAtRisk(s) ? "at-risk-row" : ""}
              onClick={() => onSelect(s)}
            >
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.class}</td>
              <td>{s.attendance}%</td>
              <td>{avgMarks(s).toFixed(1)}</td>
              <td>{s.assignments.completed}/{s.assignments.total}</td>
              <td>{s.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {students.length === 0 && <p className="hint">No students found</p>}
    </div>
  );
}

export default StudentTable;