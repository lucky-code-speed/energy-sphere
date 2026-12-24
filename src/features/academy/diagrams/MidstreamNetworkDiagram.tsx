import { FlowDiagram, type FlowEdge, type FlowNode } from "./FlowDiagram";

const xs = [80, 250, 420, 590, 760, 930];

const nodes: FlowNode[] = [
  // Natural gas route
  { id: "g1", x: xs[0], y: 70, label: "Gas wells", sub: "Raw gas + liquids", tone: "flame" },
  { id: "g2", x: xs[1], y: 70, label: "Gas processing", sub: "Clean gas, NGLs out", tone: "teal" },
  { id: "g3", x: xs[2], y: 70, label: "Compressor", sub: "Restores pressure", tone: "teal" },
  { id: "g4", x: xs[3], y: 70, label: "Transmission", sub: "High-pressure gas", tone: "teal" },
  { id: "g5", x: xs[4], y: 70, label: "Gas storage", sub: "Seasonal buffer", tone: "teal" },
  { id: "g6", x: xs[5], y: 70, label: "City gate", sub: "Local distribution", tone: "navy" },
  // LNG route
  { id: "l1", x: xs[3], y: 190, label: "Liquefaction", sub: "Cooled to -162 °C", tone: "sky" },
  { id: "l2", x: xs[4], y: 190, label: "LNG carrier", sub: "Insulated tanks", tone: "sky" },
  { id: "l3", x: xs[5], y: 190, label: "Regasification", sub: "Back to gas", tone: "navy" },
  // Crude route
  { id: "c1", x: xs[0], y: 320, label: "Oil wells", sub: "Oil, gas and water", tone: "flame" },
  { id: "c2", x: xs[1], y: 320, label: "Separation", sub: "Field processing", tone: "amber" },
  { id: "c3", x: xs[2], y: 320, label: "Pump station", sub: "Keeps crude moving", tone: "amber" },
  { id: "c4", x: xs[3], y: 320, label: "Pipeline / tanker", sub: "Long distance", tone: "amber" },
  { id: "c5", x: xs[4], y: 320, label: "Tank farm", sub: "Buffer storage", tone: "amber" },
  { id: "c6", x: xs[5], y: 320, label: "Refinery", sub: "Or export terminal", tone: "navy" },
];

const edges: FlowEdge[] = [
  { from: "g1", to: "g2" },
  { from: "g2", to: "g3" },
  { from: "g3", to: "g4" },
  { from: "g4", to: "g5" },
  { from: "g5", to: "g6" },
  { from: "g4", to: "l1" },
  { from: "l1", to: "l2" },
  { from: "l2", to: "l3" },
  { from: "c1", to: "c2" },
  { from: "c2", to: "c3" },
  { from: "c3", to: "c4" },
  { from: "c4", to: "c5" },
  { from: "c5", to: "c6" },
];

export function MidstreamNetworkDiagram() {
  return (
    <FlowDiagram
      id="midstream"
      title="Midstream routes: natural gas by pipeline, LNG for export, and crude oil to refineries"
      width={1010}
      height={370}
      nodes={nodes}
      edges={edges}
      lanes={[
        { label: "Natural gas", x: 10, y: 30 },
        { label: "LNG export route", x: 650, y: 152 },
        { label: "Crude oil", x: 10, y: 280 },
      ]}
    />
  );
}
