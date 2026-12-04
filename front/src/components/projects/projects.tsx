import ProjectCard from "@/components/projects/project-card";

import type { Project } from "@/lib/types";

interface ProjectsProps {
  projects: Project[];
  loading?: boolean;
  error?: Error;
}

export function Projects({ projects, loading = false, error }: ProjectsProps) {
  if (error) return null;

  if (loading) return null;

  return (
    <div className="space-y-10">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
