import Skeleton from "./Skeleton";

export default function ReportRowSkeleton() {
  return (
    <>
      {/* Desktop table row skeleton */}
      <tr className="hidden lg:table-row border-b border-gray-50">
        <td className="py-4 pr-4"><Skeleton className="h-4 w-16" /></td>
        <td className="py-4 pr-4"><Skeleton className="h-4 w-28" /></td>
        <td className="py-4 pr-4"><Skeleton className="h-6 w-16 rounded-md" /></td>
        <td className="py-4 pr-4"><Skeleton className="h-4 w-24" /></td>
        <td className="py-4 pr-4"><Skeleton className="h-4 w-20" /></td>
        <td className="py-4 pr-4"><Skeleton className="h-4 w-14" /></td>
        <td className="py-4 pr-4"><Skeleton className="h-6 w-16 rounded-md" /></td>
        <td className="py-4"><Skeleton className="h-8 w-32 rounded-md" /></td>
      </tr>
    </>
  );
}