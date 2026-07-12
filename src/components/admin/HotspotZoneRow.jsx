import RiskBadge from "./RiskBadge";

export default function HotspotZoneRow({ zone, reportCount, risk }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
      <div>
        <p className="text-sm font-semibold text-gray-900">{zone}</p>
        <p className="text-xs text-gray-400 mt-0.5">{reportCount} reports this months</p>
      </div>
      <RiskBadge level={risk} />
    </div>
  );
}