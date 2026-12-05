import type { ContentStatus } from "@/content/types";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<ContentStatus, { label: string; className: string }> = {
  completed: {
    label: "Completed",
    className: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  },
  active: {
    label: "Active",
    className: "border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#38BDF8]",
  },
  "ongoing-study": {
    label: "Ongoing Study",
    className: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  },
  planned: {
    label: "Planned",
    className: "border-[#263344] bg-[#101925] text-[#94A3B8]",
  },
  proposed: {
    label: "Proposed",
    className: "border-[#263344] bg-[#101925] text-[#94A3B8]",
  },
};

export function StatusBadge({ status, className }: { status: ContentStatus; className?: string }) {
  const cfg = STATUS_STYLES[status];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2.5 py-0.5 font-mono text-xs font-medium",
        cfg.className,
        className
      )}
    >
      {cfg.label}
    </span>
  );
}
