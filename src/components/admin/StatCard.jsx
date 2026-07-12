export default function StatCard({ label, value, note, noteColor = "text-gray-500" }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5 flex-1">
      <p className="text-sm text-gray-500 mb-3">{label}</p>
      <p className="text-3xl font-bold text-gray-900 mb-2">{value}</p>
      <p className={`text-xs font-medium ${noteColor}`}>{note}</p>
    </div>
  );
}