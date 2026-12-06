import { useState } from "react";
import { Link } from "react-router-dom";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageContainer } from "@/components/common/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { EmptyStateCard } from "@/components/common/EmptyStateCard";
import { ARTICLES, ARTICLE_CATEGORIES, type ArticleCategory } from "@/content/articles";
import { validateAndFilterPublished } from "@/content/publishing";
import { cn } from "@/lib/utils";

const PUBLISHED_ARTICLES = validateAndFilterPublished(ARTICLES);

export default function Articles() {
  const [category, setCategory] = useState<"all" | ArticleCategory>("all");

  const visible =
    category === "all"
      ? PUBLISHED_ARTICLES
      : PUBLISHED_ARTICLES.filter((a) => a.category === category);

  return (
    <SiteLayout>
      <PageContainer>
        <SectionHeading
          as="h1"
          eyebrow="Writing"
          title="Technical Articles"
          description="Technical writeups on network engineering, defensive cybersecurity, artificial intelligence, and secure software engineering."
        />

        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter articles by category">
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
          {ARTICLE_CATEGORIES.map((cat) => (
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

        {visible.length === 0 ? (
          <EmptyStateCard
            title="Articles in Preparation"
            status="planned"
            description="No technical articles have been published yet. New writeups will appear here once authored and reviewed."
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {visible.map((article) => (
              <article
                key={article.id}
                className="rounded-xl border border-[#263344] bg-[#101925] p-6"
              >
                <span className="font-mono text-xs text-[#38BDF8]">{article.category}</span>
                <h2 className="mt-2 text-lg font-semibold text-[#E2E8F0]">{article.title}</h2>
                <p className="mt-2 text-sm text-[#94A3B8]">{article.summary}</p>
                <Link
                  to={`/articles/${article.slug}`}
                  className="mt-4 inline-flex text-sm font-medium text-[#38BDF8] hover:underline"
                >
                  Read Article →
                </Link>
              </article>
            ))}
          </div>
        )}
      </PageContainer>
    </SiteLayout>
  );
}
