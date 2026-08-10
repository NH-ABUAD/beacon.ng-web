import UserStatusBadge from "./UserStatusBadge";
import UserActions from "./UserActions";

export default function UserTableRow({ user, onToggle, disabled, isLoading }) {
  const { name, role, reportsSubmitted, joined, status } = user;

  return (
    <tr className="border-b border-gray-50 last:border-0">
      <td className="py-4 pr-4 text-sm font-medium text-gray-900 whitespace-nowrap">{name}</td>
      <td className="py-4 pr-4 text-sm text-gray-600 whitespace-nowrap">{role}</td>
      <td className="py-4 pr-4 text-sm text-gray-600 whitespace-nowrap">{reportsSubmitted}</td>
      <td className="py-4 pr-4 text-sm text-gray-600 whitespace-nowrap">{joined}</td>
      <td className="py-4 pr-4"><UserStatusBadge status={status} /></td>
      <td className="py-4">
        <UserActions status={status} onToggle={onToggle} disabled={disabled} isLoading={isLoading} />
      </td>
    </tr>
  );
}