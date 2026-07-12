import HotspotZoneRow from "../../components/admin/HotspotZoneRow";
import HeatmapPlaceholder from "../../components/admin/HeatmapPlaceholder";
import WeeklyBarChart from "../../components/admin/WeeklyBarChart";
import CrimeTypeBar from "../../components/admin/CrimeTypeBar";
import PageHeader from "../../components/admin/PageHeader";

const hotspotZones = [
  { zone: "Sabo Gari, Kano", reportCount: 29, risk: "High" },
  { zone: "Ojota, Lagos", reportCount: 29, risk: "High" },
  { zone: "Garki, Abuja", reportCount: 20, risk: "High" },
  { zone: "Nyanya, Abuja", reportCount: 17, risk: "Medium" },
  { zone: "Yaba, Lagos", reportCount: 10, risk: "Low" },
];

const weeklyReports = [
  { day: "MON", value: 22 },
  { day: "TUE", value: 67 },
  { day: "WED", value: 49 },
  { day: "THU", value: 70 },
  { day: "FRI", value: 66 },
  { day: "SAT", value: 19 },
  { day: "SUN", value: 55 },
];

const crimeTypes = [
  { label: "Theft", percent: 77 },
  { label: "Assault", percent: 47 },
  { label: "Road Accident", percent: 89 },
  { label: "Suspicious activity", percent: 25 },
  { label: "Kidnapping", percent: 25 },
];

export default function CrimeMapAnalytics() {
  return (
    <div className="flex-1 bg-gray-50 p-4 sm:p-6 lg:p-8 min-w-0 min-h-screen">
      <PageHeader
        title="Crime Map & Analytics"
        subtitle="Heatmap visualization and time-based trend analysis"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            Crime hotspot heatmap
          </h2>
          <HeatmapPlaceholder />
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-2">
            Top Hotspot Zones
          </h2>
          <div>
            {hotspotZones.map((z) => (
              <HotspotZoneRow
                key={z.zone}
                zone={z.zone}
                reportCount={z.reportCount}
                risk={z.risk}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            Reports this week
          </h2>
          <WeeklyBarChart data={weeklyReports} />
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            Most common crime type
          </h2>
          {crimeTypes.map((c) => (
            <CrimeTypeBar key={c.label} label={c.label} percent={c.percent} />
          ))}
        </div>
      </div>
    </div>
  );
}
