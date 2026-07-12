export default function DashboardReportCard({ id, type, location, onVerify, onReject }) {
  return (
    <div className="border border-gray-100 rounded-xl p-4 mb-3 last:mb-0">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-semibold text-gray-900">{id}</span>
      </div>

      <p className="text-sm text-gray-700 mb-1">{type}</p>
      <p className="text-xs text-gray-400 mb-3">{location}</p>

      <div className="flex items-center gap-2">
        <button
          onClick={onVerify}
          className="px-4 py-1.5 rounded-md bg-green-100 text-green-700 text-sm font-medium hover:bg-green-200 transition-colors"
        >
          Verify
        </button>
        <button
          onClick={onReject}
          className="px-4 py-1.5 rounded-md bg-gray-100 text-gray-600 text-sm font-medium hover:bg-gray-200 transition-colors"
        >
          Reject
        </button>
      </div>
    </div>
  );
}