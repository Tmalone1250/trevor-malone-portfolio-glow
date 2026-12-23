import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageContainer } from "@/components/common/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { StatusBadge } from "@/components/common/StatusBadge";
import { useEffect, useState } from "react";
import { getPublishedSystemsAdmin, type SystemsAdminRecord } from "@/services/contentRepository";

export default function SystemsAdmin() {
  const [records, setRecords] = useState<SystemsAdminRecord[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  useEffect(() => {
    let active = true;
    getPublishedSystemsAdmin().then(data => {
      if (active) { setRecords(data); setState("ready"); }
    }).catch(() => { if (active) setState("error"); });
    return () => { active = false; };
  }, []);
  const baselines = records.filter(item => item.kind === "baseline");
  const studyAreas = records.filter(item => item.kind === "roadmap");
  const labs = records.filter(item => item.kind === "lab");
  return (
    <SiteLayout>
      <PageContainer>
        <section className="border-b border-[#263344] pb-10">
          {baselines[0] && <StatusBadge status={baselines[0].status} className="mb-4" />}
          <SectionHeading
            as="h1"
            eyebrow="Infrastructure & Enterprise IT"
            title="Systems Administration"
            description="Building practical Linux, Windows and enterprise IT support skills while preparing for CompTIA A+, alongside ongoing network engineering study."
          />
          {state === "loading" && <p role="status" className="text-sm text-[#94A3B8]">Loading systems administration content…</p>}
          {state === "error" && <p role="alert" className="text-sm text-[#94A3B8]">Systems administration content is temporarily unavailable. Please try again later.</p>}
          {state === "ready" && baselines.length === 0 && <p className="text-sm text-[#94A3B8]">No published learning baseline yet.</p>}
          {baselines.map(item => (
            <div key={item.id} className="rounded-xl border border-[#263344] bg-[#101925] p-6">
              <h2 className="text-lg font-semibold text-[#E2E8F0]">{item.title}</h2>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#94A3B8]">{item.summary}</p>
            </div>
          ))}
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
            {state === "ready" && studyAreas.length === 0 && <p className="text-sm text-[#94A3B8]">No published roadmap entries yet.</p>}
            {studyAreas.map((item) => (
              <article key={item.id} className="rounded-xl border border-[#263344] bg-[#101925] p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="text-lg font-semibold text-[#E2E8F0]">{item.title}</h3>
                  <StatusBadge status={item.status} />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{item.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="pt-12">
          <SectionHeading title="Systems Administration Labs" description="Evidence-driven case studies with sanitized implementation steps, observed results and troubleshooting notes." />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {state === "ready" && labs.length === 0 && <p className="text-sm text-[#94A3B8]">No published labs yet.</p>}
            {labs.map((lab) => (
              <article key={lab.id} className="rounded-xl border border-[#263344] bg-[#101925] p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#38BDF8]">{lab.id}</span>
                  <StatusBadge status={lab.status} />
                </div>
                <h3 className="mt-3 text-lg font-semibold text-[#E2E8F0]">{lab.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{lab.summary}</p>
                {lab.href && <a href={lab.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#38BDF8] hover:underline">
                  Lab Documentation <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>}
              </article>
            ))}
          </div>
        </section>
      </PageContainer>
    </SiteLayout>
  );
}
