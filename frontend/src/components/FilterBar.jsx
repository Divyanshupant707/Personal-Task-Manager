const FILTERS = ['all', 'active', 'completed'];

export default function FilterBar({ filter, onFilterChange, search, onSearchChange }) {
  return (
    <div className="filter-bar">
      <div className="filter-bar__buttons">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'filter-btn--active' : ''}`}
            onClick={() => onFilterChange(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>
      <input
        type="search"
        className="filter-bar__search"
        placeholder="Search by title…"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search tasks by title"
      />
    </div>
  );
}
