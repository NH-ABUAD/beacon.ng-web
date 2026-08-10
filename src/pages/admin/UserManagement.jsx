import UserTableRow from "../../components/admin/UserTableRow";
import UserCard from "../../components/admin/UserCard";
import UserRowSkeleton from "../../components/admin/UserRowSkeleton";
import Skeleton from "../../components/admin/Skeleton";
import ErrorState from "../../components/admin/ErrorState";
import PageHeader from "../../components/admin/PageHeader";
import { useUsers, useSuspendUser } from "../../hooks/useUsers";
import { formatJoinedDate } from "../../utils/formatTime";
import { useAuth } from "../../auth/AuthContext";

export default function UserManagement() {
  const { data: rawUsers, isLoading, isError, refetch } = useUsers();
  const suspendMutation = useSuspendUser();
  const { user: currentUser } = useAuth();

  const users = (rawUsers || []).map((u) => ({
    id: u.id,
    name: u.first_name || u.email,
    role: u.role,
    reportsSubmitted: u.report_count,
    joined: formatJoinedDate(u.date_joined),
    status: u.is_suspended ? "Suspended" : "Active",
    isSelf: u.id === currentUser?.id,
  }));

  const handleToggle = (userId, currentStatus) => {
    const action = currentStatus === "Active" ? "suspend" : "reactivate";

    if (
      action === "suspend" &&
      !window.confirm("Suspend this user? They'll lose access immediately.")
    ) {
      return;
    }

    suspendMutation.mutate({ userId, action });
  };

  return (
    <div className="flex-1 bg-gray-50 p-4 sm:p-6 lg:p-8 min-w-0 min-h-screen">
      <PageHeader
        title="User Management"
        subtitle="Reporters and admin accounts"
      />
      <div className="bg-white rounded-xl border border-gray-100 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Active Users</h2>

        {isError && (
          <ErrorState message="Couldn't load users." onRetry={refetch} />
        )}

        {isLoading && !isError && (
          <>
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
                {Array.from({ length: 5 }).map((_, i) => (
                  <UserRowSkeleton key={i} />
                ))}
              </tbody>
            </table>

            <div className="lg:hidden">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="border border-gray-100 rounded-xl p-4 mb-3"
                >
                  <div className="flex items-center justify-between mb-3">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-6 w-16 rounded-md" />
                  </div>
                  <Skeleton className="h-4 w-20 mb-3" />
                  <Skeleton className="h-8 w-20" />
                </div>
              ))}
            </div>
          </>
        )}

        {!isLoading && !isError && (
          <>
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
                {users.map((user) => (
                  <UserTableRow
                    key={user.id}
                    user={user}
                    onToggle={
                      user.isSelf
                        ? undefined
                        : () => handleToggle(user.id, user.status)
                    }
                    disabled={user.isSelf}
                    isLoading={
                      suspendMutation.isPending &&
                      suspendMutation.variables?.userId === user.id
                    }
                  />
                ))}
              </tbody>
            </table>

            <div className="lg:hidden">
              {users.map((user) => (
                <UserCard
                  key={user.id}
                  user={user}
                  onToggle={
                    user.isSelf
                      ? undefined
                      : () => handleToggle(user.id, user.status)
                  }
                  disabled={user.isSelf}
                  isLoading={
                    suspendMutation.isPending &&
                    suspendMutation.variables?.userId === user.id
                  }
                />
              ))}
            </div>

            {users.length === 0 && (
              <p className="text-center text-gray-400 text-sm py-8">
                No users found.
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
