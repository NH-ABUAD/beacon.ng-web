const styles = {
  Low: "bg-green-100 text-green-700",
  Medium: "bg-yellow-100 text-yellow-700",
  High: "bg-red-100 text-red-600",
  Critical: "bg-red-200 text-red-900",
};

export default function RiskBadge({ level }) {
  return (
    <span className={`px-3 py-1 rounded-md text-xs font-semibold ${styles[level] || "bg-gray-100 text-gray-600"}`}>
      {level}
    </span>
  );
}