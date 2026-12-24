import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageContainer } from "@/components/common/PageContainer";
import { StatusBadge } from "@/components/common/StatusBadge";
import { SafeMarkdown } from "@/components/common/SafeMarkdown";
import { getPublishedSystemsAdmin, type SystemsAdminRecord } from "@/services/contentRepository";
import NotFound from "./NotFound";

export default function SystemsAdminLabDetail() {
  const { slug } = useParams<{ slug: string }>();
  return <LabContent key={slug} slug={slug} />;
}

function LabContent({ slug }: { slug?: string }) {
  const [lab, setLab] = useState<SystemsAdminRecord | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let active = true;
    getPublishedSystemsAdmin().then(records => {
      if (active) {
        setLab(records.find(record => record.kind === "lab" && record.slug === slug) ?? null);
        setState("ready");
      }
    }).catch(() => { if (active) setState("error"); });
    return () => { active = false; };
  }, [slug]);

  if (state === "ready" && !lab) return <NotFound />;

  return (
    <SiteLayout>
      <PageContainer>
        <nav aria-label="Breadcrumb" className="mb-6 font-mono text-xs text-[#94A3B8]">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link to="/" className="hover:text-[#38BDF8]">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to="/systems-admin" className="hover:text-[#38BDF8]">Systems Administration</Link></li>
            {lab && <><li aria-hidden="true">/</li><li aria-current="page" className="text-[#E2E8F0]">{lab.id} — {lab.title}</li></>}
          </ol>
        </nav>
        {state === "loading" && <div role="status" className="rounded-xl border border-[#263344] bg-[#101925] p-8 text-sm text-[#94A3B8]">Loading lab details…</div>}
        {state === "error" && <div role="alert" className="rounded-xl border border-[#263344] bg-[#101925] p-8 text-sm text-[#94A3B8]">Unable to load lab details right now. Please try again later.</div>}
        {state === "ready" && lab && <>
          <header className="mb-8 border-b border-[#263344] pb-6">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-2.5 py-0.5 font-mono text-xs text-[#38BDF8]">{lab.id}</span>
              <StatusBadge status={lab.status} />
            </div>
            <h1 className="text-3xl font-bold text-[#E2E8F0]">{lab.title}</h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#94A3B8]">{lab.summary}</p>
          </header>
          <div className="min-w-0 space-y-6">
            {lab.detailSections?.length ? lab.detailSections.map((section, index) => (
              <section key={index} className="min-w-0 rounded-xl border border-[#263344] bg-[#101925] p-6">
                <h2 className="mb-3 text-lg font-semibold text-[#E2E8F0]">{section.title}</h2>
                <SafeMarkdown content={section.markdown} sectionContent />
              </section>
            )) : <p className="text-sm text-[#94A3B8]">Detailed documentation has not been published here yet.</p>}
            {lab.href && <section className="rounded-xl border border-[#263344] bg-[#101925] p-6">
              <h2 className="mb-3 text-lg font-semibold text-[#E2E8F0]">Supporting Artifacts &amp; GitHub Links</h2>
              <a href={lab.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-[#263344] bg-[#080D14] px-4 py-2 text-xs font-medium text-[#E2E8F0] hover:border-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]">Lab README <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /></a>
            </section>}
          </div>
        </>}
        <div className="mt-10 border-t border-[#263344] pt-6">
          <Link to="/systems-admin" className="inline-flex items-center gap-2 text-sm font-medium text-[#38BDF8] hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to Systems Administration</Link>
        </div>
      </PageContainer>
    </SiteLayout>
  );
}
