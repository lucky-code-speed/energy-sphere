import type { IndustrySegment } from "@/types/asset";
import type { ImageKey } from "./media";

/* ------------------------------------------------------------------ */
/* Journey of a Barrel                                                 */
/* ------------------------------------------------------------------ */
export interface JourneyStep {
  step: number;
  title: string;
  segment: IndustrySegment;
  summary: string;
  keyAssets: string[];
  insight: string;
}

export const journeySteps: JourneyStep[] = [
  {
    step: 1,
    title: "Explore",
    segment: "upstream",
    summary:
      "Geoscientists send sound waves into the ground (seismic surveys) and read the echoes from rock layers to map structures that may trap oil and gas. An exploration well confirms whether hydrocarbons are really there.",
    keyAssets: ["Seismic survey crews and vessels", "Exploration well"],
    insight: "Many exploration wells turn out dry or non-commercial, which is why good subsurface data is so valuable.",
  },
  {
    step: 2,
    title: "Drill and complete",
    segment: "upstream",
    summary:
      "A drilling rig bores the well in sections. Each section is lined with steel casing and cemented in place. Completion then installs production tubing and opens the well to the reservoir.",
    keyAssets: ["Drilling rig", "Blowout preventer (BOP)", "Casing and tubing"],
    insight: "Rig time is billed by the day, so non-productive time directly increases well cost.",
  },
  {
    step: 3,
    title: "Produce and separate",
    segment: "upstream",
    summary:
      "Reservoir fluids flow up the well, either by natural pressure or with artificial lift such as beam pumps, electric submersible pumps or gas lift. At the surface, separators split the stream into oil, gas and water.",
    keyAssets: ["Wellhead (Christmas tree)", "Beam pump / ESP", "Three-phase separator"],
    insight: "Many wells produce more water than oil as they age, so water handling becomes a major cost.",
  },
  {
    step: 4,
    title: "Transport and store",
    segment: "midstream",
    summary:
      "Pipelines move crude and gas over long distances, kept flowing by pump and compressor stations. Tank farms buffer supply and demand. Gas can be processed and cooled into LNG for shipping overseas.",
    keyAssets: ["Pipelines", "Compressor and pump stations", "Tank farms", "LNG terminals"],
    insight: "Midstream earns mainly from transport and storage fees, so uptime and capacity matter more than oil price.",
  },
  {
    step: 5,
    title: "Refine",
    segment: "downstream",
    summary:
      "Crude is heated and separated by boiling point in a distillation column. Conversion units crack heavy fractions into lighter, more valuable products, and treating units remove sulfur before blending.",
    keyAssets: ["Distillation column", "Fluid catalytic cracker", "Hydrotreater"],
    insight: "A refinery earns on the difference between product prices and crude cost (the crack spread).",
  },
  {
    step: 6,
    title: "Distribute",
    segment: "downstream",
    summary:
      "Finished products travel by pipeline, ship, rail and road tanker to terminals and depots, where they are stored, additised and loaded for final delivery.",
    keyAssets: ["Product terminals", "Truck loading racks", "Road tankers"],
    insight: "Road tankers are the most flexible way to deliver fuel, but cost far more per tonne-kilometre than pipelines or ships.",
  },
  {
    step: 7,
    title: "Market and retail",
    segment: "downstream",
    summary:
      "Fuels reach customers through retail stations, airports, industrial users and power plants. Other products become lubricants, asphalt and feedstocks for petrochemicals.",
    keyAssets: ["Retail fuel stations", "Aviation fuelling", "Lubricant plants"],
    insight: "Retail sites increasingly compete on convenience, EV charging and loyalty, not just fuel price.",
  },
];

/* ------------------------------------------------------------------ */
/* Industry in numbers (real, sourced figures)                         */
/* ------------------------------------------------------------------ */
export interface IndustryStat {
  value: string;
  unit: string;
  label: string;
  source: string;
  sourceUrl: string;
}

