import { studentLabel } from "../utils";

function StudentPicker({ students, value, onChange }) {
  return (
    <div className="student-picker">
      <label>Student</label>
      <div className="field-with-clear">
        <input
          type="text"
          list="student-options"
          placeholder="Type ID or name and pick a student..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        {value && (
          <button
            type="button"
            className="clear-btn"
            aria-label="Clear student"
            title="Clear"
            onClick={() => onChange("")}
          >
            ×
          </button>
        )}
      </div>
      <datalist id="student-options">
        {students.map((s) => (
          <option key={s.id} value={studentLabel(s)} />
        ))}
      </datalist>
    </div>
  );
}

export default StudentPicker;
