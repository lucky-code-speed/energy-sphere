import { journeySteps } from "@/data/home";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn, capitalize } from "@/lib/utils";

const segmentStyle = {
  upstream: { dot: "bg-flame-500", badge: "bg-orange-100 text-orange-800" },
  midstream: { dot: "bg-teal-500", badge: "bg-teal-100 text-teal-800" },
  downstream: { dot: "bg-sky-500", badge: "bg-sky-100 text-sky-800" },
} as const;

export function JourneyOfABarrel() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="scroll-mt-20 bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          id="journey-title"
          eyebrow="Journey of a Barrel"
          title="Seven steps from rock to customer"
          description="Every litre of fuel goes through the same chain. Each step has its own equipment, risks and business model."
          align="center"
        />

        <ol className="relative mx-auto max-w-5xl">
          {/* Vertical timeline line */}
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-5 top-0 w-0.5 bg-linear-to-b from-flame-500 via-teal-500 to-sky-500 md:left-1/2 md:-translate-x-1/2"
          />
          {journeySteps.map((s, i) => {
            const style = segmentStyle[s.segment];
            const right = i % 2 === 1;
            return (
              <li key={s.step} className="relative mb-10 pl-16 md:mb-14 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-5 top-6 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full text-sm font-bold text-white ring-4 ring-slate-50 md:left-1/2",
                    style.dot
                  )}
                >
                  {s.step}
                </span>
                <Reveal className={cn(right && "md:col-start-2")} delay={60}>
                  <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-xl font-bold text-navy-900">
                        <span className="sr-only">Step {s.step}: </span>
                        {s.title}
                      </h3>
                      <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-semibold", style.badge)}>
                        {capitalize(s.segment)}
                      </span>
                    </div>
                    <p className="mt-3 leading-relaxed text-slate-600">{s.summary}</p>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Key assets</p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {s.keyAssets.map((a) => (
                        <li key={a} className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-700">
                          {a}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 border-l-4 border-flame-500 bg-orange-50 px-3 py-2 text-sm text-slate-700">
                      <span className="font-semibold">Business insight: </span>
                      {s.insight}
                    </p>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
