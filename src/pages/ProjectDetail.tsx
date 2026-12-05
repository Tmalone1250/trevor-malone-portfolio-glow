import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageContainer } from "@/components/common/PageContainer";
import { StatusBadge } from "@/components/common/StatusBadge";
import { PROJECTS } from "@/content/projects";
import NotFound from "./NotFound";

interface DetailSectionProps {
  title: string;
  content?: string;
  items?: string[];
}

function DetailSection({ title, content, items }: DetailSectionProps) {
  if (!content && (!items || items.length === 0)) return null;

  return (
    <section className="rounded-xl border border-[#263344] bg-[#101925] p-6">
      <h2 className="mb-3 text-lg font-semibold text-[#E2E8F0]">{title}</h2>
      {content && (
        <p className="text-sm leading-relaxed text-[#94A3B8]">{content}</p>
      )}
      {items && items.length > 0 && (
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-[#94A3B8]">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return <NotFound />;
  }

  const externalUrl = project.links?.live ?? project.link;
  const repoUrl = project.links?.repo;
  const docsUrl = project.links?.docs;

  return (
    <SiteLayout>
      <PageContainer>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 font-mono text-xs text-[#94A3B8]">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link to="/" className="hover:text-[#38BDF8]">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/projects" className="hover:text-[#38BDF8]">
                Projects
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-[#E2E8F0]" aria-current="page">
              {project.title}
            </li>
          </ol>
        </nav>

        {/* Header */}
        <header className="border-b border-[#263344] pb-8">
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <StatusBadge status={project.status} />
            <span className="rounded-md border border-[#263344] bg-[#101925] px-2.5 py-0.5 font-mono text-xs text-[#94A3B8]">
              {project.domain}
            </span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[#E2E8F0] sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#94A3B8]">
            {project.summary}
          </p>

          {/* Technologies */}
          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[#263344] bg-[#101925] px-2.5 py-1 font-mono text-xs text-[#E2E8F0]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Verified External Links */}
          {(externalUrl || repoUrl || docsUrl) && (
            <div className="mt-6 flex flex-wrap gap-3">
              {externalUrl && (
                <a
                  href={externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#38BDF8] px-4 py-2 text-sm font-medium text-[#080D14] hover:bg-[#7DD3FC]"
                >
                  View Project
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {repoUrl && (
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#263344] bg-[#101925] px-4 py-2 text-sm font-medium text-[#E2E8F0] hover:border-[#38BDF8]"
                >
                  Repository
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {docsUrl && (
                <a
                  href={docsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#263344] bg-[#101925] px-4 py-2 text-sm font-medium text-[#E2E8F0] hover:border-[#38BDF8]"
                >
                  Documentation
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </header>

        {/* Optional Technical Documentation Sections */}
        <div className="mt-8 space-y-6">
          <DetailSection title="Overview" content={project.overview} />
          <DetailSection title="Problem Statement" content={project.problemStatement} />
          <DetailSection title="Engineering Objectives" items={project.objectives} />
          <DetailSection title="System Architecture" content={project.architecture} />
          <DetailSection title="Technical Implementation" content={project.implementation} />
          <DetailSection title="Individual Contributions" items={project.contributions} />
          <DetailSection title="Testing & Validation" content={project.testing} />
          <DetailSection title="Known Limitations" items={project.limitations} />
          <DetailSection title="Lessons Learned" items={project.lessonsLearned} />
        </div>

        <div className="mt-10 border-t border-[#263344] pt-6">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#38BDF8] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Engineering Archive
          </Link>
        </div>
      </PageContainer>
    </SiteLayout>
  );
}
