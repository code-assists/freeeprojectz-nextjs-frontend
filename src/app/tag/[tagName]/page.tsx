import type { Metadata } from "next";
import { getProjectsByTag } from "@/lib/api/projects";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { EmptyState } from "@/components/ui/EmptyState";
import { Tag } from "lucide-react";

interface Props {
  params: Promise<{ tagName: string }>;
  searchParams: Promise<{ nextToken?: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tagName } = await params;
  const name = decodeURIComponent(tagName);
  return {
    title: `${name} — Tagged Projects`,
    description: `Browse all projects tagged as "${name}". Download source code for your final year or mini project.`,
  };
}

export default async function TagPage({ params, searchParams }: Props) {
  const { tagName } = await params;
  const { nextToken } = await searchParams;
  const decodedTag = decodeURIComponent(tagName);

  let projects: import("@/lib/types/project").ProjectListItem[] = [];
  let pagination = { nextToken: null as string | null };
  try {
    const res = await getProjectsByTag(decodedTag, { nextToken });
    projects = res.data;
    pagination = res.pagination;
  } catch { /* render empty */ }

  return (
    <div className="min-h-screen pt-20">
      <div className="bg-gradient-to-b from-sky-50 to-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <Breadcrumbs items={[{ label: "Projects", href: "/projects" }, { label: decodedTag }]} />
          <div className="mt-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center">
              <Tag size={18} className="text-sky-500" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">{decodedTag}</h1>
              <p className="text-slate-500 mt-0.5 text-sm">Projects tagged with this keyword</p>
            </div>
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
                <a href={`/tag/${tagName}?nextToken=${pagination.nextToken}`} className="inline-flex px-8 py-3 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-colors text-sm shadow-sm">Load More</a>
              </div>
            )}
          </>
        ) : (
          <EmptyState title={`No projects for "${decodedTag}"`} description="No projects match this tag. Browse all projects instead." action={{ label: "Browse All", href: "/projects" }} />
        )}
      </div>
    </div>
  );
}