export const industryStats: IndustryStat[] = [
  {
    value: "~104",
    unit: "million b/d",
    label: "World consumption of petroleum and other liquid fuels in 2025",
    source: "U.S. EIA, Short-Term Energy Outlook (Dec 2025)",
    sourceUrl: "https://www.eia.gov/outlooks/steo/",
  },
  {
    value: "437",
    unit: "million tonnes",
    label: "Global LNG trade in 2025, a record year",
    source: "International Gas Union, 2026 World LNG Report",
    sourceUrl: "https://www.igu.org/igu-reports/2026-world-lng-report",
  },
  {
    value: "13.6",
    unit: "million b/d",
    label: "U.S. crude oil production in 2025, an annual record",
    source: "U.S. EIA, Short-Term Energy Outlook (Jan 2026)",
    sourceUrl: "https://www.eia.gov/outlooks/steo/",
  },
  {
    value: "42 → ~44.5",
    unit: "gallons",
    label: "A barrel of crude yields more volume in products than it started with (processing gain)",
    source: "U.S. EIA refinery yield data, 2025",
    sourceUrl: "https://www.eia.gov/energyexplained/oil-and-petroleum-products/refining-crude-oil.php",
  },
];

/** U.S. refinery yield 2025 (EIA). Percent of a 42-gallon barrel of crude input. */
export interface BarrelYield {
  product: string;
  percent: number;
  gallons: number;
  color: string;
}

export const barrelYield: BarrelYield[] = [
  { product: "Gasoline", percent: 45.9, gallons: 19.28, color: "#f97316" },
  { product: "Distillate (mostly diesel)", percent: 30.0, gallons: 12.6, color: "#14b8a6" },
  { product: "Jet fuel", percent: 11.0, gallons: 4.62, color: "#38bdf8" },
  { product: "Other products*", percent: 19.0, gallons: 7.98, color: "#94a3b8" },
];

/* ------------------------------------------------------------------ */
/* Equipment showcase                                                  */
/* ------------------------------------------------------------------ */
export interface EquipmentHighlight {
  name: string;
  segment: IndustrySegment;
  image: ImageKey;
  role: string;
  howItWorks: string;
  whyItMatters: string;
}

export const equipmentHighlights: EquipmentHighlight[] = [
  {
    name: "Drilling Rig",
    segment: "upstream",
    image: "drillingRig",
    role: "Creates the well that connects the surface to the reservoir.",
    howItWorks:
      "The rig hoists and rotates a string of drill pipe with a bit at the end. Drilling mud is pumped down the pipe to cool the bit, carry rock cuttings up, and hold back reservoir pressure.",
    whyItMatters: "Drilling is one of the largest capital costs in upstream, so every hour of downtime is expensive.",
  },
  {
    name: "Beam Pump (Pumpjack)",
    segment: "upstream",
    image: "beamPump",
    role: "Lifts oil from wells that no longer flow on their own.",
    howItWorks:
      "A motor rocks the walking beam, which moves a rod string up and down. The rod drives a pump at the bottom of the well that pushes fluid to the surface on each stroke.",
    whyItMatters: "Rod lift is one of the most widely used artificial-lift methods on land, especially in mature fields.",
  },
  {
    name: "Compressor Station",
    segment: "midstream",
    image: "compressorStation",
    role: "Keeps natural gas moving through long-distance pipelines.",
    howItWorks:
      "Gas loses pressure through friction as it travels. Stations spaced along the route use compressors to raise the pressure again so the gas keeps flowing.",
    whyItMatters: "If a compressor trips, pipeline throughput drops, which can affect delivery commitments.",
  },
  {
    name: "Storage Tank Farm",
    segment: "midstream",
    image: "tankFarm",
    role: "Buffers crude and products between production, shipping and refining.",
    howItWorks:
      "Large steel tanks store liquids at near-atmospheric pressure. Floating roofs rest on the liquid surface to reduce vapour losses and emissions.",
    whyItMatters: "Storage lets the supply chain absorb delays and also allows traders to respond to price changes.",
  },
  {
    name: "Distillation Column",
    segment: "downstream",
    image: "distillationColumn",
    role: "The first step in every refinery: separating crude into fractions.",
    howItWorks:
      "Heated crude enters the column. Lighter components rise and are drawn off at higher trays (gases, naphtha, kerosene); heavier ones are drawn lower (diesel, gas oil), leaving residue at the bottom.",
    whyItMatters: "Every downstream unit depends on the cuts this column produces, so its reliability sets refinery throughput.",
  },
];

