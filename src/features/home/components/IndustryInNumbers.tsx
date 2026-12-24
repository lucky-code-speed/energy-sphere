import { barrelYield, industryStats } from "@/data/home";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function IndustryInNumbers() {
  const maxGallons = Math.max(...barrelYield.map((b) => b.gallons));
  const total = barrelYield.reduce((sum, b) => sum + b.gallons, 0);

  return (
    <section aria-labelledby="numbers-title" className="bg-navy-900 py-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          id="numbers-title"
          tone="dark"
          eyebrow="Industry in numbers"
          title="The scale behind everyday energy"
          description="Real figures from public sources. Select a source to read the original data."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {industryStats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="text-4xl font-extrabold text-flame-400">{s.value}</p>
                <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-teal-300">{s.unit}</p>
                <p className="mt-4 flex-1 text-slate-200">{s.label}</p>
                <a
                  href={s.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 text-xs text-slate-400 underline decoration-slate-600 underline-offset-4 hover:text-white"
                >
                  Source: {s.source}
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Products from one barrel - horizontal bar chart */}
        <Reveal className="mt-16">
          <figure className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
            <figcaption>
              <h3 className="text-xl font-bold">What one 42-gallon barrel becomes</h3>
              <p className="mt-1 text-sm text-slate-300">
                Average U.S. refinery output in 2025, about {total.toFixed(1)} gallons in total.
              </p>
            </figcaption>
            <ul className="mt-6 space-y-4">
              {barrelYield.map((b) => (
                <li key={b.product}>
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-slate-100">{b.product}</span>
                    <span className="text-slate-300">
                      {b.gallons.toFixed(1)} gal · {b.percent.toFixed(1)}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                    <div
                      className="h-full rounded-full"
                      style={{ width: (b.gallons / maxGallons) * 100 + "%", backgroundColor: b.color }}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-slate-400">
              *Other products include fuel oil, LPG, petroleum coke, asphalt, petrochemical feedstocks and lubricants.
              Percentages are of crude input and add up to more than 100% because of processing gain. Source: U.S. EIA
              refinery yield, 2025.
            </p>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
