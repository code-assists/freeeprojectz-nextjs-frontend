import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import type { ProjectListItem } from "@/lib/types/project";

interface TrendingProjectsProps {
  projects: ProjectListItem[];
}

export function TrendingProjects({ projects }: TrendingProjectsProps) {
  if (!projects.length) return null;

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sky-600 text-xs font-bold uppercase tracking-widest mb-2">🔥 Most Popular</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900">
              Trending Projects
            </h2>
            <p className="text-slate-500 mt-2 text-sm">
              Top-rated projects downloaded by thousands of students.
            </p>
          </div>
          <Link
            href="/projects"
            className="flex items-center gap-2 text-sky-600 hover:text-sky-700 font-semibold text-sm transition-colors flex-shrink-0 border border-sky-200 px-4 py-2 rounded-lg hover:bg-sky-50"
          >
            View All Projects <ArrowRight size={15} />
          </Link>
        </div>

        {/* Grid — 6 projects max */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.slice(0, 6).map((project, idx) => (
            <div key={project.ProjectID} className={`stagger-${Math.min(idx + 1, 6)} animate-fadeUp`}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-sky-500/20"
          >
            Browse All 1200+ Projects <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

// Stats row for projects section (unused but exported for flexibility)
export function ProjectStatBadge({ icon, value }: { icon: React.ReactNode; value: string }) {
  return (
    <span className="flex items-center gap-1 text-xs text-slate-500">
      {icon}
      {value}
    </span>
  );
}
