import HotspotZoneRow from "../../components/admin/HotspotZoneRow";
import HotspotRowSkeleton from "../../components/admin/HotspotRowSkeleton";
import WeeklyBarChart from "../../components/admin/WeeklyBarChart";
import CrimeTypeBar from "../../components/admin/CrimeTypeBar";
import PageHeader from "../../components/admin/PageHeader";
import CrimeHeatmap from "../../components/admin/CrimeHeatmap";
import Skeleton from "../../components/admin/Skeleton";
import ErrorState from "../../components/admin/ErrorState";
import { useCrimeAnalytics, useDashboardOverview } from "../../hooks/useDashboardData";

function deriveRisk(reportCount, maxCount) {
  const ratio = reportCount / maxCount;
  if (ratio >= 0.66) return "High";
  if (ratio >= 0.33) return "Medium";
  return "Low";
}

export default function CrimeMapAnalytics() {
  const {
    data: analytics,
    isLoading: analyticsLoading,
    isError: analyticsError,
    refetch: refetchAnalytics,
  } = useCrimeAnalytics();
  const { data: overview, isLoading: overviewLoading } = useDashboardOverview();

  const isLoading = analyticsLoading || overviewLoading;

  if (analyticsError) {
    return (
      <div className="flex-1 bg-gray-50 p-4 sm:p-6 lg:p-8 min-w-0 min-h-screen">
        <PageHeader title="Crime Map & Analytics" subtitle="Heatmap visualization and time-based trend analysis" />
        <ErrorState message="Couldn't load analytics." onRetry={refetchAnalytics} />
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex-1 bg-gray-50 p-4 sm:p-6 lg:p-8 min-w-0 min-h-screen">
        <PageHeader title="Crime Map & Analytics" subtitle="Heatmap visualization and time-based trend analysis" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 p-6">
            <Skeleton className="h-5 w-40 mb-4" />
            <Skeleton className="w-full min-h-[220px] sm:min-h-[300px] lg:min-h-[400px]" />
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <Skeleton className="h-5 w-32 mb-4" />
            {Array.from({ length: 5 }).map((_, i) => <HotspotRowSkeleton key={i} />)}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 p-6">
            <Skeleton className="h-5 w-32 mb-4" />
            <Skeleton className="h-40 w-full" />
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <Skeleton className="h-5 w-40 mb-4" />
            <Skeleton className="h-24 w-full" />
          </div>
        </div>
      </div>
    );
  }

  const hotspotRaw = analytics?.top_hotspot_zones || [];
  const maxHotspotCount = hotspotRaw[0]?.report_count || 1;
  const hotspotZones = hotspotRaw.map((z) => ({
    zone: z.address,
    reportCount: z.report_count,
    risk: deriveRisk(z.report_count, maxHotspotCount),
  }));

  const maxBreakdown = analytics?.crime_type_breakdown?.[0]?.count || 1;
  const crimeTypes = (analytics?.crime_type_breakdown || []).map((c) => ({
    label: c.crime_type,
    percent: Math.round((c.count / maxBreakdown) * 100),
  }));

  const weeklyReports = (overview?.reports_this_week || []).map((d) => ({
    day: d.day,
    value: d.count,
  }));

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
          <CrimeHeatmap />
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-2">
            Top Hotspot Zones
          </h2>
          <div>
            {hotspotZones.length === 0 ? (
              <p className="text-gray-400 text-sm">No data yet.</p>
            ) : (
              hotspotZones.map((z) => (
                <HotspotZoneRow
                  key={z.zone}
                  zone={z.zone}
                  reportCount={z.reportCount}
                  risk={z.risk}
                />
              ))
            )}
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
          {crimeTypes.length === 0 ? (
            <p className="text-gray-400 text-sm">No data yet.</p>
          ) : (
            crimeTypes.map((c) => (
              <CrimeTypeBar key={c.label} label={c.label} percent={c.percent} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}