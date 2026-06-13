import { ProjectGridSkeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="min-h-screen pt-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="shimmer h-4 w-48 rounded mb-6" />
      <div className="shimmer h-10 w-96 max-w-full rounded-xl mb-3" />
      <div className="shimmer h-5 w-72 max-w-full rounded mb-10" />
      <ProjectGridSkeleton count={9} />
    </div>
  );
}
