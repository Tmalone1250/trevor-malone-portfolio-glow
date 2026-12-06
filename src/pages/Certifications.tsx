import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageContainer } from "@/components/common/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { StatusBadge } from "@/components/common/StatusBadge";
import { CERTIFICATIONS, type CertificationCategory } from "@/content/certifications";

const SECTIONS: { category: CertificationCategory; title: string; description: string }[] = [
  {
    category: "registration-license",
    title: "Professional Registrations & Licenses",
    description: "Active state-level security registration.",
  },
  {
    category: "earned-credential",
    title: "Earned Technical Credentials",
    description: "Completed certificate programs from verified existing portfolio records.",
  },
  {
    category: "completed-training",
    title: "Completed Technical Training",
    description: "Structured coursework completed prior to certification examination.",
  },
  {
    category: "current-preparation",
    title: "Current Certification Preparation",
    description: "Active exam preparation in progress (not yet earned).",
  },
  {
    category: "future-objective",
    title: "Future Certification Objectives",
    description: "Planned target credentials aligned with network and cloud security.",
  },
];

export default function Certifications() {
  return (
    <SiteLayout>
      <PageContainer>
        <SectionHeading
          as="h1"
          eyebrow="Credentials"
          title="Certifications &amp; Professional Development"
          description="Clear separation between active registrations, earned credentials, completed training, ongoing preparation, and future objectives."
        />

        <div className="space-y-12">
          {SECTIONS.map((sec) => {
            const items = CERTIFICATIONS.filter((c) => c.category === sec.category);
            if (items.length === 0) return null;

            return (
              <section key={sec.category}>
                <div className="mb-4">
                  <h2 className="text-xl font-semibold text-[#E2E8F0]">{sec.title}</h2>
                  <p className="mt-1 text-sm text-[#94A3B8]">{sec.description}</p>
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {items.map((cert) => (
                    <article
                      key={cert.id}
                      className="rounded-xl border border-[#263344] bg-[#101925] p-5"
                    >
                      <div className="mb-2 flex items-start justify-between gap-3">
                        <h3 className="text-base font-semibold text-[#E2E8F0]">
                          {cert.title}
                        </h3>
                        <StatusBadge status={cert.status} />
                      </div>
                      <p className="text-sm text-[#38BDF8]">{cert.issuer}</p>
                      {cert.date && (
                        <p className="mt-1 font-mono text-xs text-[#94A3B8]">
                          Issued: {cert.date}
                        </p>
                      )}
                      {cert.notes && (
                        <p className="mt-2 text-xs text-[#94A3B8]">{cert.notes}</p>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </PageContainer>
    </SiteLayout>
  );
}
