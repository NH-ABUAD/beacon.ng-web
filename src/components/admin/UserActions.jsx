export default function UserActions({ status, onToggle }) {
  const label = status === "Active" ? "Suspend" : "Active";

  return (
    <button
      onClick={onToggle}
      className="px-4 py-1.5 rounded-md bg-gray-100 text-gray-700 text-sm font-medium hover:bg-gray-200 transition-colors"
    >
      {label}
    </button>
  );
}