/**
 * Simplified cross-section of a producing oil well. Not to scale.
 */
const CX = 170; // well centre line
const SURFACE = 90;

const layers = [
  { y: 90, h: 50, fill: "#d6c3a3", label: "Soil and shallow sediments", dark: false },
  { y: 140, h: 70, fill: "#e9d8a6", label: "Shallow freshwater aquifer", dark: false },
  { y: 210, h: 100, fill: "#a8a29e", label: "Shale and other rock layers", dark: false },
  { y: 310, h: 34, fill: "#57534e", label: "Cap rock (impermeable seal)", dark: true },
  { y: 344, h: 30, fill: "#bae6fd", label: "Gas cap", dark: false },
  { y: 374, h: 46, fill: "#7c2d12", label: "Oil zone (oil in rock pores)", dark: true },
  { y: 420, h: 34, fill: "#60a5fa", label: "Water zone", dark: true },
  { y: 454, h: 26, fill: "#a8a29e", label: "", dark: false },
];

// Concentric casings: half-width and setting depth
const casings = [
  { hw: 46, bottom: 140, label: "Conductor casing", labelY: 120 },
  { hw: 36, bottom: 230, label: "Surface casing: seals off the aquifer", labelY: 178 },
  { hw: 27, bottom: 320, label: "Intermediate casing", labelY: 262 },
  { hw: 18, bottom: 425, label: "Production casing, cemented in place", labelY: 300 },
];

/** Text label with a white background box so it stays readable over rock layers. */
function Label({ x, y, text }: { x: number; y: number; text: string }) {
  const width = text.length * 6.9 + 14;
  return (
    <g>
      <rect x={x - 6} y={y - 13} width={width} height="19" rx="4" fill="#ffffff" fillOpacity="0.92" />
      <text x={x} y={y} fontSize="12" fontWeight="600" fill="#0b1426">
        {text}
      </text>
    </g>
  );
}

export function WellCrossSectionDiagram() {
  return (
    <div className="overflow-x-auto">
      <svg viewBox="0 0 800 480" role="img" aria-labelledby="well-title" className="h-auto w-full min-w-[640px]">
        <title id="well-title">
          Cross-section of an oil well showing casing strings, production tubing, cap rock, gas cap, oil zone and water zone
        </title>

        {/* Sky */}
        <rect x="0" y="0" width="800" height={SURFACE} fill="#e0f2fe" />

        {/* Rock layers */}
        {layers.map((l) => (
          <g key={l.y}>
            <rect x="0" y={l.y} width="800" height={l.h} fill={l.fill} />
            {l.label && (
              <text
                x="790"
                y={l.y + l.h / 2 + 4}
                textAnchor="end"
                fontSize="12"
                fontWeight="600"
                fill={l.dark ? "#ffffff" : "#1c1917"}
              >
                {l.label}
              </text>
            )}
          </g>
        ))}

        {/* Casings: drawn outer to inner */}
        {casings.map((c) => (
          <rect
            key={c.hw}
            x={CX - c.hw}
            y={SURFACE}
            width={c.hw * 2}
            height={c.bottom - SURFACE}
            fill="#e2e8f0"
            stroke="#334155"
            strokeWidth="2.5"
          />
        ))}

        {/* Production tubing */}
        <rect x={CX - 6} y={SURFACE - 10} width="12" height={395 - SURFACE + 10} fill="#0b1426" />

        {/* Perforations into the oil zone */}
        {[384, 396, 408].map((y) => (
          <g key={y}>
            <line x1={CX - 18} y1={y} x2={CX - 34} y2={y} stroke="#0b1426" strokeWidth="3" />
            <line x1={CX + 18} y1={y} x2={CX + 34} y2={y} stroke="#0b1426" strokeWidth="3" />
          </g>
        ))}

        {/* Oil flowing in and up */}
        <path d={"M" + (CX - 70) + " 397 H " + (CX - 8)} stroke="#f97316" strokeWidth="3" fill="none" className="es-flow" />
        <path d={"M" + (CX + 70) + " 397 H " + (CX + 8)} stroke="#f97316" strokeWidth="3" fill="none" className="es-flow" />
        <path d={"M" + CX + " 395 V 40"} stroke="#f97316" strokeWidth="3" fill="none" className="es-flow" />

        {/* Wellhead and Christmas tree */}
        <rect x={CX - 22} y={SURFACE - 22} width="44" height="22" fill="#475569" />
        <rect x={CX - 10} y={40} width="20" height="30" fill="#ef4444" />
        <rect x={CX - 30} y={50} width="60" height="10" fill="#ef4444" />
        <path d={"M" + (CX + 30) + " 55 H 330"} stroke="#334155" strokeWidth="5" fill="none" />
        <text x="336" y="59" fontSize="12" fill="#0b1426">
          Flowline to separator
        </text>

        {/* Leader labels for well components */}
        <g fontSize="12" fill="#0b1426" fontWeight="600">
          <line x1={CX + 22} y1="30" x2="260" y2="30" stroke="#0b1426" />
          <line x1={CX + 10} y1="45" x2={CX + 22} y2="30" stroke="#0b1426" />
          <Label x={266} y={34} text="Christmas tree: valves that control flow" />

          {casings.map((c) => (
            <g key={c.label}>
              <line x1={CX + c.hw} y1={c.labelY} x2="290" y2={c.labelY} stroke="#0b1426" />
              <circle cx={CX + c.hw} cy={c.labelY} r="3" fill="#0b1426" />
              <Label x={296} y={c.labelY + 4} text={c.label} />
            </g>
          ))}

          <line x1={CX + 6} y1="345" x2="290" y2="345" stroke="#0b1426" />
          <circle cx={CX + 6} cy="345" r="3" fill="#0b1426" />
          <Label x={296} y={349} text="Production tubing carries oil up" />

          <line x1={CX + 34} y1="408" x2="290" y2="440" stroke="#ffffff" strokeWidth="1.5" />
          <Label x={296} y={444} text="Perforations let oil into the well" />
        </g>

        <text x="10" y="472" fontSize="11" fill="#1c1917" fontStyle="italic">
          Simplified, not to scale
        </text>
      </svg>
    </div>
  );
}
