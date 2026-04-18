import { Skeleton } from "@/components/ui/skeleton";

/** Reserves card space (CLS=0) with shimmer placeholders matching real card layout. */
export function CardSkeleton({ minHeight = 280 }: { minHeight?: number }) {
  return (
    <div
      className="rounded-xl border border-border/60 bg-card/40 p-4 space-y-3"
      style={{ minHeight }}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-3 w-10" />
      </div>
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-5/6" />
      <Skeleton className="h-7 w-full" />
      <Skeleton className="h-3 w-2/3" />
      <Skeleton className="h-3 w-1/2" />
    </div>
  );
}
