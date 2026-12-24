import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { validateSafeImageUrl, validateSafeLinkUrl } from "@/lib/urlValidation";

export function SafeMarkdown({ content, sectionContent = false }: { content: string; sectionContent?: boolean }) {
  return (
    <div className={sectionContent ? "min-w-0 max-w-full break-words" : "max-w-3xl"}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        urlTransform={(url, key) => {
          if (key === "src") {
            return validateSafeImageUrl(url) ?? "";
          }
          return validateSafeLinkUrl(url) ?? "";
        }}
        components={{
          h1: ({ children }) => sectionContent ? (
            <h3 className="mt-6 mb-2 text-lg font-semibold text-[#E2E8F0]">{children}</h3>
          ) : (
            <h1 className="mt-8 mb-4 text-2xl font-bold text-[#E2E8F0]">{children}</h1>
          ),
          h2: ({ children }) => sectionContent ? (
            <h3 className="mt-6 mb-2 text-lg font-semibold text-[#E2E8F0]">{children}</h3>
          ) : (
            <h2 className="mt-8 mb-3 text-xl font-bold text-[#E2E8F0]">{children}</h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-6 mb-2 text-lg font-semibold text-[#E2E8F0]">{children}</h3>
          ),
          h4: ({ children }) => (
            <h4 className="mt-5 mb-2 text-base font-semibold text-[#E2E8F0]">{children}</h4>
          ),
          p: ({ children }) => (
            <p className="my-3 text-sm leading-relaxed text-[#94A3B8]">{children}</p>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-[#E2E8F0]">{children}</strong>
          ),
          blockquote: ({ children }) => (
            <blockquote className="my-4 border-l-2 border-[#38BDF8] pl-4 text-sm italic text-[#94A3B8]">
              {children}
            </blockquote>
          ),
          ul: ({ children }) => (
            <ul className="my-3 list-disc space-y-1.5 pl-5 text-sm text-[#94A3B8]">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="my-3 list-decimal space-y-1.5 pl-5 text-sm text-[#94A3B8]">{children}</ol>
          ),
          li: ({ children }) => <li>{children}</li>,
          pre: ({ children }) => (
            <pre className="my-4 overflow-x-auto rounded-lg border border-[#263344] bg-[#080D14] p-4 font-mono text-xs text-[#E2E8F0] [&_code]:border-0 [&_code]:bg-transparent [&_code]:p-0">
              {children}
            </pre>
          ),
          code: ({ className, children }) => {
            const isBlock = Boolean(className);
            if (isBlock) {
              return <code className={className}>{children}</code>;
            }
            return (
              <code className="rounded border border-[#263344] bg-[#080D14] px-1.5 py-0.5 font-mono text-xs text-[#E2E8F0]">
                {children}
              </code>
            );
          },
          table: ({ children }) => (
            <div className="my-4 overflow-x-auto">
              <table className="w-full border-collapse border border-[#263344] text-left text-xs">
                {children}
              </table>
            </div>
          ),
          thead: ({ children }) => (
            <thead>
              {children}
            </thead>
          ),
          tr: ({ children }) => <tr className="even:bg-[#101925]/40">{children}</tr>,
          th: ({ children }) => (
            <th className="border border-[#263344] bg-[#101925] px-3 py-2 font-semibold text-[#E2E8F0]">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border border-[#263344] px-3 py-2 text-[#94A3B8]">{children}</td>
          ),
          a: ({ href, children }) => {
            const safeHref = validateSafeLinkUrl(href);
            if (!safeHref) {
              return <span>{children}</span>;
            }
            const external = /^https:/i.test(safeHref);
            return (
              <a
                href={safeHref}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="text-[#38BDF8] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                {children}
              </a>
            );
          },
          img: ({ src, alt }) => {
            const safeSrc = validateSafeImageUrl(src);
            if (!safeSrc) {
              return <span>{`[blocked-image: ${alt ?? "image"}]`}</span>;
            }
            return (
              <img
                src={safeSrc}
                alt={alt ?? ""}
                className="my-4 h-auto max-w-full rounded-lg border border-[#263344]"
              />
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
