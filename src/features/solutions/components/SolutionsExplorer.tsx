"use client";

import { useState } from "react";
import type { DigitalSolution } from "@/types/solution";
import type { IndustrySegment } from "@/types/asset";
import { SolutionCard } from "./SolutionCard";

const options: Array<IndustrySegment | "all"> = ["all", "upstream", "midstream", "downstream"];

export function SolutionsExplorer({ solutions }: { solutions: DigitalSolution[] }) {
  const [segment, setSegment] = useState<IndustrySegment | "all">("all");
  const visible = segment === "all" ? solutions : solutions.filter((s) => s.segments.includes(segment));

  return (
    <div>
      <div role="group" aria-label="Filter by industry segment" className="mb-6 flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={segment === o}
            onClick={() => setSegment(o)}
            className={
              "rounded-full px-4 py-2 text-sm font-medium capitalize " +
              (segment === o ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200")
            }
          >
            {o === "all" ? "All segments" : o}
          </button>
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((s) => (
          <SolutionCard key={s.slug} solution={s} />
        ))}
      </div>
    </div>
  );
}
