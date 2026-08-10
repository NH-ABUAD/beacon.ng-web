import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import {
  useReport,
  useVerifyReport,
  useRejectReport,
  useFlagReport,
} from "../../hooks/useReports";
import RiskBadge from "../../components/admin/RiskBadge";
import StatusBadge from "../../components/admin/StatusBadge";
import Skeleton from "../../components/admin/Skeleton";
import ErrorState from "../../components/admin/ErrorState";
import ReportLocationMap from "../../components/admin/ReportLocationMap";
import { timeAgo } from "../../utils/formatTime";

export default function ReportDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: report, isLoading, isError, refetch } = useReport(id);
  const verifyMutation = useVerifyReport();
  const rejectMutation = useRejectReport();
  const flagMutation = useFlagReport();
  const handleReject = () => {
    if (window.confirm("Reject this report? This action can't be undone.")) {
      rejectMutation.mutate(reportId);
    }
  };

  if (isLoading) {
    return (
      <div className="flex-1 bg-gray-50 p-4 sm:p-6 lg:p-8 min-w-0 min-h-screen">
        <Skeleton className="h-4 w-24 mb-6" />
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <Skeleton className="h-6 w-40 mb-4" />
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-3/4 mb-2" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex-1 bg-gray-50 p-4 sm:p-6 lg:p-8 min-w-0 min-h-screen">
        <ErrorState message="Couldn't load this report." onRetry={refetch} />
      </div>
    );
  }

  const {
    id: reportId,
    tracking_code,
    crime_type,
    priority,
    address,
    anonymous,
    reporter,
    created_at,
    status,
    description,
    image_url,
    latitude,
    longitude,
    verification_note,
  } = report;

  const isPending =
    status === "Pending" ||
    status === "Under Investigation" ||
    status === "Flagged";

  return (
    <div className="flex-1 bg-gray-50 p-4 sm:p-6 lg:p-8 min-w-0 min-h-screen">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-6"
      >
        <ArrowLeft size={16} />
        Back to reports
      </button>

      <div className="bg-white rounded-xl border border-gray-100 p-6 mb-6">
        <div className="flex items-start justify-between flex-wrap gap-3 mb-6">
          <div>
            <h1 className="text-xl font-bold text-gray-900">{tracking_code}</h1>
            <p className="text-gray-500 mt-1">{crime_type}</p>
          </div>
          <div className="flex items-center gap-2">
            <RiskBadge level={priority} />
            <StatusBadge status={status} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          <div>
            <p className="text-xs text-gray-400 uppercase font-semibold mb-1">
              Location
            </p>
            <p className="text-sm text-gray-800">{address || "Not provided"}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase font-semibold mb-1">
              Reported
            </p>
            <p className="text-sm text-gray-800">{timeAgo(created_at)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase font-semibold mb-1">
              Reporter
            </p>
            <p className="text-sm text-gray-800">
              {anonymous ? "Anonymous" : reporter.full_name || "—"}
            </p>
          </div>
          {latitude != null && longitude != null && (
            <div>
              <p className="text-xs text-gray-400 uppercase font-semibold mb-1">
                Coordinates
              </p>
              <p className="text-sm text-gray-800">
                {latitude}, {longitude}
              </p>
            </div>
          )}
        </div>

        <div className="mb-6">
          <p className="text-xs text-gray-400 uppercase font-semibold mb-2">
            Map
          </p>
          <ReportLocationMap
            latitude={latitude}
            longitude={longitude}
            label={address}
            risk={priority}
          />
        </div>

        {description && (
          <div className="mb-6">
            <p className="text-xs text-gray-400 uppercase font-semibold mb-1">
              Description
            </p>
            <p className="text-sm text-gray-800 leading-relaxed">
              {description}
            </p>
          </div>
        )}

        {image_url && (
          <div className="mb-6">
            <p className="text-xs text-gray-400 uppercase font-semibold mb-2">
              Attached image
            </p>
            <img
              src={image_url}
              alt="Report evidence"
              className="rounded-lg border border-gray-100 max-w-full sm:max-w-md"
            />
          </div>
        )}

        {verification_note && (
          <div className="mb-6 bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-400 uppercase font-semibold mb-1">
              Verification note
            </p>
            <p className="text-sm text-gray-700">{verification_note}</p>
          </div>
        )}

        {isPending && (
          <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
            <button
              onClick={() => verifyMutation.mutate(reportId)}
              disabled={verifyMutation.isPending}
              className="px-4 py-2 rounded-md bg-green-100 text-green-700 text-sm font-medium hover:bg-green-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {verifyMutation.isPending ? "Verifying..." : "Verify"}
            </button>
            <button
              onClick={handleReject}
              disabled={rejectMutation.isPending}
              className="px-4 py-2 rounded-md bg-gray-100 text-gray-600 text-sm font-medium hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {rejectMutation.isPending ? "Rejecting..." : "Reject"}
            </button>
            {status !== "Flagged" && (
              <button
                onClick={() => flagMutation.mutate(reportId)}
                disabled={flagMutation.isPending}
                className="px-4 py-2 rounded-md bg-red-600 text-white text-sm font-medium hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {flagMutation.isPending ? "Flagging..." : "Flag"}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
