import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageContainer } from "@/components/common/PageContainer";
import { StatusBadge } from "@/components/common/StatusBadge";
import { SafeMarkdown } from "@/components/common/SafeMarkdown";
import type { ResearchInitiative, ResearchPublication } from "@/content/research";
import { getPublishedResearchBySlug } from "@/services/contentRepository";
import NotFound from "./NotFound";

export default function ResearchDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [initiative, setInitiative] = useState<ResearchInitiative | null>(null);
  const [publication, setPublication] = useState<ResearchPublication | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);

    getPublishedResearchBySlug(slug)
      .then((res) => {
        if (cancelled) return;
        setInitiative(res.initiative);
        setPublication(res.publication);
      })
      .catch(() => {
        if (cancelled) return;
        setInitiative(null);
        setPublication(null);
        setError("Unable to load research details right now.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (loading) {
    return (
      <SiteLayout>
        <PageContainer>
          <div className="rounded-xl border border-[#263344] bg-[#101925] p-8 text-sm text-[#94A3B8]">
            Loading research details...
          </div>
        </PageContainer>
      </SiteLayout>
    );
  }

  if (error) {
    return (
      <SiteLayout>
        <PageContainer>
          <div className="rounded-xl border border-[#263344] bg-[#101925] p-8 text-sm text-[#94A3B8]">
            {error}
          </div>
        </PageContainer>
      </SiteLayout>
    );
  }

  if (!initiative && !publication) {
    return <NotFound />;
  }

  return (
    <SiteLayout>
      <PageContainer>
        <nav aria-label="Breadcrumb" className="mb-6 font-mono text-xs text-[#94A3B8]">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link to="/" className="hover:text-[#38BDF8]">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to="/research" className="hover:text-[#38BDF8]">Research</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-[#E2E8F0]" aria-current="page">
              {initiative ? initiative.title : publication?.title}
            </li>
          </ol>
        </nav>

        {initiative && (
          <article className="space-y-6">
            <header className="border-b border-[#263344] pb-6">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <StatusBadge status={initiative.status} />
                {initiative.priority === "initial-priority" && (
                  <span className="rounded-md border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-2 py-0.5 font-mono text-xs text-[#38BDF8]">
                    Initial Priority
                  </span>
                )}
              </div>
              <h1 className="text-3xl font-bold text-[#E2E8F0]">{initiative.title}</h1>
              <p className="mt-3 max-w-3xl text-base text-[#94A3B8]">{initiative.summary}</p>
            </header>

            <section className="rounded-xl border border-[#263344] bg-[#101925] p-6">
              <h2 className="mb-3 text-lg font-semibold text-[#E2E8F0]">Objectives</h2>
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-[#94A3B8]">
                {initiative.objectives.map((o) => <li key={o}>{o}</li>)}
              </ul>
            </section>

            <section className="rounded-xl border border-[#263344] bg-[#101925] p-6">
              <h2 className="mb-3 text-lg font-semibold text-[#E2E8F0]">Research Questions</h2>
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-[#94A3B8]">
                {initiative.researchQuestions.map((q) => <li key={q}>{q}</li>)}
              </ul>
            </section>

            <section className="rounded-xl border border-[#263344] bg-[#101925] p-6">
              <h2 className="mb-2 text-lg font-semibold text-[#E2E8F0]">Authorized Scope</h2>
              <p className="text-sm text-[#94A3B8]">{initiative.scope}</p>
            </section>
          </article>
        )}

        {publication && (
          <article className="space-y-6">
            <header className="border-b border-[#263344] pb-6">
              <h1 className="text-3xl font-bold text-[#E2E8F0]">{publication.title}</h1>
              <p className="mt-3 text-base text-[#94A3B8]">{publication.abstract}</p>
            </header>
            <SafeMarkdown content={publication.bodyMarkdown} />
          </article>
        )}

        <div className="mt-10 border-t border-[#263344] pt-6">
          <Link
            to="/research"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#38BDF8] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Research
          </Link>
        </div>
      </PageContainer>
    </SiteLayout>
  );
}
