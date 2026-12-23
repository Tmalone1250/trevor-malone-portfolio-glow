import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageContainer } from "@/components/common/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { StatusBadge } from "@/components/common/StatusBadge";
import type { ContentStatus } from "@/content/types";

const STUDY_AREAS: { title: string; description: string; status: ContentStatus }[] = [
  { title: "Linux Administration", description: "System inventory, filesystem permissions, resource monitoring, services, package management and logs.", status: "ongoing-study" },
  { title: "Virtualization & Cloud", description: "Hypervisors, virtual networking, snapshots and cloud service models.", status: "planned" },
  { title: "Windows Administration", description: "Windows utilities, PowerShell, drivers, services, storage and recovery.", status: "planned" },
  { title: "Active Directory & Enterprise IT", description: "Domain services, users, security groups, Group Policy and resource access.", status: "planned" },
  { title: "Hardware & Recovery", description: "Hardware troubleshooting, storage, peripherals, backups and restoration.", status: "planned" },
  { title: "Enterprise Security & Support", description: "Endpoint controls, incident response, change management and service desk workflows.", status: "planned" },
];

const LABS: { id: string; title: string; summary: string; status: ContentStatus; href: string }[] = [
  {
    id: "LAB-LNX-001",
    title: "Linux System Inventory",
    summary: "Completed read-only inventory of operating system, kernel, CPU, memory and storage; interpreted encrypted LVM-backed root storage, corrected device identification through retesting, and proposed VM resources. VM deployment remains pending.",
    status: "completed",
    href: "https://github.com/Tmalone1250/a_plus/blob/main/labs/LAB-LNX-001-Linux-System-Inventory/README.md",
  },
];

export default function SystemsAdmin() {
  return (
    <SiteLayout>
      <PageContainer>
        <section className="border-b border-[#263344] pb-10">
          <StatusBadge status="ongoing-study" className="mb-4" />
          <SectionHeading
            as="h1"
            eyebrow="Infrastructure & Enterprise IT"
            title="Systems Administration"
            description="Building practical Linux, Windows and enterprise IT support skills while preparing for CompTIA A+, alongside ongoing network engineering study."
          />
          <div className="rounded-xl border border-[#263344] bg-[#101925] p-6">
            <h2 className="text-lg font-semibold text-[#E2E8F0]">Current Learning Baseline</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
              Completed an initial 50-question diagnostic in December 2026 to identify foundational study priorities. Linux administration is the first module, followed by virtualization, Windows and Active Directory. CompTIA A+ is in preparation, not earned; focused Network+ preparation will resume afterward.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
              Prior IT coursework, technical support and hardware experience complement this structured learning path. Practical labs are documented in a controlled personal environment, with completion recorded only after execution and validation.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <a href="https://github.com/Tmalone1250/a_plus" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-[#38BDF8] hover:underline">
              A+ Study Repository <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <Link to="/lab" className="text-[#38BDF8] hover:underline">Network Engineering Home Lab →</Link>
            <Link to="/certifications" className="text-[#38BDF8] hover:underline">Certification Preparation →</Link>
          </div>
        </section>

        <section className="border-b border-[#263344] py-12">
          <SectionHeading title="Learning Roadmap" description="Current study and planned areas of practical development." />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {STUDY_AREAS.map((item) => (
              <article key={item.title} className="rounded-xl border border-[#263344] bg-[#101925] p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="text-lg font-semibold text-[#E2E8F0]">{item.title}</h3>
                  <StatusBadge status={item.status} />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="pt-12">
          <SectionHeading title="Systems Administration Labs" description="Evidence-driven case studies with sanitized implementation steps, observed results and troubleshooting notes." />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {LABS.map((lab) => (
              <article key={lab.id} className="rounded-xl border border-[#263344] bg-[#101925] p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#38BDF8]">{lab.id}</span>
                  <StatusBadge status={lab.status} />
                </div>
                <h3 className="mt-3 text-lg font-semibold text-[#E2E8F0]">{lab.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{lab.summary}</p>
                <a href={lab.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#38BDF8] hover:underline">
                  Lab Documentation <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </section>
      </PageContainer>
    </SiteLayout>
  );
}
