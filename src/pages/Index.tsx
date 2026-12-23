import { Link } from "react-router-dom";
import { ArrowRight, Mail, ExternalLink } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageContainer } from "@/components/common/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { DisciplineCard } from "@/components/common/DisciplineCard";
import { ProjectCard } from "@/components/common/ProjectCard";
import { StatusBadge } from "@/components/common/StatusBadge";
import { NetworkTopologyIllustration } from "@/components/common/NetworkTopologyIllustration";
import { TECHNICAL_DISCIPLINES } from "@/content/disciplines";
import { PROJECTS } from "@/content/projects";
import { CONTACT_INFO } from "@/content/contact";

const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);

export default function Index() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="border-b border-[#263344] bg-[#080D14]">
        <PageContainer className="py-20 md:py-28">
          <div className="max-w-3xl">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
              Mission 2028 · Engineering &amp; Research
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-[#E2E8F0] sm:text-5xl lg:text-6xl">
              Building Intelligent Defensive Systems.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[#E2E8F0]/90">
              Software developer and corporate security professional pursuing network engineering, defensive artificial intelligence and cybersecurity research.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#94A3B8]">
              Exploring the intersection of network infrastructure, intelligent automation and secure software engineering.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-lg bg-[#38BDF8] px-5 py-2.5 text-sm font-medium text-[#080D14] transition-colors hover:bg-[#7DD3FC]"
              >
                View Engineering Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/research"
                className="inline-flex items-center gap-2 rounded-lg border border-[#263344] bg-[#101925] px-5 py-2.5 text-sm font-medium text-[#E2E8F0] transition-colors hover:border-[#38BDF8]"
              >
                Explore Research Direction
              </Link>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Technical Disciplines */}
      <section className="border-b border-[#263344]">
        <PageContainer>
          <SectionHeading
            eyebrow="Disciplines"
            title="Technical Disciplines"
            description="A structured foundation combining demonstrated software and security experience with ongoing systems administration and network engineering study and planned defensive AI research."
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {TECHNICAL_DISCIPLINES.map((discipline) => (
              <DisciplineCard key={discipline.id} discipline={discipline} />
            ))}
          </div>
        </PageContainer>
      </section>

      {/* Current Technical Focus */}
      <section className="border-b border-[#263344]">
        <PageContainer>
          <SectionHeading
            eyebrow="Current Focus"
            title="Demonstrated Experience vs. Active Direction"
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-[#263344] bg-[#101925] p-6">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-[#E2E8F0]">
                  Demonstrated Engineering &amp; Security
                </h3>
                <StatusBadge status="completed" />
              </div>
              <p className="text-sm leading-relaxed text-[#94A3B8]">
                Full-stack TypeScript/React and Python software engineering, multi-agent AI orchestration (Leno AI), reproducible Docker evaluation environments (Snorkel AI — Project Terminus), and corporate security operations.
              </p>
            </div>
            <div className="rounded-xl border border-[#263344] bg-[#101925] p-6">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-[#E2E8F0]">
                  Ongoing Study &amp; Planned Research
                </h3>
                <StatusBadge status="ongoing-study" />
              </div>
              <p className="text-sm leading-relaxed text-[#94A3B8]">
                CompTIA A+ preparation and systems administration training, ongoing network engineering practice (routing, switching, VLAN segmentation), home lab topology design, and planned defensive AI research.
              </p>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Featured Engineering Projects */}
      <section id="projects" className="border-b border-[#263344]">
        <PageContainer>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Selected Work"
              title="Featured Engineering Projects"
              description="Verified software and AI engineering projects. Additional archive work is available on the projects page."
              className="mb-0"
            />
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#38BDF8] hover:underline"
            >
              View All {PROJECTS.length} Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {FEATURED_PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </PageContainer>
      </section>

      {/* Defensive AI Research & Home Lab */}
      <section className="border-b border-[#263344]">
        <PageContainer>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
            <div className="space-y-6">
              <div>
                <div className="mb-2 flex items-center gap-3">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
                    Research &amp; Lab
                  </span>
                  <StatusBadge status="planned" />
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-[#E2E8F0] sm:text-3xl">
                  Defensive AI Research &amp; Network Home Lab
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                  Planned independent research exploring how multi-agent systems can assist with network traffic triage, configuration verification, and defensive security workflows—paired with segmented home lab topologies.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/research"
                  className="text-sm font-medium text-[#38BDF8] hover:underline"
                >
                  Research Direction →
                </Link>
                <Link
                  to="/lab"
                  className="text-sm font-medium text-[#38BDF8] hover:underline"
                >
                  Home Lab Overview →
                </Link>
                <Link to="/systems-admin" className="text-sm font-medium text-[#38BDF8] hover:underline">
                  Systems Administration →
                </Link>
              </div>
            </div>

            <NetworkTopologyIllustration />
          </div>
        </PageContainer>
      </section>

      {/* Certification Preparation */}
      <section className="border-b border-[#263344]">
        <PageContainer>
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#263344] bg-[#101925] p-6 md:p-8">
            <div className="max-w-2xl">
              <div className="mb-2 flex items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
                  Credentials
                </span>
                <StatusBadge status="ongoing-study" />
              </div>
              <h2 className="text-xl font-bold text-[#E2E8F0] sm:text-2xl">
                Certifications &amp; Ongoing Preparation
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                Completed IBM software/AI and Web3 developer programs, with ongoing preparation toward foundational network and security credentials.
              </p>
            </div>
            <Link
              to="/certifications"
              className="inline-flex items-center gap-2 rounded-lg border border-[#263344] bg-[#080D14] px-4 py-2 text-sm font-medium text-[#E2E8F0] transition-colors hover:border-[#38BDF8]"
            >
              View Certifications
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </PageContainer>
      </section>

      {/* Professional Contact */}
      <section id="contact">
        <PageContainer>
          <SectionHeading
            eyebrow="Contact"
            title="Professional Contact"
            description="Direct static contact channels—no forms, tracking, or backend services."
          />
          <div className="flex flex-wrap gap-4">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#38BDF8] px-5 py-2.5 text-sm font-medium text-[#080D14] transition-colors hover:bg-[#7DD3FC]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {CONTACT_INFO.email}
            </a>
            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#263344] bg-[#101925] px-5 py-2.5 text-sm font-medium text-[#E2E8F0] transition-colors hover:border-[#38BDF8]"
            >
              LinkedIn
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={CONTACT_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#263344] bg-[#101925] px-5 py-2.5 text-sm font-medium text-[#E2E8F0] transition-colors hover:border-[#38BDF8]"
            >
              GitHub
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </PageContainer>
      </section>
    </SiteLayout>
  );
}
