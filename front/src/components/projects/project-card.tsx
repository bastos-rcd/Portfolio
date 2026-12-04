import type { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-4xl border border-border bg-surface transition duration-300 hover:-translate-y-0.5 hover:border-accent">
      {project.imageUrl && (
        <img
          src={project.imageUrl}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      )}

      <div className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <a
            href={project.link}
            target="_blank"
            className="text-2xl font-semibold outline-none after:absolute after:inset-0"
          >
            {project.name}
          </a>

          <i className="fa-solid fa-arrow-up-right-from-square self-center transition group-hover:text-accent" />
        </div>

        <p className="text-secondary">{project.description}</p>

        {project.technologies.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li
                key={tech.id}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-icon px-2 py-1 text-sm text-secondary"
              >
                <i className={tech.icon} />
                {tech.name}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
