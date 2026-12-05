import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-10 max-w-3xl", className)}>
      {eyebrow && (
        <p className="mb-2 font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-[#E2E8F0] sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-[#94A3B8]">
          {description}
        </p>
      )}
    </div>
  );
}
