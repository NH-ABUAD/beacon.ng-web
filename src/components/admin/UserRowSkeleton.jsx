import Skeleton from "./Skeleton";

export default function UserRowSkeleton() {
  return (
    <tr className="border-b border-gray-50">
      <td className="py-4 pr-4"><Skeleton className="h-4 w-24" /></td>
      <td className="py-4 pr-4"><Skeleton className="h-4 w-20" /></td>
      <td className="py-4 pr-4"><Skeleton className="h-4 w-10" /></td>
      <td className="py-4 pr-4"><Skeleton className="h-4 w-16" /></td>
      <td className="py-4 pr-4"><Skeleton className="h-6 w-16 rounded-md" /></td>
      <td className="py-4"><Skeleton className="h-8 w-20 rounded-md" /></td>
    </tr>
  );
}