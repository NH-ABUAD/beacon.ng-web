import RiskBadge from "./RiskBadge";
import StatusBadge from "./StatusBadge";
import ReportActions from "./ReportActions";

export default function ReportCard({ report }) {
  const { id, type, risk, location, reporter, time, status } = report;

  return (
    <div className="border border-gray-100 rounded-xl p-4 mb-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-semibold text-gray-900">{id}</span>
        <StatusBadge status={status} />
      </div>

      <p className="text-sm text-gray-700 mb-3">{type}</p>

      <div className="grid grid-cols-2 gap-y-2 text-xs text-gray-500 mb-3">
        <div>
          <span className="block text-gray-400">Risk</span>
          <RiskBadge level={risk} />
        </div>
        <div>
          <span className="block text-gray-400">Location</span>
          <span className="text-gray-600">{location}</span>
        </div>
        <div>
          <span className="block text-gray-400">Reporter</span>
          <span className="text-gray-600">{reporter}</span>
        </div>
        <div>
          <span className="block text-gray-400">Time</span>
          <span className="text-gray-600">{time}</span>
        </div>
      </div>

      <ReportActions
        status={status}
        onVerify={() => console.log("verify", id)}
        onReject={() => console.log("reject", id)}
        onFlag={() => console.log("flag", id)}
        onView={() => console.log("view", id)}
      />
    </div>
  );
}