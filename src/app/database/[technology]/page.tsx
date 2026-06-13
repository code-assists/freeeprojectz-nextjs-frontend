import type { Metadata } from "next";
import { getProjectsByDatabase } from "@/lib/api/projects";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { EmptyState } from "@/components/ui/EmptyState";

interface Props {
  params: Promise<{ technology: string }>;
  searchParams: Promise<{ nextToken?: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { technology } = await params;
  const name = decodeURIComponent(technology);
  const displayTitle = name.toLowerCase().endsWith("projects") ? name : `${name} Projects`;
  return {
    title: `${displayTitle} — Download Source Code`,
    description: `Browse all ${displayTitle} with full source code and documentation.`,
  };
}

export default async function DatabaseTechnologyPage({ params, searchParams }: Props) {
  const { technology } = await params;
  const { nextToken } = await searchParams;
  const techName = decodeURIComponent(technology);

  let projects: import("@/lib/types/project").ProjectListItem[] = [];
  let pagination = { nextToken: null as string | null };
  try {
    const res = await getProjectsByDatabase(techName, { nextToken });
    projects = res.data;
    pagination = res.pagination;
  } catch { /* render empty */ }

  const displayTitle = techName.toLowerCase().endsWith("projects") ? techName : `${techName} Projects`;

  return (
    <div className="min-h-screen pt-20">
      <div className="bg-gradient-to-b from-sky-50 to-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <Breadcrumbs items={[{ label: "Projects", href: "/projects" }, { label: techName }]} />
          <div className="mt-4">
            <h1 className="text-3xl font-bold text-slate-900">{displayTitle}</h1>
            <p className="text-slate-500 mt-1 text-sm">Download {displayTitle} source code for students.</p>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {projects.length > 0 ? (
          <>
            <p className="text-sm text-slate-500 mb-6"><span className="text-slate-900 font-semibold">{projects.length}</span> projects found</p>
            <ProjectGrid projects={projects} columns={3} />
            {pagination.nextToken && (
              <div className="mt-10 text-center">
                <a href={`/database/${technology}?nextToken=${pagination.nextToken}`} className="inline-flex px-8 py-3 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-colors text-sm shadow-sm">Load More</a>
              </div>
            )}
          </>
        ) : (
          <EmptyState title={`No ${techName} projects found`} description="Check back soon or browse other technologies." action={{ label: "Browse All", href: "/projects" }} />
        )}
      </div>
    </div>
  );
}
