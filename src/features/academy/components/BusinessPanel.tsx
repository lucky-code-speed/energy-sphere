import type { BusinessView } from "@/types/academy";

export function BusinessPanel({ business }: { business: BusinessView }) {
  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-linear-to-r from-navy-900 to-teal-900 p-8 text-white">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-flame-400">How the money is made</p>
        <p className="mt-3 text-lg leading-relaxed text-slate-100">{business.model}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
          <h4 className="font-bold text-emerald-900">Revenue drivers</h4>
          <ul className="mt-3 space-y-2 text-sm text-emerald-950">
            {business.revenueDrivers.map((d) => (
              <li key={d} className="flex gap-2">
                <span aria-hidden="true">+</span>
                {d}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-orange-200 bg-orange-50 p-6">
          <h4 className="font-bold text-orange-900">Cost drivers</h4>
          <ul className="mt-3 space-y-2 text-sm text-orange-950">
            {business.costDrivers.map((d) => (
              <li key={d} className="flex gap-2">
                <span aria-hidden="true">&minus;</span>
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div>
        <h4 className="text-lg font-bold text-navy-900">Key performance indicators</h4>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {business.kpis.map((k) => (
            <div key={k.name} className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="font-bold text-navy-900">{k.name}</p>
              <p className="mt-2 text-sm text-slate-600">{k.definition}</p>
              <p className="mt-3 border-t border-slate-100 pt-3 text-xs text-teal-800">
                <span className="font-semibold">Why it matters: </span>
                {k.whyItMatters}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
