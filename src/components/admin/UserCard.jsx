import UserStatusBadge from "./UserStatusBadge";
import UserActions from "./UserActions";

export default function UserCard({ user, onToggle, disabled, isLoading }) {
  const { name, role, reportsSubmitted, joined, status } = user;

  return (
    <div className="border border-gray-100 rounded-xl p-4 mb-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-semibold text-gray-900">{name}</span>
        <UserStatusBadge status={status} />
      </div>

      <p className="text-sm text-gray-500 mb-3">{role}</p>

      <div className="grid grid-cols-2 gap-y-2 text-xs text-gray-500 mb-3">
        <div>
          <span className="block text-gray-400">Reports submitted</span>
          <span className="text-gray-600">{reportsSubmitted}</span>
        </div>
        <div>
          <span className="block text-gray-400">Joined</span>
          <span className="text-gray-600">{joined}</span>
        </div>
      </div>

      <UserActions status={status} onToggle={onToggle} disabled={disabled} isLoading={isLoading} />
    </div>
  );
}