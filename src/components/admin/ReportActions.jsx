export default function ReportActions({ status, onVerify, onReject, onFlag, onView }) {
  if (status === "Pending") {
    return (
      <div className="flex items-center gap-2">
        <button onClick={onVerify} className="px-4 py-1.5 rounded-md bg-green-100 text-green-700 text-sm font-medium hover:bg-green-200 transition-colors">
          Verify
        </button>
        <button onClick={onReject} className="px-4 py-1.5 rounded-md bg-gray-100 text-gray-600 text-sm font-medium hover:bg-gray-200 transition-colors">
          Reject
        </button>
        <button onClick={onFlag} className="px-4 py-1.5 rounded-md bg-red-600 text-white text-sm font-medium hover:bg-red-700 transition-colors">
          Flag
        </button>
        <button onClick={onView} className="px-4 py-1.5 rounded-md bg-gray-100 text-gray-600 text-sm font-medium hover:bg-gray-200 transition-colors">
          View
        </button>
      </div>
    );
  }

  if (status === "Flagged" || status === "Under Investigation") {
    return (
      <div className="flex items-center gap-2">
        <button onClick={onVerify} className="px-4 py-1.5 rounded-md bg-green-100 text-green-700 text-sm font-medium hover:bg-green-200 transition-colors">
          Verify
        </button>
        <button onClick={onReject} className="px-4 py-1.5 rounded-md bg-gray-100 text-gray-600 text-sm font-medium hover:bg-gray-200 transition-colors">
          Reject
        </button>
        <button onClick={onView} className="px-4 py-1.5 rounded-md bg-gray-100 text-gray-600 text-sm font-medium hover:bg-gray-200 transition-colors">
          View
        </button>
      </div>
    );
  }

  // Verified or Rejected
  return (
    <button onClick={onView} className="px-4 py-1.5 rounded-md bg-gray-100 text-gray-600 text-sm font-medium hover:bg-gray-200 transition-colors">
      View
    </button>
  );
}