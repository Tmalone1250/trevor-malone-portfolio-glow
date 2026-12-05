import { StatusBadge } from "./StatusBadge";
import type { ContentStatus } from "@/content/types";

interface EmptyStateCardProps {
  title: string;
  description: string;
  status?: ContentStatus;
}

export function EmptyStateCard({
  title,
  description,
  status = "planned",
}: EmptyStateCardProps) {
  return (
    <div className="rounded-xl border border-[#263344] bg-[#101925] p-8">
      <div className="mb-3 flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold text-[#E2E8F0]">{title}</h3>
        <StatusBadge status={status} />
      </div>
      <p className="text-sm leading-relaxed text-[#94A3B8]">{description}</p>
    </div>
  );
}
