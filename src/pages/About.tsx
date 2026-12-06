import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageContainer } from "@/components/common/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { StatusBadge } from "@/components/common/StatusBadge";
import { PROFILE_BIO, CURRENT_DEVELOPMENT } from "@/content/profile";
import { EXPERIENCE_ENTRIES } from "@/content/experience";
import { SKILL_CATEGORIES } from "@/content/skills";

export default function About() {
  return (
    <SiteLayout>
      <PageContainer>
        {/* Biography */}
        <section className="border-b border-[#263344] pb-12">
          <SectionHeading
            as="h1"
            eyebrow="Background"
            title="About Trevor Malone"
            description="Software developer and corporate security professional focused on network engineering, defensive artificial intelligence, and cybersecurity research."
          />
          <div className="max-w-3xl space-y-4 text-base leading-relaxed text-[#E2E8F0]/90">
            {PROFILE_BIO.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* Professional Experience & Technical Background */}
        <section className="border-b border-[#263344] py-12">
          <SectionHeading
            eyebrow="Experience"
            title="Professional Experience &amp; Technical Background"
            description="Verified employment history and technical background, without fabricated metrics or unconfirmed timelines."
          />
          <div className="space-y-6">
            {EXPERIENCE_ENTRIES.map((entry) => (
              <article
                key={entry.id}
                className="rounded-xl border border-[#263344] bg-[#101925] p-6"
              >
                <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-[#E2E8F0]">
                      {entry.role}
                    </h3>
                    <p className="text-sm text-[#38BDF8]">{entry.organization}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#94A3B8]">
                      {entry.period}
                    </span>
                    <StatusBadge status={entry.status} />
                  </div>
                </div>
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-[#94A3B8]">
                  {entry.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Technical Capabilities */}
        <section className="border-b border-[#263344] py-12">
          <SectionHeading
            eyebrow="Capabilities"
            title="Technical Capabilities"
            description="Organized by engineering domain, distinguishing demonstrated experience from ongoing learning."
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SKILL_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="rounded-xl border border-[#263344] bg-[#101925] p-6"
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h3 className="text-base font-semibold text-[#E2E8F0]">
                    {cat.title}
                  </h3>
                  <StatusBadge status={cat.status} />
                </div>
                <ul className="space-y-1.5 text-sm text-[#94A3B8]">
                  {cat.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Current Professional Development */}
        <section className="pt-12">
          <SectionHeading
            eyebrow="Direction"
            title="Current Professional Development &amp; Planned Research"
            description="Ongoing study and planned research areas—explicitly distinguished from completed accomplishments."
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {CURRENT_DEVELOPMENT.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#263344] bg-[#101925] p-5"
              >
                <div className="mb-2 flex items-center justify-between gap-3">
                  <h3 className="text-sm font-semibold text-[#E2E8F0]">
                    {item.title}
                  </h3>
                  <StatusBadge status={item.status} />
                </div>
                <p className="text-xs leading-relaxed text-[#94A3B8]">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </section>
      </PageContainer>
    </SiteLayout>
  );
}
