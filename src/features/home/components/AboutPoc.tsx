import Link from "next/link";
import { roadmap } from "@/data/home";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const stack = ["Next.js App Router", "React", "TypeScript", "Tailwind CSS", "Server Components", "Accessible UI (WCAG 2.2 AA target)"];

const pillars = [
  {
    title: "Industry knowledge",
    text: "Accurate explanations of how Oil and Gas works, with sourced statistics and correct engineering units.",
  },
  {
    title: "Engineering quality",
    text: "Typed domain models, a feature-based structure, reusable components and portable business logic.",
  },
  {
    title: "Business thinking",
    text: "Every feature connects to an operational problem: downtime, integrity, efficiency or supply.",
  },
];

const statusStyle = {
  done: "bg-emerald-500 text-white",
  current: "bg-flame-500 text-navy-950",
  planned: "bg-slate-200 text-slate-600",
} as const;

export function AboutPoc() {
  return (
    <section aria-labelledby="about-poc-title" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          id="about-poc-title"
          eyebrow="About this proof of concept"
          title="Built to show what a modern team can deliver"
          description="EnergySphere combines domain knowledge, front-end engineering and business focus in one product."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <div className="h-full rounded-2xl border border-slate-200 p-6">
                <p className="text-sm font-bold text-flame-500">0{i + 1}</p>
                <h3 className="mt-2 text-lg font-bold text-navy-900">{p.title}</h3>
                <p className="mt-2 text-slate-600">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Technology stack</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {stack.map((s) => (
              <li key={s} className="rounded-full bg-navy-900 px-4 py-1.5 text-sm text-white">
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Roadmap</h3>
          <ol className="mt-4 grid gap-4 md:grid-cols-5">
            {roadmap.map((r) => (
              <li
                key={r.version}
                aria-current={r.status === "current" ? "step" : undefined}
                className={cn(
                  "rounded-2xl border p-5",
                  r.status === "current" ? "border-flame-500 shadow-lg shadow-orange-500/10" : "border-slate-200"
                )}
              >
                <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-bold", statusStyle[r.status])}>
                  {r.version}
                </span>
                <p className="mt-3 font-semibold text-navy-900">{r.name}</p>
                <p className="mt-1 text-sm text-slate-600">{r.summary}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl bg-linear-to-r from-navy-900 to-teal-900 p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="text-2xl font-bold">Ready to go deeper?</p>
            <p className="mt-1 text-slate-300">Explore each segment, or go straight to the equipment data.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/industry" className="rounded-full bg-flame-500 px-6 py-3 font-semibold text-navy-950 hover:bg-flame-400">
              Industry Explorer
            </Link>
            <Link href="/about" className="rounded-full px-6 py-3 font-semibold ring-1 ring-white/40 hover:bg-white/10">
              About the project
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
