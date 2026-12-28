import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageContainer } from "@/components/common/PageContainer";
import { StatusBadge } from "@/components/common/StatusBadge";
import { EmptyStateCard } from "@/components/common/EmptyStateCard";
import type { ResearchInitiative, ResearchPublication } from "@/content/research";
import {
  getPublishedResearchInitiatives,
  getPublishedResearchPublications,
} from "@/services/contentRepository";

export default function Research() {
  const [initiatives, setInitiatives] = useState<ResearchInitiative[]>([]);
  const [publications, setPublications] = useState<ResearchPublication[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    Promise.all([
      getPublishedResearchInitiatives(),
      getPublishedResearchPublications(),
    ])
      .then(([inits, pubs]) => {
        if (cancelled) return;
        setInitiatives(inits);
        setPublications([...pubs].sort((a, b) => {
          const date = (value?: string) => Date.parse(value ?? "") || 0;
          return date(b.publishedAt) - date(a.publishedAt) || b.id.localeCompare(a.id, undefined, { numeric: true }) || a.slug.localeCompare(b.slug);
        }));
        setPage(1);
      })
      .catch(() => {
        if (cancelled) return;
        setInitiatives([]);
        setPublications([]);
        setError("Unable to load research content right now.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const pageSize = 6;
  const pageCount = Math.max(1, Math.ceil(publications.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const start = (currentPage - 1) * pageSize;
  const visiblePublications = publications.slice(start, start + pageSize);
  const pageButton = "rounded-md border border-[#263344] px-3 py-2 text-sm text-[#E2E8F0] hover:border-[#38BDF8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#38BDF8] disabled:opacity-40 disabled:cursor-not-allowed";

  return (
    <SiteLayout>
      <PageContainer>
        <section className="border-b border-[#263344] pb-10">
          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
            Independent Research
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-[#E2E8F0] sm:text-4xl">
            Defensive AI &amp; Cybersecurity Research
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#94A3B8]">
            Investigating read-only network intelligence, behavioral anomaly detection, and policy-bounded agentic defense in authorized laboratory environments.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <Link to="/projects" className="text-[#38BDF8] hover:underline">
              Engineering Projects →
            </Link>
            <Link to="/articles" className="text-[#38BDF8] hover:underline">
              Technical Articles →
            </Link>
          </div>
        </section>

        {/* Research Initiatives */}
        <section className="border-b border-[#263344] py-12">
          <div className="mb-8 max-w-3xl">
            <p className="mb-2 font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
              Initiatives
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-[#E2E8F0]">
              Planned Research Initiatives
            </h2>
            <p className="mt-2 text-sm text-[#94A3B8]">
              All initiatives below are currently in the planning stage. R-001 (Network Intelligence Agent) is the initial research priority.
            </p>
          </div>

          {loading ? (
            <div className="rounded-xl border border-[#263344] bg-[#101925] p-8 text-sm text-[#94A3B8]">
              Loading research initiatives...
            </div>
          ) : error ? (
            <EmptyStateCard
              title="Research Initiatives Unavailable"
              status="planned"
              description={error}
            />
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {initiatives.map((init) => (
                <article
                  key={init.id}
                  className="flex flex-col justify-between rounded-xl border border-[#263344] bg-[#101925] p-6 transition-colors hover:border-[#38BDF8]/60"
                >
                  <div>
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <StatusBadge status={init.status} />
                      {init.priority === "initial-priority" && (
                        <span className="rounded-md border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-2 py-0.5 font-mono text-xs text-[#38BDF8]">
                          Initial Priority
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-[#E2E8F0]">{init.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{init.summary}</p>
                  </div>
                  <div className="mt-4 pt-2">
                    <Link
                      to={`/research/${init.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#38BDF8] hover:underline"
                    >
                      View Initiative Scope
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Research Publications */}
        <section className="pt-12">
          <div className="mb-8 max-w-3xl">
            <p className="mb-2 font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
              Publications
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-[#E2E8F0]">
              Research Publications
            </h2>
            <p className="mt-2 text-sm text-[#94A3B8]">
              Peer-style technical writeups with methodology, limitations, and reproducibility notes.
            </p>
          </div>
          {loading ? (
            <div className="rounded-xl border border-[#263344] bg-[#101925] p-8 text-sm text-[#94A3B8]">
              Loading publications...
            </div>
          ) : error ? (
            <EmptyStateCard title="Research Publications Unavailable" status="planned" description={error} />
          ) : publications.length === 0 ? (
            <EmptyStateCard
              title="No Publications Yet"
              status="planned"
              description="No research publications have been published yet. Experiments will be documented here once conducted in authorized laboratory environments."
            />
          ) : (
            <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {visiblePublications.map((pub) => (
                <article
                  key={pub.id}
                  className="rounded-xl border border-[#263344] bg-[#101925] p-6"
                >
                  <h3 className="text-lg font-semibold text-[#E2E8F0]">{pub.title}</h3>
                  <p className="mt-2 text-sm text-[#94A3B8]">{pub.abstract}</p>
                  <Link
                    to={`/research/${pub.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#38BDF8] hover:underline"
                  >
                    Read Publication →
                  </Link>
                </article>
              ))}
            </div>
            {pageCount > 1 && (
              <nav aria-label="Research publication pagination" className="mt-8 space-y-3">
                <p role="status" className="text-center text-sm text-[#94A3B8]">
                  Showing {start + 1}–{Math.min(start + pageSize, publications.length)} of {publications.length} publications
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button type="button" className={pageButton} disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>Previous</button>
                  {Array.from({ length: pageCount }, (_, i) => i + 1).map((number) => (
                    <button type="button" key={number} aria-label={`Page ${number}`} aria-current={currentPage === number ? "page" : undefined} className={`${pageButton} ${currentPage === number ? "border-[#38BDF8] bg-[#38BDF8]/10 text-[#38BDF8]" : ""}`} onClick={() => setPage(number)}>{number}</button>
                  ))}
                  <button type="button" className={pageButton} disabled={currentPage === pageCount} onClick={() => setPage(currentPage + 1)}>Next</button>
                </div>
              </nav>
            )}
            </>
          )}
        </section>
      </PageContainer>
    </SiteLayout>
  );
}
