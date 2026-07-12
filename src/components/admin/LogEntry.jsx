const dotColors = {
  green: "bg-green-500",
  yellow: "bg-yellow-400",
  blue: "bg-sky-500",
  red: "bg-red-500",
};

export default function LogEntry({ time, message, color }) {
  return (
    <div className="flex items-start sm:items-center gap-3 sm:gap-4 py-4 border-b border-gray-50 last:border-0">
      <span className="text-sm text-gray-500 w-12 shrink-0">{time}</span>
      <span className={`w-2.5 h-2.5 rounded-full shrink-0 mt-1.5 sm:mt-0 ${dotColors[color]}`} />
      <span className="text-sm text-gray-800">{message}</span>
    </div>
  );
}