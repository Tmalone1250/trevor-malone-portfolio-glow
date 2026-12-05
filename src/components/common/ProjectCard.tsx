import { ExternalLink } from "lucide-react";
import type { ProjectItem } from "@/content/types";
import { StatusBadge } from "./StatusBadge";

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-[#263344] bg-[#101925] p-6 transition-colors hover:border-[#38BDF8]/60">
      <div>
        <div className="mb-3 flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold text-[#E2E8F0]">{project.title}</h3>
          <StatusBadge status={project.status} />
        </div>
        <p className="mb-4 text-sm leading-relaxed text-[#94A3B8]">{project.summary}</p>
        <div className="mb-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[#263344] bg-[#080D14] px-2 py-0.5 font-mono text-xs text-[#94A3B8]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {project.link && (
        <div className="pt-2">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#38BDF8] hover:underline"
          >
            View Project
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      )}
    </article>
  );
}
