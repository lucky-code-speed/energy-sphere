"use client";

import Link from "next/link";
import { useState } from "react";
import { digitalScenarios } from "@/data/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn, capitalize } from "@/lib/utils";

export function BeforeAfterDigital() {
  const [activeId, setActiveId] = useState(digitalScenarios[0].id);
  const active = digitalScenarios.find((s) => s.id === activeId) ?? digitalScenarios[0];

  return (
    <section aria-labelledby="digital-title" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          id="digital-title"
          eyebrow="Before and after digital"
          title="What changes when operations go digital"
          description="Pick a scenario to compare the traditional way of working with a data-driven one."
        />

        <div role="tablist" aria-label="Digital scenarios" className="flex flex-wrap gap-2">
          {digitalScenarios.map((s) => (
            <button
              key={s.id}
              id={"tab-" + s.id}
              type="button"
              role="tab"
              aria-selected={s.id === activeId}
              aria-controls="digital-panel"
              onClick={() => setActiveId(s.id)}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500",
                s.id === activeId ? "bg-navy-900 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              )}
            >
              {s.title}
            </button>
          ))}
        </div>

        <div
          id="digital-panel"
          role="tabpanel"
          aria-labelledby={"tab-" + active.id}
          className="mt-8 grid gap-6 md:grid-cols-2"
        >
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Before</p>
            <h3 className="mt-2 text-2xl font-bold text-slate-700">Reactive and manual</h3>
            <ul className="mt-6 space-y-4">
              {active.before.map((item) => (
                <li key={item} className="flex gap-3 text-slate-600">
                  <span aria-hidden="true" className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-300 text-xs font-bold text-white">
                    &times;
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-navy-900 p-8 text-white shadow-xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-flame-400">After</p>
            <h3 className="mt-2 text-2xl font-bold">Predictive and connected</h3>
            <ul className="mt-6 space-y-4">
              {active.after.map((item) => (
                <li key={item} className="flex gap-3 text-slate-200">
                  <span aria-hidden="true" className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-500 text-xs font-bold text-navy-950">
                    &#10003;
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href={"/solutions/" + active.solutionSlug}
              className="mt-8 inline-block text-sm font-semibold text-teal-300 hover:underline"
            >
              See the related solution ({capitalize(active.segment)}) &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
