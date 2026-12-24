import type { Industry } from "@/types/industry";

export const industries: Industry[] = [
  {
    id: "upstream",
    title: "Upstream",
    tagline: "Exploration & Production (E&P)",
    description:
      "Upstream covers finding hydrocarbon reservoirs, drilling wells and producing crude oil and natural gas to the surface.",
    activities: [
      "Seismic surveys and reservoir characterisation",
      "Well planning, drilling and completion",
      "Artificial lift and production optimisation",
      "Well intervention and workover",
    ],
    examples: ["Onshore well pads", "Offshore platforms", "Electric submersible pumps (ESPs)"],
    challenges: [
      {
        title: "Unplanned equipment failure",
        impact: "ESP or compressor failures cause deferred production and costly workovers.",
        solutionSlug: "predictive-maintenance",
      },
      {
        title: "Declining reservoir output",
        impact: "Mature fields need continuous optimisation to sustain production rates.",
        solutionSlug: "ai-production-analytics",
      },
      {
        title: "Remote, hazardous sites",
        impact: "Manual inspections expose crews to HSE risk and add travel cost.",
        solutionSlug: "industrial-iot-monitoring",
      },
    ],
  },
  {
    id: "midstream",
    title: "Midstream",
    tagline: "Transportation, Storage & Processing",
    description:
      "Midstream moves and stores hydrocarbons between production sites and refineries using pipelines, tankers, terminals and gas processing plants.",
    activities: [
      "Pipeline transportation and pump/compressor stations",
      "Crude and product storage at tank farms",
      "Gas processing and NGL extraction",
      "LNG liquefaction and shipping",
    ],
    examples: ["Crude trunk pipelines", "Compressor stations", "LNG terminals"],
    challenges: [
      {
        title: "Pipeline integrity",
        impact: "Corrosion and leaks threaten safety, the environment and licence to operate.",
        solutionSlug: "industrial-iot-monitoring",
      },
      {
        title: "Scheduling and nominations",
        impact: "Poor batch scheduling leaves capacity unused or creates bottlenecks.",
        solutionSlug: "supply-chain-optimisation",
      },
      {
        title: "Ageing infrastructure",
        impact: "Assets built decades ago need risk-based maintenance planning.",
        solutionSlug: "digital-twins",
      },
    ],
  },
  {
    id: "downstream",
    title: "Downstream",
    tagline: "Refining, Distribution & Marketing",
    description:
      "Downstream converts crude oil into fuels, lubricants and petrochemical feedstocks and delivers them to customers through terminals and retail networks.",
    activities: [
      "Crude distillation and conversion (FCC, hydrocracking)",
      "Product blending and quality control",
      "Terminal and depot operations",
      "Retail fuel and lubricant marketing",
    ],
    examples: ["Refineries", "Product terminals", "Retail fuel stations"],
    challenges: [
      {
        title: "Refinery process inefficiency",
        impact: "Small deviations in unit operation reduce margins and increase energy use.",
        solutionSlug: "ai-production-analytics",
      },
      {
        title: "Turnaround planning",
        impact: "Overrunning shutdowns are among the largest controllable refinery costs.",
        solutionSlug: "digital-twins",
      },
      {
        title: "Demand volatility",
        impact: "Inventory mismatches across depots raise logistics costs and stock-outs.",
        solutionSlug: "supply-chain-optimisation",
      },
    ],
  },
];

export function getIndustry(id: string) {
  return industries.find((i) => i.id === id);
}
