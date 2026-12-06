import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  as = "h2",
  className,
}: SectionHeadingProps) {
  const HeadingTag = as;
  return (
    <div className={cn("mb-10 max-w-3xl", className)}>
      {eyebrow && (
        <p className="mb-2 font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
          {eyebrow}
        </p>
      )}
      <HeadingTag
        className={cn(
          "font-bold tracking-tight text-[#E2E8F0]",
          as === "h1" ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"
        )}
      >
        {title}
      </HeadingTag>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-[#94A3B8]">
          {description}
        </p>
      )}
    </div>
  );
}
