import Skeleton from "./Skeleton";

export default function HotspotRowSkeleton() {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
      <div>
        <Skeleton className="h-4 w-28 mb-2" />
        <Skeleton className="h-3 w-20" />
      </div>
      <Skeleton className="h-6 w-14 rounded-md" />
    </div>
  );
}