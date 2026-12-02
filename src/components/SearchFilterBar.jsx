function SearchFilterBar({ search, onSearch, statusFilter, onStatusChange, statuses }) {
  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="Search by name or ID..."
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />

      <div className="field-with-clear">
        <select value={statusFilter} onChange={(e) => onStatusChange(e.target.value)}>
          <option value="">All Status</option>
          {statuses.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        {statusFilter && (
          <button
            type="button"
            className="clear-btn"
            aria-label="Clear status filter"
            title="Clear"
            onClick={() => onStatusChange("")}
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
}

export default SearchFilterBar;