import { useState } from "react";
import { Link } from "react-router-dom";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageContainer } from "@/components/common/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { EmptyStateCard } from "@/components/common/EmptyStateCard";
import { NetworkTopologyIllustration } from "@/components/common/NetworkTopologyIllustration";
import { LAB_EXERCISES, LAB_CATEGORIES, type LabCategory } from "@/content/lab";
import { validateAndFilterPublished } from "@/content/publishing";
import { cn } from "@/lib/utils";

const PUBLISHED_LABS = validateAndFilterPublished(LAB_EXERCISES);

export default function Lab() {
  const [category, setCategory] = useState<"all" | LabCategory>("all");

  const visible =
    category === "all"
      ? PUBLISHED_LABS
      : PUBLISHED_LABS.filter((l) => l.category === category);

  return (
    <SiteLayout>
      <PageContainer>
        {/* Introduction & Conceptual Topology */}
        <section className="border-b border-[#263344] pb-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading
                as="h1"
                eyebrow="Infrastructure"
                title="Network Engineering Home Lab"
                description="Ongoing study and practical networking exercises covering routing, switching, VLAN segmentation, and defensive network architecture using sanitized, documentation-range addressing."
                className="mb-6"
              />
              <div className="flex flex-wrap gap-4 text-sm">
                <Link to="/research" className="text-[#38BDF8] hover:underline">
                  Research Initiatives →
                </Link>
                <Link to="/articles" className="text-[#38BDF8] hover:underline">
                  Technical Articles →
                </Link>
              </div>
            </div>
            <NetworkTopologyIllustration />
          </div>
        </section>

        {/* Learning Objectives & Categories */}
        <section className="border-b border-[#263344] py-12">
          <SectionHeading
            eyebrow="Categories"
            title="Six Technical Lab Categories"
            description="Structured around CompTIA Network+ fundamentals, Cisco Packet Tracer exercises, and Linux networking."
          />
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter labs by category">
            <button
              type="button"
              aria-pressed={category === "all"}
              onClick={() => setCategory("all")}
              className={cn(
                "rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors",
                category === "all"
                  ? "border-[#38BDF8] bg-[#38BDF8]/10 text-[#38BDF8]"
                  : "border-[#263344] bg-[#101925] text-[#94A3B8] hover:text-[#E2E8F0]"
              )}
            >
              All
            </button>
            {LAB_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={category === cat}
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors",
                  category === cat
                    ? "border-[#38BDF8] bg-[#38BDF8]/10 text-[#38BDF8]"
                    : "border-[#263344] bg-[#101925] text-[#94A3B8] hover:text-[#E2E8F0]"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Laboratory Documentation */}
        <section className="pt-12">
          <SectionHeading
            eyebrow="Documentation"
            title="Laboratory Documentation"
            description="Published lab exercises with sanitized addressing plans, validation steps, and troubleshooting notes."
          />
          {visible.length === 0 ? (
            <EmptyStateCard
              title="No Published Lab Exercises Yet"
              status="ongoing-study"
              description="Home lab exercises are in active preparation. Published writeups will use sanitized RFC 5737 / lab-only addressing and will appear here once reviewed."
            />
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {visible.map((lab) => (
                <article
                  key={lab.id}
                  className="rounded-xl border border-[#263344] bg-[#101925] p-6"
                >
                  <span className="font-mono text-xs text-[#38BDF8]">{lab.category}</span>
                  <h3 className="mt-2 text-lg font-semibold text-[#E2E8F0]">{lab.title}</h3>
                  <p className="mt-2 text-sm text-[#94A3B8]">{lab.summary}</p>
                  <Link
                    to={`/lab/${lab.slug}`}
                    className="mt-4 inline-flex text-sm font-medium text-[#38BDF8] hover:underline"
                  >
                    View Lab Documentation →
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
