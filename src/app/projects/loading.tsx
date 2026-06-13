import { ProjectGridSkeleton } from "@/components/ui/Skeleton";

export default function ProjectsLoading() {
  return (
    <div className="min-h-screen pt-20">
      <div className="bg-gradient-to-b from-sky-50 to-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="shimmer h-4 w-40 rounded mb-4" />
          <div className="shimmer h-10 w-72 rounded-xl mb-3" />
          <div className="shimmer h-4 w-56 rounded" />
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <div className="hidden lg:block w-64 space-y-4">
            {[1,2,3].map(i => (
              <div key={i} className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2 shadow-sm">
                <div className="shimmer h-3 w-32 rounded" />
                {[1,2,3,4].map(j => <div key={j} className="shimmer h-4 w-full rounded" />)}
              </div>
            ))}
          </div>
          <div className="flex-1">
            <ProjectGridSkeleton count={9} />
          </div>
        </div>
      </div>
    </div>
  );
}
