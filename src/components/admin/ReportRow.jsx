export default function ReportRow({ id, type, location, onVerify, onReject }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
      <div className="flex items-center gap-8 flex-1">
        <span className="text-sm font-medium text-gray-900 w-20">{id}</span>
        <span className="text-sm text-gray-600 w-40">{type}</span>
        <span className="text-sm text-gray-600">{location}</span>
      </div>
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