import type { Metadata } from "next";
import Link from "next/link";
import { Filter, Search, SlidersHorizontal } from "lucide-react";
import type { ProjectListItem } from "@/lib/types/project";
import { getProjects, getProjectsByFrontend, getProjectsByDatabase, getProjectsByType, getProjectsByTag, searchProjects } from "@/lib/api/projects";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { Pagination } from "@/components/ui/Pagination";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { EmptyState } from "@/components/ui/EmptyState";
import { FRONTEND_TECHNOLOGIES, DATABASE_TECHNOLOGIES } from "@/lib/constants";

interface ProjectsPageProps {
  searchParams: Promise<{
    frontend?: string;
    database?: string;
    type?: string;
    tag?: string;
    nextToken?: string;
    history?: string;
    q?: string;
  }>;
}

export const metadata: Metadata = {
  title: "All Projects — Browse Premium Source Code Projects",
  description: "Browse 1200+ premium software projects for PHP, Java, Python, React and more. Filter by technology, database, and project type.",
};

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const params = await searchParams;
  const { frontend, database, type, tag, nextToken, history, q } = params;

  let projects: ProjectListItem[] = [];
  let pagination = { nextToken: null as string | null };
  let pageTitle = "All Projects";
  let pageDesc = "Browse our complete collection of premium software projects.";

  try {
    if (frontend) {
      const res = await getProjectsByFrontend(frontend, { nextToken });
      projects = res.data;
      pagination = res.pagination;
      pageTitle = `${frontend} Projects`;
      pageDesc = `Browse all ${frontend} projects with source code.`;
    } else if (database) {
      const res = await getProjectsByDatabase(database, { nextToken });
      projects = res.data;
      pagination = res.pagination;
      pageTitle = `${database} Projects`;
    } else if (type) {
      const res = await getProjectsByType(type, { nextToken });
      projects = res.data;
      pagination = res.pagination;
      pageTitle = `${type} Projects`;
    } else if (tag) {
      const res = await getProjectsByTag(tag, { nextToken });
      projects = res.data;
      pagination = res.pagination;
      pageTitle = `Projects Tagged: ${tag}`;
    } else if (q) {
      // Use the unified search endpoint for full-text search
      const res = await searchProjects({ q }, { nextToken });
      projects = res.data;
      pagination = res.pagination;
      pageTitle = `Search: "${q}"`;
      pageDesc = `Showing results for "${q}". Use the filters below for more precise results.`;
    } else {
      const res = await getProjects({ nextToken });
      projects = res.data;
      pagination = res.pagination;
    }
  } catch (err) {
    console.error('[ProjectsPage] Failed to load projects:', err instanceof Error ? err.message : err);
    // render empty state
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Header */}
      <div className="bg-gradient-to-b from-sky-50 to-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <Breadcrumbs items={[{ label: "Projects", href: "/projects" }]} />
          <div className="mt-4">
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2">{pageTitle}</h1>
            <p className="text-slate-500 text-sm sm:text-base">{pageDesc}</p>
          </div>

          {/* Search */}
          <form action="/projects" method="get" className="mt-6 max-w-lg">
            <div className="relative flex items-center">
              <Search size={16} className="absolute left-3.5 text-slate-400" />
              <input
                type="text"
                name="q"
                defaultValue={q}
                placeholder="Search projects..."
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 transition-all shadow-sm"
              />
              <button type="submit" className="absolute right-2 px-3 py-1.5 bg-sky-500 text-white text-xs font-semibold rounded-lg hover:bg-sky-600 transition-colors">
                Search
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="space-y-6">
              {/* Frontend Filter */}
              <FilterGroup title="Frontend Technology">
                {FRONTEND_TECHNOLOGIES.map((tech) => (
                  <FilterLink
                    key={tech.slug}
                    href={`/projects?frontend=${encodeURIComponent(tech.slug)}`}
                    label={tech.name}
                    active={frontend === tech.slug}
                  />
                ))}
              </FilterGroup>

              {/* Database Filter */}
              <FilterGroup title="Database Technology">
                {DATABASE_TECHNOLOGIES.map((tech) => (
                  <FilterLink
                    key={tech.slug}
                    href={`/projects?database=${encodeURIComponent(tech.slug)}`}
                    label={tech.name}
                    active={database === tech.slug}
                  />
                ))}
              </FilterGroup>

              {/* Project Type */}
              <FilterGroup title="Project Type">
                {["Major Project", "Mini Project"].map((t) => (
                  <FilterLink
                    key={t}
                    href={`/projects?type=${encodeURIComponent(t)}`}
                    label={t}
                    active={type === t}
                  />
                ))}
              </FilterGroup>

              {(frontend || database || type || tag) && (
                <Link href="/projects" className="block text-center py-2 text-xs text-red-500 hover:text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors">
                  ✕ Clear All Filters
                </Link>
              )}
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-slate-500">
                <span className="font-semibold text-slate-900">{projects.length}</span> projects found
              </p>
              <div className="flex items-center gap-2">
                <SlidersHorizontal size={14} className="text-slate-400" />
                <span className="text-xs text-slate-400">Sorted by: Latest</span>
              </div>
            </div>

            {projects.length > 0 ? (
              <>
                <ProjectGrid projects={projects} columns={3} />

                {/* Pagination */}
                <Pagination
                  currentNextToken={nextToken}
                  history={history}
                  nextPageToken={pagination.nextToken}
                  baseParams={{ frontend, database, type, tag, q }}
                />
              </>
            ) : (
              <EmptyState
                title="No projects found"
                description="No projects match your current filters. Try different technologies or clear the filters."
                action={{ label: "Browse All Projects", href: "/projects" }}
              />
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-100">
        <Filter size={13} className="text-sky-500" />
        <h3 className="text-xs font-semibold text-slate-900 uppercase tracking-wider">{title}</h3>
      </div>
      <div className="space-y-1">{children}</div>
    </div>
  );
}

function FilterLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      className={`block px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
        active
          ? "bg-sky-50 text-sky-700 font-semibold"
          : "text-slate-600 hover:text-sky-700 hover:bg-sky-50"
      }`}
    >
      {label}
    </Link>
  );
}
