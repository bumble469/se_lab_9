
import { avgMarks } from "../utils";

function Leaderboard({ students }) {
  const top = [...students].sort((a, b) => avgMarks(b) - avgMarks(a)).slice(0, 5);

  return (
    <section className="leaderboard">
      <h2>Top Performers</h2>

      <div className="table-wrap">
        <table className="student-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>ID</th>
              <th>Name</th>
              <th>Class</th>
              <th>Avg Marks</th>
            </tr>
          </thead>

          <tbody>
            {top.map((s, index) => (
              <tr key={s.id}>
                <td>{index + 1}</td>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.class}</td>
                <td>{avgMarks(s).toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>

        {top.length === 0 && <p className="hint">No students found</p>}
      </div>
    </section>
  );
}

export default Leaderboard;
