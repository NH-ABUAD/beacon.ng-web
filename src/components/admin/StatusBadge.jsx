const styles = {
  Pending: "bg-amber-100 text-amber-700",
  Verified: "bg-green-100 text-green-700",
  Rejected: "bg-gray-200 text-gray-600",
  Flagged: "bg-rose-100 text-rose-700",
};

export default function StatusBadge({ status }) {
  return (
    <span className={`px-3 py-1 rounded-md text-xs font-semibold mr-2 ${styles[status] || "bg-gray-100 text-gray-600"}`}>
      {status}
    </span>
  );
}