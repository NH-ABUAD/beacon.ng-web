import StatCard from "../../components/admin/StatCard";
import StatCardSkeleton from "../../components/admin/StatCardSkeleton";
import ReportRow from "../../components/admin/ReportRow";
import CrimeTypeBar from "../../components/admin/CrimeTypeBar";
import { useNavigate } from "react-router-dom";
import WeeklyBarChart from "../../components/admin/WeeklyBarChart";
import PageHeader from "../../components/admin/PageHeader";
import DashboardReportCard from "../../components/admin/DashboardReportCard";
import Skeleton from "../../components/admin/Skeleton";
import ErrorState from "../../components/admin/ErrorState";
import {
  useDashboardOverview,
  useCrimeAnalytics,
  useRecentReports,
} from "../../hooks/useDashboardData";
import { useVerifyReport, useRejectReport } from "../../hooks/useReports";

export default function DashboardOverview() {
  const {
    data: overview,
    isLoading: overviewLoading,
    isError: overviewError,
    refetch: refetchOverview,
  } = useDashboardOverview();
  const { data: analytics, isLoading: analyticsLoading } = useCrimeAnalytics();
  const { data: recentReports, isLoading: reportsLoading } = useRecentReports();
  const verifyMutation = useVerifyReport();
  const rejectMutation = useRejectReport();
  const navigate = useNavigate();
  const handleView = (reportId) => navigate(`/admin/reports/${reportId}`);
  const handleViewAll = () => navigate('/admin/reports')

  if (overviewLoading) {
    return (
      <div className="flex-1 bg-gray-50 p-4 sm:p-6 lg:p-8 min-w-0 min-h-screen">
        <PageHeader title="Dashboard Overview" subtitle="Real-time snapshot across all reporting channels" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {Array.from({ length: 3 }).map((_, i) => <StatCardSkeleton key={i} />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 p-6">
            <Skeleton className="h-5 w-32 mb-4" />
            {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-12 w-full mb-2" />)}
          </div>
          <div className="flex flex-col gap-6">
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <Skeleton className="h-5 w-40 mb-4" />
              <Skeleton className="h-24 w-full" />
            </div>
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <Skeleton className="h-5 w-32 mb-4" />
              <Skeleton className="h-40 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (overviewError) {
    return (
      <div className="flex-1 bg-gray-50 p-4 sm:p-6 lg:p-8 min-w-0 min-h-screen">
        <PageHeader title="Dashboard Overview" subtitle="Real-time snapshot across all reporting channels" />
        <ErrorState message="Couldn't load dashboard data." onRetry={refetchOverview} />
      </div>
    );
  }

  const weeklyReports = overview.reports_this_week.map((d) => ({
    day: d.day,
    value: d.count,
  }));

  const maxBreakdown = analytics?.crime_type_breakdown?.[0]?.count || 1;
  const crimeTypes = (analytics?.crime_type_breakdown || []).map((c) => ({
    label: c.crime_type,
    percent: Math.round((c.count / maxBreakdown) * 100),
  }));

  const recentReportsFormatted = (recentReports || []).map((r) => ({
    id: r.tracking_code,
    reportId: r.id,
    type: r.crime_type,
    location: r.address,
    status: r.status,
  }));

  return (
    <div className="flex-1 bg-gray-50 p-4 sm:p-6 lg:p-8 min-w-0 min-h-screen">
      <PageHeader
        title="Dashboard Overview"
        subtitle="Real-time snapshot across all reporting channels"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <StatCard
          label="Total Reports"
          value={overview.total_reports.toLocaleString()}
        />
        <StatCard
          label="Pending Reports"
          value={overview.pending_reports.toLocaleString()}
        />
        <StatCard
          label="Verified incidents"
          value={overview.verified_reports.toLocaleString()}
          note={`↑ ${overview.verification_rate}% verification rate`}
          noteColor="text-green-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">Recent Reports</h2>
            <button className="text-sm text-gray-400 hover:text-gray-600"
            onClick={handleViewAll}
            >
              View all
            </button>
          </div>

          {reportsLoading ? (
            <>
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-12 w-full mb-2" />
              ))}
            </>
          ) : recentReportsFormatted.length === 0 ? (
            <p className="text-gray-400 text-sm py-6 text-center">No reports yet.</p>
          ) : (
            <>
              <div className="hidden lg:block">
                {recentReportsFormatted.map((report) => (
                  <ReportRow
                    key={report.reportId}
                    id={report.id}
                    type={report.type}
                    location={report.location}
                    status={report.status}
                    onVerify={() => verifyMutation.mutate(report.reportId)}
                    onReject={() => rejectMutation.mutate(report.reportId)}
                    onView={() => handleView(report.reportId)}
                  />
                ))}
              </div>
              <div className="lg:hidden">
                {recentReportsFormatted.map((report) => (
                  <DashboardReportCard
                    key={report.reportId}
                    id={report.id}
                    type={report.type}
                    location={report.location}
                    status={report.status}
                    onVerify={() => verifyMutation.mutate(report.reportId)}
                    onReject={() => rejectMutation.mutate(report.reportId)}
                    onView={() => handleView(report.reportId)}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="flex flex-col gap-6">
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              Most common crime type
            </h2>
            {analyticsLoading ? (
              <Skeleton className="h-24 w-full" />
            ) : crimeTypes.length === 0 ? (
              <p className="text-gray-400 text-sm">No data yet.</p>
            ) : (
              crimeTypes.map((c) => (
                <CrimeTypeBar
                  key={c.label}
                  label={c.label}
                  percent={c.percent}
                />
              ))
            )}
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