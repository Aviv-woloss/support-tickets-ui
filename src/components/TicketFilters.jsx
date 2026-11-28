// Filter bar for status and title search
export default function TicketFilters({ status, onStatusChange, search, onSearchChange }) {
  return (
    <div className="card filters">
      <div className="field">
        <label>Status</label>
        <select value={status} onChange={(e) => onStatusChange(e.target.value)}>
          <option value="">All</option>
          <option value="Open">Open</option>
          <option value="InProgress">In Progress</option>
          <option value="Closed">Closed</option>
        </select>
      </div>

      <div className="field grow">
        <label>Search</label>
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
    </div>
  );
}