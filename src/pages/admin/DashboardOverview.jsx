import StatCard from "../../components/admin/StatCard";
import ReportRow from "../../components/admin/ReportRow";
import CrimeTypeBar from "../../components/admin/CrimeTypeBar";
import WeeklyBarChart from "../../components/admin/WeeklyBarChart";
import PageHeader from "../../components/admin/PageHeader";
import DashboardReportCard from "../../components/admin/DashboardReportCard";

const recentReports = Array.from({ length: 9 }, () => ({
  id: "RQ-2291",
  type: "Suspicious activity",
  location: "Garki, Abuja",
}));

const crimeTypes = [
  { label: "Theft", percent: 77 },
  { label: "Assault", percent: 47 },
  { label: "Road Accident", percent: 89 },
  { label: "Suspicious activity", percent: 25 },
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

export default function DashboardOverview() {
  return (
    <div className="flex-1 bg-gray-50 p-4 sm:p-6 lg:p-8 min-w-0 min-h-screen">
      <PageHeader
        title="Dashboard Overview"
        subtitle="Real-time snapshot across all reporting channels"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Total Reports"
          value="1,288"
          note="↑ +8.4% This Week"
          noteColor="text-green-600"
        />
        <StatCard
          label="Pending Reports"
          value="228"
          note="Avg. review 3h 40m"
        />
        <StatCard
          label="Verified incidents"
          value="1,000"
          note="↑ 92.7% verification rate"
          noteColor="text-green-600"
        />
        <StatCard
          label="Active SOS alerts"
          value="4"
          note="Live right now"
          noteColor="text-green-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">Recents Reports</h2>
            <button className="text-sm text-gray-400 hover:text-gray-600">
              View all
            </button>
          </div>

          {/* Desktop/tablet: flex rows */}
          <div className="hidden lg:block">
            {recentReports.map((report, i) => (
              <ReportRow
                key={i}
                id={report.id}
                type={report.type}
                location={report.location}
                onVerify={() => console.log("verify", report.id)}
                onReject={() => console.log("reject", report.id)}
              />
            ))}
          </div>

          {/* Mobile/tablet: cards */}
          <div className="lg:hidden">
            {recentReports.map((report, i) => (
              <DashboardReportCard
                key={i}
                id={report.id}
                type={report.type}
                location={report.location}
                onVerify={() => console.log("verify", report.id)}
                onReject={() => console.log("reject", report.id)}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              Most common crime type
            </h2>
            {crimeTypes.map((c) => (
              <CrimeTypeBar key={c.label} label={c.label} percent={c.percent} />
            ))}
          </div>

          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              Reports this week
            </h2>
            <WeeklyBarChart data={weeklyReports} />
          </div>
        </div>
      </div>
    </div>
  );
}
