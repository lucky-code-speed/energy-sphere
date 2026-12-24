const crudeTraits = [
  "A mixture of thousands of different hydrocarbon molecules",
  "Light or heavy (API gravity), sweet or sour (sulfur content)",
  "Contains impurities: sulfur, salts, water and metals",
  "Cannot be used directly in engines",
  "Priced against benchmarks such as Brent and WTI",
];

const products = [
  { name: "LPG and refinery gas", use: "Cooking and heating, petrochemicals, refinery fuel", color: "#38bdf8" },
  { name: "Gasoline", use: "Cars and motorcycles", color: "#f97316" },
  { name: "Jet fuel / kerosene", use: "Aircraft, heating and lighting", color: "#facc15" },
  { name: "Diesel / gas oil", use: "Trucks, buses, trains, ships, machinery, generators", color: "#14b8a6" },
  { name: "Fuel oil", use: "Ships and some industrial boilers", color: "#64748b" },
  { name: "Lubricants and waxes", use: "Engine oils, industrial lubricants, candles", color: "#a78bfa" },
  { name: "Asphalt and petroleum coke", use: "Roads and roofing; fuel and anodes for aluminium", color: "#1c1917" },
  { name: "Petrochemical feedstocks", use: "Plastics, fibres, solvents, fertilisers", color: "#ec4899" },
];

export function BeforeAfterRefining() {
  return (
    <div className="grid items-stretch gap-6 lg:grid-cols-[1fr_auto_1.4fr]">
      <div className="rounded-2xl bg-navy-900 p-6 text-white">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-flame-400">Before</p>
        <h4 className="mt-2 text-xl font-bold">Crude oil</h4>
        <ul className="mt-4 space-y-3 text-sm text-slate-200">
          {crudeTraits.map((t) => (
            <li key={t} className="flex gap-2">
              <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-flame-500" />
              {t}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center justify-center" aria-hidden="true">
        <div className="rounded-full bg-flame-500 px-4 py-2 text-sm font-bold text-navy-950">
          Refinery &rarr;
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700">After</p>
        <h4 className="mt-2 text-xl font-bold text-navy-900">Finished products</h4>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {products.map((p) => (
            <li key={p.name} className="flex gap-3 rounded-xl bg-slate-50 p-3">
              <span aria-hidden="true" className="mt-1 h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: p.color }} />
              <span>
                <span className="block text-sm font-semibold text-navy-900">{p.name}</span>
                <span className="block text-xs text-slate-600">{p.use}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
