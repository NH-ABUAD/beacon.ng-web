import RiskBadge from "./RiskBadge";
import StatusBadge from "./StatusBadge";
import ReportActions from "./ReportActions";

export default function ReportTableRow({ report, onVerify, onReject, onFlag, onView }) {
  const { id, type, risk, location, reporter, time, status } = report;

  return (
    <tr className="border-b border-gray-50 last:border-0">
      <td className="py-4 pr-4 text-sm font-medium text-gray-900 whitespace-nowrap">{id}</td>
      <td className="py-4 pr-4 text-sm text-gray-600 whitespace-nowrap">{type}</td>
      <td className="py-4 pr-4"><RiskBadge level={risk} /></td>
      <td className="py-4 pr-4 text-sm text-gray-600 whitespace-nowrap">{location}</td>
      <td className="py-4 pr-4 text-sm text-gray-600 whitespace-nowrap">{reporter}</td>
      <td className="py-4 pr-4 text-sm text-gray-400 whitespace-nowrap">{time}</td>
      <td className="py-4 pr-4"><StatusBadge status={status} /></td>
      <td className="py-4">
        <ReportActions
          status={status}
          onVerify={onVerify}
          onReject={onReject}
          onFlag={onFlag}
          onView={onView}
        />
      </td>
    </tr>
  );
}