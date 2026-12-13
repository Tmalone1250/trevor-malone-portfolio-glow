import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageContainer } from "@/components/common/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { EmptyStateCard } from "@/components/common/EmptyStateCard";
import { NetworkTopologyIllustration } from "@/components/common/NetworkTopologyIllustration";
import { Pagination } from "@/components/common/Pagination";
import { parsePageParam } from "@/lib/pagination";
import { LAB_CATEGORIES, type LabCategory, type LabExercise } from "@/content/lab";
import { getPublishedLabsPage } from "@/services/contentRepository";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 6;

export default function Lab() {
  const [category, setCategory] = useState<"all" | LabCategory>("all");
  const [searchParams, setSearchParams] = useSearchParams();
  const [items, setItems] = useState<LabExercise[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const rawPage = searchParams.get("page");
  const requestedPage = parsePageParam(rawPage, Math.max(1, Math.ceil(totalCount / PAGE_SIZE) || 1));

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    getPublishedLabsPage({
      page: requestedPage,
      pageSize: PAGE_SIZE,
      category,
    })
      .then((res) => {
        if (cancelled) return;
        setItems(res.items);
        setTotalCount(res.totalCount);
      })
      .catch(() => {
        if (cancelled) return;
        setItems([]);
        setTotalCount(0);
        setError("Unable to load lab documentation right now.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [requestedPage, category]);

  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
  const currentPage = parsePageParam(rawPage, totalPages);

  function handleCategoryChange(nextCategory: "all" | LabCategory) {
    setCategory(nextCategory);
    if (searchParams.has("page")) {
      const next = new URLSearchParams(searchParams);
      next.delete("page");
      setSearchParams(next);
    }
  }

  function handlePageChange(page: number) {
    const clamped = Math.min(Math.max(1, page), totalPages);
    const next = new URLSearchParams(searchParams);
    if (clamped === 1) {
      next.delete("page");
    } else {
      next.set("page", String(clamped));
    }
    setSearchParams(next);
  }

  return (
    <SiteLayout>
      <PageContainer>
        {/* Introduction & Conceptual Topology */}
        <section className="border-b border-[#263344] pb-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="mb-6 max-w-3xl">
                <p className="mb-2 font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
                  Infrastructure
                </p>
                <h1 className="text-3xl font-bold tracking-tight text-[#E2E8F0] sm:text-4xl">
                  Network Engineering Home Lab
                </h1>
                <p className="mt-3 text-base leading-relaxed text-[#94A3B8]">
                  Ongoing study and practical networking exercises covering routing, switching, VLAN segmentation, and defensive network architecture using sanitized, documentation-range addressing.
                </p>
              </div>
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
              onClick={() => handleCategoryChange("all")}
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
                onClick={() => handleCategoryChange(cat)}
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
          {loading ? (
            <div className="rounded-xl border border-[#263344] bg-[#101925] p-8 text-sm text-[#94A3B8]">
              Loading lab documentation...
            </div>
          ) : error ? (
            <EmptyStateCard
              title="Documentation Unavailable"
              status="planned"
              description={error}
            />
          ) : items.length === 0 ? (
            <EmptyStateCard
              title="No Published Lab Exercises Yet"
              status="ongoing-study"
              description="Home lab exercises are in active preparation. Published writeups will use sanitized RFC 5737 / lab-only addressing and will appear here once reviewed."
            />
          ) : (
            <>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {items.map((lab) => (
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
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </section>
      </PageContainer>
    </SiteLayout>
  );
}
