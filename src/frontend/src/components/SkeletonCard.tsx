import { Skeleton } from "@/components/ui/skeleton";

interface SkeletonCardProps {
  id: string;
}

export function SkeletonCard({ id }: SkeletonCardProps) {
  return (
    <div
      className="border border-border rounded-md p-5 flex flex-col gap-2.5 min-h-[148px] bg-card"
      data-id={id}
      aria-hidden="true"
    >
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-4/6" />
      <div className="flex gap-2 pt-2 border-t border-border/50 mt-auto">
        <Skeleton className="h-3 w-14" />
        <Skeleton className="h-3 w-12" />
        <Skeleton className="h-3 w-10" />
      </div>
    </div>
  );
}
