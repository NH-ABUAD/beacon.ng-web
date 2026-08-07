import { useState } from "react";
import LogEntry from "../../components/admin/LogEntry";
import LogEntrySkeleton from "../../components/admin/LogEntrySkeleton";
import ErrorState from "../../components/admin/ErrorState";
import PageHeader from "../../components/admin/PageHeader";
import { useSystemLogs } from "../../hooks/useSystemLogs";
import { deriveLogColor } from "../../utils/logColor";
import { formatLogTime } from "../../utils/formatTime";

const FILTERS = ["All", "Report Actions", "Login Sessions"];

export default function SystemLogs() {
  const { data: rawLogs, isLoading, isError, refetch } = useSystemLogs();
  const [activeFilter, setActiveFilter] = useState("All");

  const logs = (rawLogs || []).map((log) => ({
    time: formatLogTime(log.created_at),
    message: log.action,
    color: deriveLogColor(log.action),
    isReportAction: log.target_report_id !== null,
  }));

  const filteredLogs = logs.filter((log) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Report Actions") return log.isReportAction;
    if (activeFilter === "Login Sessions") return !log.isReportAction;
    return true;
  });

  return (
    <div className="flex-1 bg-gray-50 p-4 sm:p-6 lg:p-8 min-w-0 min-h-screen">
      <PageHeader
        title="System Logs"
        subtitle="Audit trail of admin actions and system events"
      />

      <div className="flex gap-2 mb-4">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeFilter === f
                ? "bg-blue-900 text-white"
                : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-100 px-4 sm:px-6">
        {isError && (
          <ErrorState message="Couldn't load logs." onRetry={refetch} />
        )}

        {isLoading && !isError &&
          Array.from({ length: 6 }).map((_, i) => <LogEntrySkeleton key={i} />)
        }

        {!isLoading && !isError && filteredLogs.length === 0 && (
          <p className="text-gray-400 text-sm py-8 text-center">
            No log entries match this filter.
          </p>
        )}

        {!isLoading && !isError && filteredLogs.map((log, i) => (
          <LogEntry
            key={i}
            time={log.time}
            message={log.message}
            color={log.color}
          />
        ))}
      </div>
    </div>
  );
}