/* ------------------------------------------------------------------ */
/* Before vs after digital                                             */
/* ------------------------------------------------------------------ */
export interface DigitalScenario {
  id: string;
  title: string;
  segment: IndustrySegment;
  before: string[];
  after: string[];
  solutionSlug: string;
}

export const digitalScenarios: DigitalScenario[] = [
  {
    id: "maintenance",
    title: "Equipment maintenance",
    segment: "upstream",
    before: [
      "Maintenance on a fixed calendar, or only after something breaks",
      "Failures discovered when production stops",
      "Spare parts and crews arranged in a rush",
    ],
    after: [
      "Vibration and temperature sensors flag early warning signs",
      "Repairs planned into scheduled downtime",
      "Parts and crews ready before the work starts",
    ],
    solutionSlug: "predictive-maintenance",
  },
  {
    id: "pipeline",
    title: "Pipeline integrity",
    segment: "midstream",
    before: [
      "Periodic patrols and manual gauge readings",
      "Leaks or pressure problems noticed late",
      "Inspection data stored in separate reports",
    ],
    after: [
      "Continuous pressure and flow data through SCADA",
      "Analytics raise alarms in the control room",
      "Inspection results trended over time to target risk",
    ],
    solutionSlug: "industrial-iot-monitoring",
  },
  {
    id: "refinery",
    title: "Refinery operations",
    segment: "downstream",
    before: [
      "Decisions based on spreadsheets and shift logs",
      "Each unit optimised on its own",
      "Turnaround plans built from experience alone",
    ],
    after: [
      "Shared dashboards across units and shifts",
      "Process models recommend better operating points",
      "Digital twins test turnaround scenarios first",
    ],
    solutionSlug: "digital-twins",
  },
  {
    id: "supply",
    title: "Fuel distribution",
    segment: "downstream",
    before: [
      "Depot stock checked manually",
      "Truck dispatch planned by phone and email",
      "Stock-outs discovered by customers",
    ],
    after: [
      "Tank levels visible in near real time",
      "Demand forecasts drive replenishment plans",
      "Routes optimised across depots and trucks",
    ],
    solutionSlug: "supply-chain-optimisation",
  },
];

/* ------------------------------------------------------------------ */
/* Quiz                                                                */
/* ------------------------------------------------------------------ */
export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: "q1",
    question: "How many US gallons are in a standard barrel of crude oil?",
    options: ["36", "42", "50", "55"],
    answerIndex: 1,
    explanation:
      "A barrel is 42 US gallons (about 159 litres). Refining it yields roughly 44 to 45 gallons of products because of processing gain.",
  },
  {
    id: "q2",
    question: "Which segment covers pipelines, storage terminals and LNG shipping?",
    options: ["Upstream", "Midstream", "Downstream", "Retail"],
    answerIndex: 1,
    explanation: "Midstream connects production to refining and markets: transport, storage and gas processing.",
  },
  {
    id: "q3",
    question: "What does a refinery distillation column separate crude oil by?",
    options: ["Colour", "Sulfur content", "Boiling point", "Price"],
    answerIndex: 2,
    explanation:
      "Components with lower boiling points rise higher in the column, so each tray draws off a different fraction.",
  },
];

/* ------------------------------------------------------------------ */
/* Roadmap                                                             */
/* ------------------------------------------------------------------ */
export interface RoadmapItem {
  version: string;
  name: string;
  status: "done" | "current" | "planned";
  summary: string;
}

export const roadmap: RoadmapItem[] = [
  { version: "v1.0", name: "MVP", status: "done", summary: "Industry Explorer, Digital Solutions, Asset Explorer" },
  { version: "v1.5", name: "Experience and Knowledge", status: "current", summary: "Redesign, value chain academy, equipment encyclopedia, visuals" },
  { version: "v2.0", name: "Operations", status: "planned", summary: "Dashboard, maintenance alerts, glossary, tests and CI" },
  { version: "v3.0", name: "Enterprise", status: "planned", summary: "Database, sign-in and roles, work orders, deployment" },
  { version: "v4.x", name: "Innovation", status: "planned", summary: "AI assistant, predictive maintenance model, Angular version" },
];
