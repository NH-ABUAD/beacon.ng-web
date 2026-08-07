import Skeleton from "./Skeleton";

export default function StatCardSkeleton() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5">
      <Skeleton className="h-4 w-24 mb-4" />
      <Skeleton className="h-8 w-16 mb-3" />
      <Skeleton className="h-3 w-32" />
    </div>
  );
}