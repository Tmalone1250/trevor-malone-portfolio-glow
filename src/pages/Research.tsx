import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageContainer } from "@/components/common/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { StatusBadge } from "@/components/common/StatusBadge";
import { EmptyStateCard } from "@/components/common/EmptyStateCard";
import { RESEARCH_INITIATIVES, RESEARCH_PUBLICATIONS } from "@/content/research";
import { validateAndFilterPublished } from "@/content/publishing";

const PUBLISHED_PUBLICATIONS = validateAndFilterPublished(RESEARCH_PUBLICATIONS);

export default function Research() {
  return (
    <SiteLayout>
      <PageContainer>
        <section className="border-b border-[#263344] pb-10">
          <SectionHeading
            as="h1"
            eyebrow="Independent Research"
            title="Defensive AI &amp; Cybersecurity Research"
            description="Investigating read-only network intelligence, behavioral anomaly detection, and policy-bounded agentic defense in authorized laboratory environments."
          />
          <div className="flex flex-wrap gap-4 text-sm">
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
          <SectionHeading
            eyebrow="Initiatives"
            title="Planned Research Initiatives"
            description="All initiatives below are currently in the planning stage. R-001 (Network Intelligence Agent) is the initial research priority."
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {RESEARCH_INITIATIVES.map((init) => (
              <article
                key={init.id}
                className="flex flex-col justify-between rounded-xl border border-[#263344] bg-[#101925] p-6 transition-colors hover:border-[#38BDF8]/60"
              >
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <StatusBadge status={init.status} />
                      {init.priority === "initial-priority" && (
                        <span className="rounded-md border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-2 py-0.5 font-mono text-xs text-[#38BDF8]">
                          Initial Priority
                        </span>
                      )}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-[#E2E8F0]">
                    {init.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                    {init.summary}
                  </p>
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
        </section>

        {/* Research Publications */}
        <section className="pt-12">
          <SectionHeading
            eyebrow="Publications"
            title="Research Publications"
            description="Peer-style technical writeups with methodology, limitations, and reproducibility notes."
          />
          {PUBLISHED_PUBLICATIONS.length === 0 ? (
            <EmptyStateCard
              title="No Publications Yet"
              status="planned"
              description="No research publications have been published yet. Experiments will be documented here once conducted in authorized laboratory environments."
            />
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {PUBLISHED_PUBLICATIONS.map((pub) => (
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
          )}
        </section>
      </PageContainer>
    </SiteLayout>
  );
}
