import { assets } from "@/data/assets";
import { production } from "@/data/production";

/** Scrolling strip of simulated operational figures under the hero. */
export function KpiTicker() {
  const latest = production[production.length - 1];
  const operational = assets.filter((a) => a.status === "operational").length;
  const maintenance = assets.filter((a) => a.status === "maintenance").length;
  const offline = assets.filter((a) => a.status === "offline").length;

  const items = [
    "Oil production " + latest.oilBblPerDay.toLocaleString("en-US") + " bbl/d",
    "Gas production " + latest.gasMMscfPerDay.toFixed(1) + " MMscf/d",
    "Assets operational " + operational + "/" + assets.length,
    "Under maintenance " + maintenance,
    "Offline " + offline,
    "Segments monitored 3",
  ];
  // Duplicate the list so the marquee loops seamlessly
  const loop = [...items, ...items];

  return (
    <div className="border-y border-white/10 bg-navy-950/80 text-sm text-slate-200">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 sm:px-6">
        <span className="shrink-0 rounded bg-flame-500 px-2 py-0.5 text-xs font-bold uppercase text-navy-950">
          Simulated live
        </span>
        <div className="relative flex-1 overflow-hidden py-3" aria-label="Simulated operational figures">
          <ul className="es-marquee gap-10 whitespace-nowrap">
            {loop.map((item, i) => (
              <li key={i} aria-hidden={i >= items.length ? true : undefined} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-400" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
