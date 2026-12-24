import type { DigitalSolution } from "@/types/solution";

export const solutions: DigitalSolution[] = [
  {
    slug: "predictive-maintenance",
    title: "Predictive Maintenance",
    summary: "Use sensor data and machine learning to anticipate equipment failure before it happens.",
    useCase: "Detect early vibration and temperature anomalies on ESPs and compressors to schedule repairs during planned downtime.",
    segments: ["upstream", "midstream", "downstream"],
    technologies: ["Machine learning", "Condition monitoring", "CMMS integration"],
    benefits: ["Less unplanned downtime", "Lower maintenance cost", "Improved safety"],
  },
  {
    slug: "industrial-iot-monitoring",
    title: "Industrial IoT Monitoring",
    summary: "Connect field equipment to stream real-time operational data to control rooms.",
    useCase: "Monitor pipeline pressure and flow to support leak detection and remote site surveillance.",
    segments: ["upstream", "midstream"],
    technologies: ["IoT sensors", "SCADA", "Edge computing"],
    benefits: ["Fewer site visits", "Faster incident response", "Better visibility"],
  },
  {
    slug: "digital-twins",
    title: "Digital Twins",
    summary: "Create a virtual model of a physical asset to simulate, monitor and optimise it.",
    useCase: "Simulate refinery turnaround scenarios or assess integrity of ageing midstream assets.",
    segments: ["midstream", "downstream"],
    technologies: ["3D models", "Process simulation", "Engineering data"],
    benefits: ["Risk-based planning", "Shorter turnarounds", "Better decisions"],
  },
  {
    slug: "ai-production-analytics",
    title: "AI-Powered Production Analytics",
    summary: "Apply analytics to production and process data to find optimisation opportunities.",
    useCase: "Recommend artificial-lift settings for wells or optimise refinery unit operating points.",
    segments: ["upstream", "downstream"],
    technologies: ["Data platforms", "Machine learning", "Dashboards"],
    benefits: ["Higher throughput", "Lower energy use", "Data-driven operations"],
  },
  {
    slug: "supply-chain-optimisation",
    title: "Supply Chain Optimisation",
    summary: "Plan and optimise movement of crude and products across the value chain.",
    useCase: "Optimise pipeline batch schedules and depot inventory against forecast demand.",
    segments: ["midstream", "downstream"],
    technologies: ["Optimisation models", "Demand forecasting", "ERP integration"],
    benefits: ["Lower logistics cost", "Fewer stock-outs", "Better capacity use"],
  },
];

export function getSolution(slug: string) {
  return solutions.find((s) => s.slug === slug);
}
