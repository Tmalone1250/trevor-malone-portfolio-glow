import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageContainer } from "@/components/common/PageContainer";
import { SafeMarkdown } from "@/components/common/SafeMarkdown";
import { ARTICLES } from "@/content/articles";
import { validateAndFilterPublished } from "@/content/publishing";
import NotFound from "./NotFound";

const PUBLISHED_ARTICLES = validateAndFilterPublished(ARTICLES);

export default function ArticleDetail() {
  const { slug } = useParams<{ slug: string }>();
  const article = PUBLISHED_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return <NotFound />;
  }

  return (
    <SiteLayout>
      <PageContainer>
        <nav aria-label="Breadcrumb" className="mb-6 font-mono text-xs text-[#94A3B8]">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link to="/" className="hover:text-[#38BDF8]">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to="/articles" className="hover:text-[#38BDF8]">Articles</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-[#E2E8F0]" aria-current="page">{article.title}</li>
          </ol>
        </nav>

        <article>
          <header className="border-b border-[#263344] pb-6 mb-8">
            <p className="font-mono text-xs text-[#38BDF8]">{article.category}</p>
            <h1 className="mt-2 text-3xl font-bold text-[#E2E8F0]">{article.title}</h1>
            <p className="mt-3 text-base text-[#94A3B8]">{article.summary}</p>
          </header>
          <SafeMarkdown content={article.bodyMarkdown} />
        </article>

        <div className="mt-10 border-t border-[#263344] pt-6">
          <Link
            to="/articles"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#38BDF8] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Articles
          </Link>
        </div>
      </PageContainer>
    </SiteLayout>
  );
}
