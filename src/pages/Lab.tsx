import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageContainer } from "@/components/common/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { EmptyStateCard } from "@/components/common/EmptyStateCard";
import { NetworkTopologyIllustration } from "@/components/common/NetworkTopologyIllustration";

export default function Lab() {
  return (
    <SiteLayout>
      <PageContainer>
        <SectionHeading
          eyebrow="Infrastructure"
          title="Network Engineering Home Lab"
          description="Ongoing study and planned topology exercises covering routing, switching, VLAN segmentation, and defensive monitoring."
        />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
          <EmptyStateCard
            title="Lab Exercises &amp; Topologies"
            status="ongoing-study"
            description="Home lab exercises and Cisco Packet Tracer topologies are in active preparation. All published topologies will use sanitized RFC 5737 / lab-only addressing."
          />
          <NetworkTopologyIllustration />
        </div>
      </PageContainer>
    </SiteLayout>
  );
}
