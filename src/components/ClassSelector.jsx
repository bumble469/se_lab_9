function ClassSelector({ classes, selected, onChange }) {
  return (
    <div className="class-selector">
      <label>Class</label>
      <div className="field-with-clear">
        <select value={selected} onChange={(e) => onChange(e.target.value)}>
          <option value="">All Classes</option>
          {classes.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        {selected && (
          <button
            type="button"
            className="clear-btn"
            aria-label="Clear class filter"
            title="Clear"
            onClick={() => onChange("")}
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
}

export default ClassSelector;
