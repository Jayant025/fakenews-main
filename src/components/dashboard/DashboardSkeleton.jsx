import GlassCard from "../common/GlassCard";
import Skeleton from "../common/Skeleton";

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <GlassCard className="p-6">
        <div className="grid gap-6 xl:grid-cols-2">
          <div className="space-y-4">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-40 w-full" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-32 w-full" />
          </div>
        </div>
      </GlassCard>
      <div className="grid gap-6 xl:grid-cols-2">
        <Skeleton className="h-80 w-full" />
        <Skeleton className="h-80 w-full" />
      </div>
      <Skeleton className="h-56 w-full" />
    </div>
  );
}

export default DashboardSkeleton;
