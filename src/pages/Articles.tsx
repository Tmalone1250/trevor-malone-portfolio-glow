import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageContainer } from "@/components/common/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { EmptyStateCard } from "@/components/common/EmptyStateCard";

export default function Articles() {
  return (
    <SiteLayout>
      <PageContainer>
        <SectionHeading
          eyebrow="Writing"
          title="Technical Articles"
          description="Notes and technical writeups on network engineering, defensive AI, and secure software architecture."
        />
        <EmptyStateCard
          title="Articles in Preparation"
          status="planned"
          description="No technical articles are published yet. New writeups will appear here as research and home lab exercises are documented."
        />
      </PageContainer>
    </SiteLayout>
  );
}
