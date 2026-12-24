/**
 * Animated SVG of the Oil and Gas value chain.
 * Pure SVG + CSS animation (see .es-flow / .es-pulse in globals.css).
 */
const nodes = [
  { x: 40, y: 60, label: "Reservoir", sub: "Upstream", color: "#f97316" },
  { x: 150, y: 150, label: "Pipeline", sub: "Midstream", color: "#14b8a6" },
  { x: 260, y: 60, label: "Refinery", sub: "Downstream", color: "#38bdf8" },
  { x: 360, y: 150, label: "Market", sub: "Customers", color: "#fbbf24" },
];

export function ValueChainFlow() {
  return (
    <figure className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-md">
      <svg viewBox="0 0 400 210" role="img" aria-labelledby="vc-title" className="h-auto w-full">
        <title id="vc-title">Value chain: reservoir to pipeline to refinery to market</title>
        {nodes.slice(0, -1).map((n, i) => {
          const next = nodes[i + 1];
          const midX = (n.x + next.x) / 2;
          return (
            <path
              key={n.label}
              d={"M" + n.x + " " + n.y + " C " + midX + " " + n.y + ", " + midX + " " + next.y + ", " + next.x + " " + next.y}
              fill="none"
              stroke="rgba(255,255,255,0.55)"
              strokeWidth="2"
              className="es-flow"
            />
          );
        })}
        {nodes.map((n) => (
          <g key={n.label}>
            <circle cx={n.x} cy={n.y} r="14" fill={n.color} className="es-pulse" />
            <circle cx={n.x} cy={n.y} r="10" fill={n.color} />
            <text x={n.x} y={n.y + 32} textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="600">
              {n.label}
            </text>
            <text x={n.x} y={n.y + 47} textAnchor="middle" fill="#cbd5e1" fontSize="10">
              {n.sub}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="mt-2 text-center text-xs text-slate-300">From reservoir to customer: one connected system</figcaption>
    </figure>
  );
}
