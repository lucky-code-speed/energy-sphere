/**
 * Simplified atmospheric distillation column with product draw-offs.
 * Boiling ranges are approximate and vary between refineries.
 */
const COL_X = 330;
const COL_W = 110;
const COL_TOP = 30;
const COL_BOTTOM = 470;

const drawOffs = [
  { y: 55, product: "Refinery gas and LPG", range: "below ~30 °C", use: "Refinery fuel, cooking gas, petrochemicals", color: "#38bdf8" },
  { y: 135, product: "Naphtha", range: "~30–180 °C", use: "Gasoline blending, petrochemical feedstock", color: "#22d3ee" },
  { y: 215, product: "Kerosene / jet fuel", range: "~150–270 °C", use: "Aircraft fuel, heating", color: "#facc15" },
  { y: 295, product: "Diesel / gas oil", range: "~200–350 °C", use: "Trucks, trains, machinery, ships", color: "#fb923c" },
  { y: 445, product: "Atmospheric residue", range: "above ~350 °C", use: "To vacuum unit, fuel oil, asphalt", color: "#7c2d12" },
];

export function DistillationColumnDiagram() {
  return (
    <div className="overflow-x-auto">
      <svg viewBox="0 0 860 500" role="img" aria-labelledby="cdu-title" className="h-auto w-full min-w-[680px]">
        <title id="cdu-title">
          Distillation column: crude is heated in a furnace and separated into gas, naphtha, kerosene, diesel and residue by
          boiling point
        </title>
        <defs>
          <linearGradient id="cdu-heat" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#bae6fd" />
            <stop offset="55%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#f87171" />
          </linearGradient>
        </defs>

        {/* Crude feed and furnace */}
        <text x="10" y="372" fontSize="13" fontWeight="700" fill="#0b1426">
          Crude oil
        </text>
        <text x="10" y="388" fontSize="11" fill="#475569">
          after desalting
        </text>
        <path d="M20 400 H 110" stroke="#334155" strokeWidth="4" fill="none" />
        <path d="M20 400 H 110" stroke="#f97316" strokeWidth="2" fill="none" className="es-flow" />

        <rect x="110" y="350" width="130" height="100" rx="8" fill="#1c2e50" />
        <text x="175" y="390" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">
          Furnace
        </text>
        <text x="175" y="408" textAnchor="middle" fontSize="11" fill="#fdba74">
          heats to ~350 °C
        </text>
        {[130, 155, 180, 205, 225].map((x) => (
          <path key={x} d={"M" + x + " 445 q 5 -14 0 -24"} stroke="#f97316" strokeWidth="2" fill="none" />
        ))}

        <path d={"M240 400 H " + COL_X} stroke="#334155" strokeWidth="4" fill="none" />
        <path d={"M240 400 H " + COL_X} stroke="#f97316" strokeWidth="2" fill="none" className="es-flow" />

        {/* Column body */}
        <rect x={COL_X} y={COL_TOP} width={COL_W} height={COL_BOTTOM - COL_TOP} rx="40" fill="url(#cdu-heat)" stroke="#334155" strokeWidth="3" />
        {Array.from({ length: 11 }, (_, i) => COL_TOP + 50 + i * 36).map((y) => (
          <line key={y} x1={COL_X + 8} y1={y} x2={COL_X + COL_W - 8} y2={y} stroke="#475569" strokeWidth="1.5" strokeDasharray="6 4" />
        ))}

        {/* Temperature indicator */}
        <path d={"M" + (COL_X - 22) + " 420 V 60"} stroke="#64748b" strokeWidth="2" markerEnd="url(#cdu-arrow)" fill="none" />
        <defs>
          <marker id="cdu-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#64748b" />
          </marker>
        </defs>
        <text x={COL_X - 30} y="54" textAnchor="end" fontSize="11" fill="#0369a1" fontWeight="700">
          Cooler
        </text>
        <text x={COL_X - 30} y="440" textAnchor="end" fontSize="11" fill="#b91c1c" fontWeight="700">
          Hotter
        </text>
        <text x={COL_X - 30} y="240" textAnchor="end" fontSize="11" fill="#475569">
          Vapours rise
        </text>
        <text x={COL_X - 30} y="254" textAnchor="end" fontSize="11" fill="#475569">
          and condense
        </text>

        {/* Draw-offs */}
        {drawOffs.map((d) => (
          <g key={d.product}>
            <path d={"M" + (COL_X + COL_W) + " " + d.y + " H 520"} stroke="#334155" strokeWidth="4" fill="none" />
            <path d={"M" + (COL_X + COL_W) + " " + d.y + " H 520"} stroke={d.color} strokeWidth="2" fill="none" className="es-flow" />
            <rect x="524" y={d.y - 26} width="326" height="52" rx="10" fill="#ffffff" stroke={d.color} strokeWidth="2" />
            <circle cx="542" cy={d.y} r="7" fill={d.color} />
            <text x="556" y={d.y - 6} fontSize="13" fontWeight="700" fill="#0b1426">
              {d.product}
              <tspan fontSize="11" fontWeight="500" fill="#64748b">
                {"  " + d.range}
              </tspan>
            </text>
            <text x="556" y={d.y + 13} fontSize="11" fill="#475569">
              {d.use}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
