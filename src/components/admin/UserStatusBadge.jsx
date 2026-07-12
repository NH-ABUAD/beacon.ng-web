export default function UserStatusBadge({ status }) {
  const styles =
    status === "Active"
      ? "bg-green-100 text-green-700"
      : "bg-red-100 text-red-500";

  return (
    <span className={`px-3 py-1 rounded-md text-xs font-semibold ${styles}`}>
      {status}
    </span>
  );
}