import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageContainer } from "@/components/common/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { EmptyStateCard } from "@/components/common/EmptyStateCard";

export default function About() {
  return (
    <SiteLayout>
      <PageContainer>
        <SectionHeading
          eyebrow="Background"
          title="About Trevor Malone"
          description="Software developer and corporate security professional pursuing network engineering, defensive artificial intelligence, and cybersecurity research."
        />
        <EmptyStateCard
          title="Detailed Experience Timeline"
          status="active"
          description="Full professional experience migration is scheduled for a subsequent content phase. Core background includes full-stack software engineering, multi-agent AI orchestration (Leno AI), reproducible evaluation environments (Snorkel AI — Project Terminus), and corporate security."
        />
      </PageContainer>
    </SiteLayout>
  );
}
