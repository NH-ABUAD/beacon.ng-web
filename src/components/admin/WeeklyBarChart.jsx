export default function WeeklyBarChart({ data }) {
  const max = Math.max(...data.map((d) => d.value));

  return (
    <div className="flex items-end justify-between gap-3 h-48 mt-4">
      {data.map(({ day, value }) => (
        <div key={day} className="flex flex-col items-center flex-1 h-full justify-end">
          <span className="text-xs text-gray-500 mb-1">{value}</span>
          <div
            className="w-full bg-red-600 rounded-t-sm"
            style={{ height: `${(value / max) * 100}%` }}
          />
          <span className="text-xs text-gray-400 mt-2">{day}</span>
        </div>
      ))}
    </div>
  );
}