import Skeleton from "./Skeleton";

export default function LogEntrySkeleton() {
  return (
    <div className="flex items-center gap-4 py-4 border-b border-gray-50 last:border-0">
      <Skeleton className="h-4 w-12" />
      <Skeleton className="w-2.5 h-2.5 rounded-full" />
      <Skeleton className="h-4 w-64" />
    </div>
  );
}