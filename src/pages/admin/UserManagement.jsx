import { useState } from "react";
import UserTableRow from "../../components/admin/UserTableRow";
import UserCard from "../../components/admin/UserCard";
import PageHeader from "../../components/admin/PageHeader";

const initialUsers = [
  {
    name: "Ada N.",
    role: "Super Admin",
    reportsSubmitted: 0,
    joined: "Jan 2025",
    status: "Active",
  },
  {
    name: "Chidi O.",
    role: "Reporter",
    reportsSubmitted: 10,
    joined: "Mar 2025",
    status: "Active",
  },
  {
    name: "Ben J.",
    role: "Reporter",
    reportsSubmitted: 12,
    joined: "Jan 2025",
    status: "Active",
  },
  {
    name: "Chidi O.",
    role: "Reporter",
    reportsSubmitted: 10,
    joined: "Mar 2025",
    status: "Suspended",
  },
  {
    name: "Ben J.",
    role: "Reporter",
    reportsSubmitted: 12,
    joined: "Jan 2025",
    status: "Active",
  },
  {
    name: "Chidi O.",
    role: "Reporter",
    reportsSubmitted: 10,
    joined: "Mar 2025",
    status: "Suspended",
  },
  {
    name: "Ben J.",
    role: "Reporter",
    reportsSubmitted: 12,
    joined: "Jan 2025",
    status: "Active",
  },
  {
    name: "Chidi O.",
    role: "Reporter",
    reportsSubmitted: 10,
    joined: "Mar 2025",
    status: "Suspended",
  },
];

export default function UserManagement() {
  const [users, setUsers] = useState(initialUsers);

  const toggleStatus = (index) => {
    setUsers((prev) =>
      prev.map((u, i) =>
        i === index
          ? { ...u, status: u.status === "Active" ? "Suspended" : "Active" }
          : u,
      ),
    );
  };

  return (
    <div className="flex-1 bg-gray-50 p-4 sm:p-6 lg:p-8 min-w-0 min-h-screen">
      <PageHeader
        title="User Management"
        subtitle="Reporters and admin accounts"
      />

      <div className="bg-white rounded-xl border border-gray-100 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Active Users</h2>

        {/* Desktop/tablet table */}
        <table className="w-full hidden lg:table">
          <thead>
            <tr className="text-left text-xs font-semibold text-gray-400 uppercase border-b border-gray-100">
              <th className="pb-3 pr-4">Name</th>
              <th className="pb-3 pr-4">Role</th>
              <th className="pb-3 pr-4">Reports Submitted</th>
              <th className="pb-3 pr-4">Joined</th>
              <th className="pb-3 pr-4">Status</th>
              <th className="pb-3"></th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, i) => (
              <UserTableRow
                key={i}
                user={user}
                onToggle={() => toggleStatus(i)}
              />
            ))}
          </tbody>
        </table>

        {/* Mobile/tablet cards */}
        <div className="lg:hidden">
          {users.map((user, i) => (
            <UserCard key={i} user={user} onToggle={() => toggleStatus(i)} />
          ))}
        </div>
      </div>
    </div>
  );
}
