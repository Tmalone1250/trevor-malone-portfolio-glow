import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageContainer } from "@/components/common/PageContainer";
import { StatusBadge } from "@/components/common/StatusBadge";
import { LAB_EXERCISES } from "@/content/lab";
import { validateAndFilterPublished } from "@/content/publishing";
import NotFound from "./NotFound";

const PUBLISHED_LABS = validateAndFilterPublished(LAB_EXERCISES);

function LabSection({
  title,
  text,
  items,
  code = false,
}: {
  title: string;
  text?: string;
  items?: string[];
  code?: boolean;
}) {
  if (!text && (!items || items.length === 0)) return null;
  return (
    <section className="rounded-xl border border-[#263344] bg-[#101925] p-6">
      <h2 className="mb-3 text-lg font-semibold text-[#E2E8F0]">{title}</h2>
      {text &&
        (code ? (
          <pre className="overflow-x-auto rounded-lg border border-[#263344] bg-[#080D14] p-4 font-mono text-xs leading-relaxed text-[#E2E8F0]">
            <code>{text}</code>
          </pre>
        ) : (
          <p className="text-sm leading-relaxed text-[#94A3B8]">{text}</p>
        ))}
      {items && items.length > 0 && (
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-[#94A3B8]">
          {items.map((it) => <li key={it}>{it}</li>)}
        </ul>
      )}
    </section>
  );
}

export default function LabDetail() {
  const { slug } = useParams<{ slug: string }>();
  const lab = PUBLISHED_LABS.find((l) => l.slug === slug);

  if (!lab) {
    return <NotFound />;
  }

  return (
    <SiteLayout>
      <PageContainer>
        <nav aria-label="Breadcrumb" className="mb-6 font-mono text-xs text-[#94A3B8]">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link to="/" className="hover:text-[#38BDF8]">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to="/lab" className="hover:text-[#38BDF8]">Home Lab</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-[#E2E8F0]" aria-current="page">{lab.title}</li>
          </ol>
        </nav>

        <header className="border-b border-[#263344] pb-6 mb-8">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-2.5 py-0.5 font-mono text-xs text-[#38BDF8]">
              {lab.category}
            </span>
            <span className="rounded-md border border-[#263344] bg-[#101925] px-2.5 py-0.5 font-mono text-xs text-[#94A3B8]">
              {lab.difficulty}
            </span>
            <StatusBadge status={lab.completionStatus === "completed" ? "completed" : "ongoing-study"} />
          </div>
          <h1 className="text-3xl font-bold text-[#E2E8F0]">{lab.title}</h1>
          <p className="mt-3 max-w-3xl text-base text-[#94A3B8]">{lab.summary}</p>
        </header>

        <div className="space-y-6">
          <LabSection title="Learning Objectives" items={lab.learningObjectives} />
          <LabSection title="Laboratory Environment" text={lab.environment} />
          <LabSection title="Equipment & Software" items={lab.equipmentAndSoftware} />
          <LabSection title="Network Topology" text={lab.topologyDescription} />
          <LabSection title="Addressing Plan" text={lab.addressingPlan} code />
          <LabSection title="Configuration Examples" text={lab.configurationExamples} code />
          <LabSection title="Validation Methodology" text={lab.validationMethodology} />
          <LabSection title="Observed Results" text={lab.observedResults} />
          <LabSection title="Troubleshooting Notes" items={lab.troubleshootingNotes} />
          <LabSection title="Lessons Learned" items={lab.lessonsLearned} />
          <LabSection title="Known Limitations" items={lab.limitations} />
        </div>

        <div className="mt-10 border-t border-[#263344] pt-6">
          <Link
            to="/lab"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#38BDF8] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home Lab
          </Link>
        </div>
      </PageContainer>
    </SiteLayout>
  );
}
