/**
 * Generic, reusable flow diagram rendered as SVG.
 * Nodes are rounded boxes; edges are animated connectors with arrowheads.
 */
export type NodeTone = "flame" | "teal" | "sky" | "navy" | "amber";

export interface FlowNode {
  id: string;
  x: number; // centre x
  y: number; // centre y
  label: string;
  sub?: string;
  tone: NodeTone;
}

export interface FlowEdge {
  from: string;
  to: string;
}

export interface FlowLane {
  label: string;
  x: number;
  y: number;
}

interface FlowDiagramProps {
  id: string;
  title: string;
  width: number;
  height: number;
  nodes: FlowNode[];
  edges: FlowEdge[];
  lanes?: FlowLane[];
}

const NODE_W = 140;
const NODE_H = 54;

const tones: Record<NodeTone, { fill: string; stroke: string }> = {
  flame: { fill: "#fff7ed", stroke: "#f97316" },
  teal: { fill: "#f0fdfa", stroke: "#14b8a6" },
  sky: { fill: "#f0f9ff", stroke: "#0ea5e9" },
  navy: { fill: "#f1f5f9", stroke: "#1c2e50" },
  amber: { fill: "#fffbeb", stroke: "#f59e0b" },
};

function edgePath(a: FlowNode, b: FlowNode): string {
  // Vertical connection when nodes share (almost) the same x
  if (Math.abs(a.x - b.x) < 4) {
    const down = b.y > a.y;
    const y1 = a.y + (down ? NODE_H / 2 : -NODE_H / 2);
    const y2 = b.y + (down ? -NODE_H / 2 - 4 : NODE_H / 2 + 4);
    return "M" + a.x + " " + y1 + " V " + y2;
  }
  const x1 = a.x + NODE_W / 2;
  const x2 = b.x - NODE_W / 2 - 4;
  if (Math.abs(a.y - b.y) < 4) {
    return "M" + x1 + " " + a.y + " H " + x2;
  }
  const midX = x1 + (x2 - x1) / 2;
  return "M" + x1 + " " + a.y + " H " + midX + " V " + b.y + " H " + x2;
}

export function FlowDiagram({ id, title, width, height, nodes, edges, lanes = [] }: FlowDiagramProps) {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const markerId = id + "-arrow";

  return (
    <div className="overflow-x-auto">
      <svg
        viewBox={"0 0 " + width + " " + height}
        role="img"
        aria-labelledby={id + "-title"}
        className="h-auto w-full min-w-[720px]"
      >
        <title id={id + "-title"}>{title}</title>
        <defs>
          <marker id={markerId} viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#64748b" />
          </marker>
        </defs>

        {lanes.map((lane) => (
          <text key={lane.label} x={lane.x} y={lane.y} fontSize="12" fontWeight="700" fill="#64748b" letterSpacing="1.5">
            {lane.label.toUpperCase()}
          </text>
        ))}

        {edges.map((e) => {
          const a = byId.get(e.from);
          const b = byId.get(e.to);
          if (!a || !b) return null;
          const d = edgePath(a, b);
          return (
            <g key={e.from + "-" + e.to}>
              <path d={d} fill="none" stroke="#cbd5e1" strokeWidth="3" markerEnd={"url(#" + markerId + ")"} />
              <path d={d} fill="none" stroke="#f97316" strokeWidth="2" className="es-flow" />
            </g>
          );
        })}

        {nodes.map((n) => {
          const t = tones[n.tone];
          return (
            <g key={n.id}>
              <rect
                x={n.x - NODE_W / 2}
                y={n.y - NODE_H / 2}
                width={NODE_W}
                height={NODE_H}
                rx="12"
                fill={t.fill}
                stroke={t.stroke}
                strokeWidth="2"
              />
              <text x={n.x} y={n.sub ? n.y - 4 : n.y + 5} textAnchor="middle" fontSize="13" fontWeight="700" fill="#0b1426">
                {n.label}
              </text>
              {n.sub && (
                <text x={n.x} y={n.y + 14} textAnchor="middle" fontSize="10.5" fill="#475569">
                  {n.sub}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
