export default function ReportActions({
  status,
  onVerify,
  onReject,
  onFlag,
  onView,
  isVerifying,
  isRejecting,
  isFlagging,
}) {
  const anyLoading = isVerifying || isRejecting || isFlagging;

  if (status === "Pending") {
    return (
      <div className="flex items-center gap-2">
        <button
          onClick={onVerify}
          disabled={anyLoading}
          className="px-4 py-1.5 rounded-md bg-green-100 text-green-700 text-sm font-medium hover:bg-green-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isVerifying ? "Verifying..." : "Verify"}
        </button>
        <button
          onClick={onReject}
          disabled={anyLoading}
          className="px-4 py-1.5 rounded-md bg-gray-100 text-gray-600 text-sm font-medium hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isRejecting ? "Rejecting..." : "Reject"}
        </button>
        <button
          onClick={onFlag}
          disabled={anyLoading}
          className="px-4 py-1.5 rounded-md bg-red-600 text-white text-sm font-medium hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isFlagging ? "Flagging..." : "Flag"}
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
        <button
          onClick={onVerify}
          disabled={anyLoading}
          className="px-4 py-1.5 rounded-md bg-green-100 text-green-700 text-sm font-medium hover:bg-green-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isVerifying ? "Verifying..." : "Verify"}
        </button>
        <button
          onClick={onReject}
          disabled={anyLoading}
          className="px-4 py-1.5 rounded-md bg-gray-100 text-gray-600 text-sm font-medium hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isRejecting ? "Rejecting..." : "Reject"}
        </button>
        <button onClick={onView} className="px-4 py-1.5 rounded-md bg-gray-100 text-gray-600 text-sm font-medium hover:bg-gray-200 transition-colors">
          View
        </button>
      </div>
    );
  }

  return (
    <button onClick={onView} className="px-4 py-1.5 rounded-md bg-gray-100 text-gray-600 text-sm font-medium hover:bg-gray-200 transition-colors">
      View
    </button>
  );
}