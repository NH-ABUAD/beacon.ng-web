import { useState } from "react";
import FilterBar from "../../components/admin/FilterBar";
import ReportTableRow from "../../components/admin/ReportTableRow";
import { useNavigate } from "react-router-dom";
import ReportCard from "../../components/admin/ReportCard";
import ReportRowSkeleton from "../../components/admin/ReportRowSkeleton";
import Skeleton from "../../components/admin/Skeleton";
import ErrorState from "../../components/admin/ErrorState";
import PageHeader from "../../components/admin/PageHeader";
import {
  useReports,
  useVerifyReport,
  useRejectReport,
  useFlagReport,
} from "../../hooks/useReports";
import { timeAgo } from "../../utils/formatTime";

export default function ReportManagement() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchValue, setSearchValue] = useState("");
  const verifyMutation = useVerifyReport();
  const rejectMutation = useRejectReport();
  const flagMutation = useFlagReport();
  const navigate = useNavigate();

  const {
    data: rawReports,
    isLoading,
    isError,
    refetch,
  } = useReports({
    status: activeFilter,
    search: searchValue,
  });

  const reports = (rawReports || []).map((r) => ({
    id: r.tracking_code,
    reportId: r.id,
    type: r.crime_type,
    risk: r.priority,
    location: r.address,
    reporter: r.anonymous ? "Anonymous" : r.reporter.full_name,
    time: timeAgo(r.created_at),
    status: r.status,
  }));
  

  const handleVerify = (reportId) => verifyMutation.mutate(reportId);
  const handleReject = (reportId) => {
    if (window.confirm("Reject this report? This action can't be undone.")) {
      rejectMutation.mutate(reportId);
    }
  };
  const handleFlag = (reportId) => flagMutation.mutate(reportId);
  const handleView = (reportId) => navigate(`/admin/reports/${reportId}`);

  return (
    <div className="flex-1 bg-gray-50 p-4 sm:p-6 lg:p-8 min-w-0 min-h-screen">
      <PageHeader
        title="Report Management"
        subtitle="Approve, reject, flag, and classify incoming reports"
      />

      <FilterBar
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      />

      {isError && (
        <ErrorState message="Couldn't load reports." onRetry={refetch} />
      )}

      {isLoading && !isError && (
        <>
          <div className="hidden lg:block bg-white rounded-xl border border-gray-100 p-6 overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs font-semibold text-gray-400 uppercase border-b border-gray-100">
                  <th className="pb-3 pr-4">ID</th>
                  <th className="pb-3 pr-4">Type</th>
                  <th className="pb-3 pr-4">Risk</th>
                  <th className="pb-3 pr-4">Location</th>
                  <th className="pb-3 pr-4">Reporter</th>
                  <th className="pb-3 pr-4">Time</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3"></th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 5 }).map((_, i) => (
                  <ReportRowSkeleton key={i} />
                ))}
              </tbody>
            </table>
          </div>

          <div className="lg:hidden">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="border border-gray-100 rounded-xl p-4 mb-3"
              >
                <div className="flex items-center justify-between mb-3">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-6 w-16 rounded-md" />
                </div>
                <Skeleton className="h-4 w-32 mb-3" />
                <Skeleton className="h-8 w-full" />
              </div>
            ))}
          </div>
        </>
      )}

      {!isLoading && !isError && (
        <>
          <div className="hidden lg:block bg-white rounded-xl border border-gray-100 p-6 overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs font-semibold text-gray-400 uppercase border-b border-gray-100">
                  <th className="pb-3 pr-4">ID</th>
                  <th className="pb-3 pr-4">Type</th>
                  <th className="pb-3 pr-4">Risk</th>
                  <th className="pb-3 pr-4">Location</th>
                  <th className="pb-3 pr-4">Reporter</th>
                  <th className="pb-3 pr-4">Time</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3"></th>
                </tr>
              </thead>
              <tbody>
                {reports.map((report) => (
                  <ReportTableRow
                    key={report.reportId}
                    report={report}
                    onVerify={() => handleVerify(report.reportId)}
                    onReject={() => handleReject(report.reportId)}
                    onFlag={() => handleFlag(report.reportId)}
                    onView={() => handleView(report.reportId)}
                    isVerifying={
                      verifyMutation.isPending &&
                      verifyMutation.variables === report.reportId
                    }
                    isRejecting={
                      rejectMutation.isPending &&
                      rejectMutation.variables === report.reportId
                    }
                    isFlagging={
                      flagMutation.isPending &&
                      flagMutation.variables === report.reportId
                    }
                  />
                ))}
              </tbody>
            </table>
          </div>

          <div className="lg:hidden">
            {reports.map((report) => (
              <ReportCard
                key={report.reportId}
                report={report}
                onVerify={() => handleVerify(report.reportId)}
                onReject={() => handleReject(report.reportId)}
                onFlag={() => handleFlag(report.reportId)}
                onView={() => handleView(report.reportId)}
                isVerifying={
                  verifyMutation.isPending &&
                  verifyMutation.variables === report.reportId
                }
                isRejecting={
                  rejectMutation.isPending &&
                  rejectMutation.variables === report.reportId
                }
                isFlagging={
                  flagMutation.isPending &&
                  flagMutation.variables === report.reportId
                }
              />
            ))}
          </div>

          {reports.length === 0 && (
            <p className="text-center text-gray-400 text-sm py-12">
              No reports match your filters.
            </p>
          )}
        </>
      )}
    </div>
  );
}
