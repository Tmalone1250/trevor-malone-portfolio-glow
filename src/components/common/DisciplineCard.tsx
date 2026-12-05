import type { DisciplineItem } from "@/content/types";
import { StatusBadge } from "./StatusBadge";

export function DisciplineCard({ discipline }: { discipline: DisciplineItem }) {
  return (
    <div className="rounded-xl border border-[#263344] bg-[#101925] p-6">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-[#E2E8F0]">{discipline.title}</h3>
        <StatusBadge status={discipline.status} />
      </div>
      <p className="mb-4 text-sm leading-relaxed text-[#94A3B8]">{discipline.summary}</p>
      <div className="flex flex-wrap gap-1.5">
        {discipline.focusAreas.map((area) => (
          <span
            key={area}
            className="rounded-md border border-[#263344] bg-[#080D14] px-2 py-0.5 font-mono text-xs text-[#94A3B8]"
          >
            {area}
          </span>
        ))}
      </div>
    </div>
  );
}
