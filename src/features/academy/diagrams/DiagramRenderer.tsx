import type { ComponentType } from "react";
import type { DiagramKey } from "@/types/academy";
import { WellCrossSectionDiagram } from "./WellCrossSectionDiagram";
import { MidstreamNetworkDiagram } from "./MidstreamNetworkDiagram";
import { DistillationColumnDiagram } from "./DistillationColumnDiagram";
import { BeforeAfterRefining } from "./BeforeAfterRefining";
import { DistributionNetworkDiagram } from "./DistributionNetworkDiagram";
import { PriceBreakdownChart } from "./PriceBreakdownChart";

const registry: Record<DiagramKey, ComponentType> = {
  "well-cross-section": WellCrossSectionDiagram,
  "midstream-network": MidstreamNetworkDiagram,
  "distillation-column": DistillationColumnDiagram,
  "before-after-refining": BeforeAfterRefining,
  "distribution-network": DistributionNetworkDiagram,
  "price-breakdown": PriceBreakdownChart,
};

export function DiagramRenderer({ diagramKey }: { diagramKey: DiagramKey }) {
  const Diagram = registry[diagramKey];
  return <Diagram />;
}
