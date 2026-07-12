import { useState } from "react";
import FilterBar from "../../components/admin/FilterBar";
import ReportTableRow from "../../components/admin/ReportTableRow";
import ReportCard from "../../components/admin/ReportCard";
import PageHeader from "../../components/admin/PageHeader";

const reports = [
  {
    id: "RQ-2291",
    type: "Suspicious activity",
    risk: "Medium",
    location: "Garki, Abuja",
    reporter: "Ifeoma K.",
    time: "2m ago",
    status: "Pending",
  },
  {
    id: "RQ-2290",
    type: "Theft",
    risk: "Low",
    location: "Garki, Abuja",
    reporter: "Ifeoma Y.",
    time: "2m ago",
    status: "Verified",
  },
  {
    id: "RQ-2292",
    type: "Suspicious activity",
    risk: "High",
    location: "Yaba, Lagos",
    reporter: "Ifeoma A.",
    time: "2m ago",
    status: "Pending",
  },
  {
    id: "RQ-2294",
    type: "Murder",
    risk: "High",
    location: "Ikeja, Lagos",
    reporter: "Ifaniyi Z.",
    time: "2m ago",
    status: "Verified",
  },
  {
    id: "RQ-2295",
    type: "Assault",
    risk: "High",
    location: "Ikeja, Lagos",
    reporter: "Bola T.",
    time: "2m ago",
    status: "Verified",
  },
  {
    id: "RQ-2296",
    type: "Suspicious activity",
    risk: "Medium",
    location: "Yaba, Lagos",
    reporter: "Sulu V.",
    time: "2m ago",
    status: "Rejected",
  },
  {
    id: "RQ-2297",
    type: "Suspicious activity",
    risk: "High",
    location: "Yaba, Lagos",
    reporter: "Ifeoma A.",
    time: "2m ago",
    status: "Flagged",
  },
  {
    id: "RQ-2290",
    type: "Theft",
    risk: "Low",
    location: "Garki, Abuja",
    reporter: "Ifeoma Y.",
    time: "2m ago",
    status: "Verified",
  },
  {
    id: "RQ-2292",
    type: "Suspicious activity",
    risk: "High",
    location: "Yaba, Lagos",
    reporter: "Ifeoma A.",
    time: "2m ago",
    status: "Pending",
  },
];

export default function ReportManagement() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchValue, setSearchValue] = useState("");

  const filtered = reports.filter((r) => {
    const matchesFilter = activeFilter === "All" || r.status === activeFilter;
    const matchesSearch =
      r.location.toLowerCase().includes(searchValue.toLowerCase()) ||
      r.id.toLowerCase().includes(searchValue.toLowerCase());
    return matchesFilter && matchesSearch;
  });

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

      {/* Desktop/tablet: real table */}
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
            {filtered.map((report, i) => (
              <ReportTableRow key={i} report={report} />
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile/tablet: cards */}
      <div className="lg:hidden">
        {filtered.map((report, i) => (
          <ReportCard key={i} report={report} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-gray-400 text-sm py-12">
          No reports match your filters.
        </p>
      )}
    </div>
  );
}
