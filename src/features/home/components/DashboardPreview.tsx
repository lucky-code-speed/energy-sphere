import Link from "next/link";
import { assets } from "@/data/assets";
import { production } from "@/data/production";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Builds an SVG polyline "points" string for a small trend chart. */
function toPoints(values: number[], width: number, height: number, pad = 6) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  return values
    .map((v, i) => {
      const x = pad + (i * (width - pad * 2)) / Math.max(values.length - 1, 1);
      const y = height - pad - ((v - min) / range) * (height - pad * 2);
      return x.toFixed(1) + "," + y.toFixed(1);
    })
    .join(" ");
}

export function DashboardPreview() {
  const total = assets.length;
  const counts = {
    operational: assets.filter((a) => a.status === "operational").length,
    maintenance: assets.filter((a) => a.status === "maintenance").length,
    offline: assets.filter((a) => a.status === "offline").length,
  };
  const availability = ((counts.operational / total) * 100).toFixed(0);
  const oil = production.map((p) => p.oilBblPerDay);
  const latest = production[production.length - 1];

  const kpis = [
    { label: "Asset availability (status-based)", value: availability + "%", tone: "text-teal-300" },
    { label: "Oil production", value: latest.oilBblPerDay.toLocaleString("en-US") + " bbl/d", tone: "text-flame-400" },
    { label: "Gas production", value: latest.gasMMscfPerDay.toFixed(1) + " MMscf/d", tone: "text-sky-300" },
    { label: "Assets needing attention", value: String(counts.maintenance + counts.offline), tone: "text-amber-300" },
  ];

  const bars = [
    { label: "Operational", value: counts.operational, color: "#14b8a6" },
    { label: "Maintenance", value: counts.maintenance, color: "#f97316" },
    { label: "Offline", value: counts.offline, color: "#ef4444" },
  ];

  return (
    <section aria-labelledby="dashboard-title" className="bg-navy-950 py-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          id="dashboard-title"
          tone="dark"
          eyebrow="Operations preview"
          title="A control-room view of the value chain"
          description="A preview of the operations dashboard coming in v2.0, built on the same simulated data as the Asset Explorer."
        />

        <Reveal>
          <div className="rounded-3xl border border-white/10 bg-navy-900 p-6 shadow-2xl sm:p-8">
            <div className="flex items-center gap-2 border-b border-white/10 pb-4">
              <span className="h-3 w-3 rounded-full bg-red-400" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-amber-400" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" aria-hidden="true" />
              <span className="ml-3 text-xs text-slate-400">energysphere / operations · simulated data</span>
            </div>

            <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {kpis.map((k) => (
                <div key={k.label} className="rounded-2xl bg-white/5 p-5">
                  <dt className="text-xs text-slate-400">{k.label}</dt>
                  <dd className={"mt-2 text-2xl font-bold " + k.tone}>{k.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <figure className="rounded-2xl bg-white/5 p-5">
                <figcaption className="text-sm font-semibold">Oil production, last 7 days (bbl/d)</figcaption>
                <svg viewBox="0 0 300 100" role="img" aria-label="Oil production trend over the last 7 days" className="mt-4 h-32 w-full">
                  <polyline points={toPoints(oil, 300, 100)} fill="none" stroke="#f97316" strokeWidth="3" strokeLinejoin="round" />
                </svg>
                <table className="sr-only">
                  <caption>Daily oil production</caption>
                  <tbody>
                    {production.map((p) => (
                      <tr key={p.date}>
                        <th scope="row">{p.date}</th>
                        <td>{p.oilBblPerDay} bbl/d</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </figure>

              <figure className="rounded-2xl bg-white/5 p-5">
                <figcaption className="text-sm font-semibold">Asset status ({total} assets)</figcaption>
                <ul className="mt-5 space-y-4">
                  {bars.map((b) => (
                    <li key={b.label}>
                      <div className="flex justify-between text-sm text-slate-300">
                        <span>{b.label}</span>
                        <span>{b.value}</span>
                      </div>
                      <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                        <div className="h-full rounded-full" style={{ width: (b.value / total) * 100 + "%", backgroundColor: b.color }} />
                      </div>
                    </li>
                  ))}
                </ul>
              </figure>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/assets" className="rounded-full bg-flame-500 px-6 py-3 font-semibold text-navy-950 hover:bg-flame-400">
            Explore the assets
          </Link>
          <Link href="/dashboard" className="rounded-full px-6 py-3 font-semibold ring-1 ring-white/30 hover:bg-white/10">
            Full dashboard (v2.0)
          </Link>
        </div>
      </div>
    </section>
  );
}
