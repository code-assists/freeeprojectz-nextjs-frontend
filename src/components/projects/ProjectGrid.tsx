import { ProjectCard } from "./ProjectCard";
import type { ProjectListItem } from "@/lib/types/project";

interface ProjectGridProps {
  projects: ProjectListItem[];
  columns?: 2 | 3 | 4;
}

export function ProjectGrid({ projects, columns = 3 }: ProjectGridProps) {
  const colClass = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
  }[columns];

  if (projects.length === 0) return null;

  return (
    <div className={`grid ${colClass} gap-5`}>
      {projects.map((project) => (
        <ProjectCard key={project.ProjectID} project={project} />
      ))}
    </div>
  );
}
