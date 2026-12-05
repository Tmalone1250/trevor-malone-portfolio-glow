import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageContainer } from "@/components/common/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { EmptyStateCard } from "@/components/common/EmptyStateCard";

export default function Research() {
  return (
    <SiteLayout>
      <PageContainer>
        <SectionHeading
          eyebrow="Independent Research"
          title="Defensive AI &amp; Cybersecurity Research"
          description="Planned research initiatives exploring agentic guardrails, network anomaly triage, and reproducible evaluation."
        />
        <EmptyStateCard
          title="Research Publications &amp; Experiments"
          status="planned"
          description="No completed research publications are published yet. This section will host methodology, limitations, and reproducible findings as experiments are completed."
        />
      </PageContainer>
    </SiteLayout>
  );
}
