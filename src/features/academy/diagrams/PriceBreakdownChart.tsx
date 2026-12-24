import { priceBreakdowns } from "@/data/academy";

export function PriceBreakdownChart() {
  const legend = priceBreakdowns[0].components;
  return (
    <div>
      <ul className="mb-6 flex flex-wrap gap-4 text-sm" aria-label="Legend">
        {legend.map((c) => (
          <li key={c.label} className="flex items-center gap-2 text-slate-700">
            <span aria-hidden="true" className="h-3 w-3 rounded-sm" style={{ backgroundColor: c.color }} />
            {c.label}
          </li>
        ))}
      </ul>

      <div className="space-y-8">
        {priceBreakdowns.map((b) => (
          <figure key={b.fuel}>
            <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-lg font-bold text-navy-900">{b.fuel}</span>
              <span className="text-sm text-slate-500">{b.period}</span>
            </figcaption>
            <div className="mt-2 flex h-12 overflow-hidden rounded-xl" aria-hidden="true">
              {b.components.map((c) => (
                <div
                  key={c.label}
                  className="flex items-center justify-center text-xs font-bold text-white"
                  style={{ width: c.percent + "%", backgroundColor: c.color }}
                  title={c.label + ": " + c.percent + "%"}
                >
                  {c.percent >= 8 ? c.percent + "%" : ""}
                </div>
              ))}
            </div>
            <table className="sr-only">
              <caption>
                {b.fuel} retail price components, {b.period}
              </caption>
              <tbody>
                {b.components.map((c) => (
                  <tr key={c.label}>
                    <th scope="row">{c.label}</th>
                    <td>{c.percent}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <a
              href={b.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-xs text-slate-500 underline underline-offset-4 hover:text-navy-900"
            >
              Source: {b.source}
            </a>
          </figure>
        ))}
      </div>

      <p className="mt-6 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
        The shares change every month. When crude prices are high, crude makes up more of the price. When diesel refining
        margins are wide, refining can become the largest part of the diesel price, as in this example.
      </p>
    </div>
  );
}
