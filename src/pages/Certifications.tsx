import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageContainer } from "@/components/common/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { EmptyStateCard } from "@/components/common/EmptyStateCard";

export default function Certifications() {
  return (
    <SiteLayout>
      <PageContainer>
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications &amp; Preparation"
          description="Distinguishing completed training programs from ongoing network and security certification preparation."
        />
        <EmptyStateCard
          title="Credential Verification &amp; Migration"
          status="ongoing-study"
          description="Previously listed IBM (Full Stack Software Developer, AI Developer, AI Engineering), University at Buffalo DeFi, and Metana Web3 Solidity programs are awaiting final classification. Ongoing study toward foundational networking and security credentials is in progress."
        />
      </PageContainer>
    </SiteLayout>
  );
}
