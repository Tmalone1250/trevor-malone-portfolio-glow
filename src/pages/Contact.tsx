import { Mail, ExternalLink, MapPin } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageContainer } from "@/components/common/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CONTACT_INFO } from "@/content/contact";

export default function Contact() {
  return (
    <SiteLayout>
      <PageContainer>
        <SectionHeading
          as="h1"
          eyebrow="Contact"
          title="Professional Contact"
          description="Static contact channels only—no forms, tracking, or backend services."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="rounded-xl border border-[#263344] bg-[#101925] p-6 transition-colors hover:border-[#38BDF8]"
          >
            <Mail className="mb-3 h-5 w-5 text-[#38BDF8]" aria-hidden="true" />
            <div className="text-sm font-semibold text-[#E2E8F0]">Email</div>
            <div className="mt-1 font-mono text-xs text-[#94A3B8]">{CONTACT_INFO.email}</div>
          </a>

          <a
            href={CONTACT_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-[#263344] bg-[#101925] p-6 transition-colors hover:border-[#38BDF8]"
          >
            <ExternalLink className="mb-3 h-5 w-5 text-[#38BDF8]" aria-hidden="true" />
            <div className="text-sm font-semibold text-[#E2E8F0]">LinkedIn</div>
            <div className="mt-1 font-mono text-xs text-[#94A3B8]">{CONTACT_INFO.linkedinLabel}</div>
          </a>

          <a
            href={CONTACT_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-[#263344] bg-[#101925] p-6 transition-colors hover:border-[#38BDF8]"
          >
            <ExternalLink className="mb-3 h-5 w-5 text-[#38BDF8]" aria-hidden="true" />
            <div className="text-sm font-semibold text-[#E2E8F0]">GitHub</div>
            <div className="mt-1 font-mono text-xs text-[#94A3B8]">{CONTACT_INFO.githubLabel}</div>
          </a>
        </div>

        <div className="mt-6 inline-flex items-center gap-2 text-xs text-[#94A3B8]">
          <MapPin className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
          <span>{CONTACT_INFO.location}</span>
        </div>
      </PageContainer>
    </SiteLayout>
  );
}
