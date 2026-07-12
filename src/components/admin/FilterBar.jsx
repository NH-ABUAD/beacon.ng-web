const filters = ["All", "Pending", "Verified", "Rejected", "Flagged"];

export default function FilterBar({ activeFilter, onFilterChange, searchValue, onSearchChange }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6">
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => onFilterChange(f)}
            className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
              activeFilter === f
                ? "bg-blue-900 text-white border-blue-900"
                : "bg-white text-gray-400 border-gray-200 hover:text-gray-600"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <input
        type="text"
        value={searchValue}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search by locations or ID"
        className="flex-1 min-w-0 px-4 py-2 rounded-lg border border-gray-200 text-sm text-gray-600 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-900/20 sm:ml-auto sm:max-w-xs"
      />
    </div>
  );
}