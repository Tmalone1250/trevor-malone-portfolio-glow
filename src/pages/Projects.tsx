import { useState } from "react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageContainer } from "@/components/common/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProjectCard } from "@/components/common/ProjectCard";
import { PROJECTS } from "@/content/projects";
import type { TechnicalDomain } from "@/content/types";
import { cn } from "@/lib/utils";

const FILTERS: { label: string; value: "all" | TechnicalDomain }[] = [
  { label: "All", value: "all" },
  { label: "Defensive AI", value: "defensive-ai" },
  { label: "Software", value: "software" },
  { label: "Blockchain Archive", value: "blockchain-archive" },
];

export default function Projects() {
  const [filter, setFilter] = useState<"all" | TechnicalDomain>("all");

  const visible =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.domain === filter);

  return (
    <SiteLayout>
      <PageContainer>
        <SectionHeading
          as="h1"
          eyebrow="Engineering Archive"
          title="Projects"
          description="Verified software, AI, and historical blockchain engineering projects. Unavailable demo links are omitted rather than stubbed."
        />

        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects by domain">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={filter === f.value}
              onClick={() => setFilter(f.value)}
              className={cn(
                "rounded-lg border px-3.5 py-1.5 font-mono text-xs transition-colors",
                filter === f.value
                  ? "border-[#38BDF8] bg-[#38BDF8]/10 text-[#38BDF8]"
                  : "border-[#263344] bg-[#101925] text-[#94A3B8] hover:text-[#E2E8F0]"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </PageContainer>
    </SiteLayout>
  );
}
