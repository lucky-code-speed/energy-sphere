import { FlowDiagram, type FlowEdge, type FlowNode } from "./FlowDiagram";

const nodes: FlowNode[] = [
  { id: "ref", x: 80, y: 170, label: "Refinery", sub: "Or import terminal", tone: "navy" },
  { id: "pipe", x: 260, y: 70, label: "Product pipeline", sub: "Batched fuels", tone: "teal" },
  { id: "ship", x: 260, y: 170, label: "Tanker / barge", sub: "Coastal and river", tone: "teal" },
  { id: "rail", x: 260, y: 270, label: "Rail", sub: "Inland supply", tone: "teal" },
  { id: "term", x: 440, y: 170, label: "Terminal", sub: "Storage and blending", tone: "amber" },
  { id: "rack", x: 610, y: 170, label: "Loading rack", sub: "Metered, additised", tone: "amber" },
  { id: "truck", x: 780, y: 170, label: "Road tanker", sub: "Multi-compartment", tone: "flame" },
  { id: "retail", x: 950, y: 70, label: "Fuel stations", sub: "Retail customers", tone: "sky" },
  { id: "b2b", x: 950, y: 170, label: "Commercial sites", sub: "Fleets, industry, farms", tone: "sky" },
  { id: "air", x: 950, y: 270, label: "Airports", sub: "Jet fuel supply", tone: "sky" },
];

const edges: FlowEdge[] = [
  { from: "ref", to: "pipe" },
  { from: "ref", to: "ship" },
  { from: "ref", to: "rail" },
  { from: "pipe", to: "term" },
  { from: "ship", to: "term" },
  { from: "rail", to: "term" },
  { from: "term", to: "rack" },
  { from: "rack", to: "truck" },
  { from: "truck", to: "retail" },
  { from: "truck", to: "b2b" },
  { from: "truck", to: "air" },
];

export function DistributionNetworkDiagram() {
  return (
    <FlowDiagram
      id="distribution"
      title="Primary distribution by pipeline, ship or rail to terminals, then secondary distribution by road tanker to customers"
      width={1030}
      height={320}
      nodes={nodes}
      edges={edges}
      lanes={[
        { label: "Primary distribution (bulk)", x: 10, y: 22 },
        { label: "Secondary distribution (last mile)", x: 540, y: 22 },
      ]}
    />
  );
}
