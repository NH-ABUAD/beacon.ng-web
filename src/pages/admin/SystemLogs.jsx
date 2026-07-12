import LogEntry from "../../components/admin/LogEntry";
import PageHeader from "../../components/admin/PageHeader";

const logs = [
  {
    time: "10:30",
    message: "Ada N. verified report RQ-2990 (Theft - Wuse Abuja)",
    color: "green",
  },
  { time: "10:00", message: "System auto-flagged RQ-2287", color: "yellow" },
  {
    time: "09:44",
    message: "SOS-118 escalated to Garki police API endpoint",
    color: "blue",
  },
  {
    time: "09:27",
    message: "Ada N.rejected report RQ-2990 (Double submission)",
    color: "green",
  },
  {
    time: "09:22",
    message: "Nightly analytics job completed — 1,284 total reports indexed",
    color: "blue",
  },
  {
    time: "09:19",
    message: "User #4471 suspended after 3 rejected reports in 24h",
    color: "red",
  },
  {
    time: "09:11",
    message: "Admin session started — Ada N. (IP 197.210.x.x)",
    color: "green",
  },
];

export default function SystemLogs() {
  return (
    <div className="flex-1 bg-gray-50 p-4 sm:p-6 lg:p-8 min-w-0 min-h-screen">
      <PageHeader
        title="System Logs"
        subtitle="Audit trail of admin actions and system events"
      />

      <div className="bg-white rounded-xl border border-gray-100 px-4 sm:px-6">
        {logs.map((log, i) => (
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
