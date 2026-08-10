export default function UserActions({ status, onToggle, disabled, isLoading }) {
  const label = status === "Active" ? "Suspend" : "Active";
  const isDisabled = disabled || isLoading;

  return (
    <button
      onClick={onToggle}
      disabled={isDisabled}
      title={disabled ? "You cannot suspend your own account" : undefined}
      className="px-4 py-1.5 rounded-md bg-gray-100 text-gray-700 text-sm font-medium hover:bg-gray-200 transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-gray-100"
    >
      {isLoading ? "Updating..." : label}
    </button>
  );
}