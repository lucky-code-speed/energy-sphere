#!/usr/bin/env node
/**
 * EnergySphere scaffold script (Release 1 / MVP)
 * Run from the root of a fresh create-next-app project:
 *   node scaffold-energysphere.mjs
 * Overwrites: src/app/layout.tsx, src/app/page.tsx, src/app/globals.css, README.md
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const pkgPath = path.join(root, "package.json");
if (!fs.existsSync(pkgPath)) {
  console.error("No package.json found. Run this inside the energysphere project folder.");
  process.exit(1);
}
const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
if (!pkg.dependencies || !pkg.dependencies.next) {
  console.error("This does not look like a Next.js project (no 'next' dependency).");
  process.exit(1);
}
if (!fs.existsSync(path.join(root, "src", "app"))) {
  console.error("src/app not found. Create the project with --src-dir and --app.");
  process.exit(1);
}

const files = {};

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */
files["src/types/asset.ts"] = `export type AssetStatus = "operational" | "maintenance" | "offline";

export type IndustrySegment = "upstream" | "midstream" | "downstream";

export interface MaintenanceRecord {
  date: string;
  activity: string;
}

export interface Asset {
  id: string;
  name: string;
  type: string;
  segment: IndustrySegment;
  location: string;
  status: AssetStatus;
  lastMaintenance: string;
  nextMaintenance: string;
  history: MaintenanceRecord[];
}
`;

files["src/types/industry.ts"] = `import type { IndustrySegment } from "./asset";

export interface IndustryChallenge {
  title: string;
  impact: string;
  solutionSlug: string;
}

export interface Industry {
  id: IndustrySegment;
  title: string;
  tagline: string;
  description: string;
  activities: string[];
  examples: string[];
  challenges: IndustryChallenge[];
}
`;

files["src/types/solution.ts"] = `import type { IndustrySegment } from "./asset";

export interface DigitalSolution {
  slug: string;
  title: string;
  summary: string;
  useCase: string;
  segments: IndustrySegment[];
  technologies: string[];
  benefits: string[];
}
`;

files["src/types/glossary.ts"] = `export interface GlossaryTerm {
  term: string;
  definition: string;
  category: "Upstream" | "Midstream" | "Downstream" | "Technology" | "Units";
}
`;

/* ------------------------------------------------------------------ */
/* Data (synthetic / educational)                                      */
/* ------------------------------------------------------------------ */
files["src/data/industries.ts"] = `import type { Industry } from "@/types/industry";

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
`;

files["src/data/solutions.ts"] = `import type { DigitalSolution } from "@/types/solution";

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
`;

files["src/data/assets.ts"] = `import type { Asset, AssetStatus, IndustrySegment } from "@/types/asset";

/** SIMULATED DATA - fictional assets for demonstration only. */
type Row = [string, string, string, IndustrySegment, string, AssetStatus, string, string];

const rows: Row[] = [
  ["UP-WH-001", "Wellhead A-01", "Wellhead", "upstream", "Field Alpha, Pad 1", "operational", "2026-10-12", "2027-01-12"],
  ["UP-WH-002", "Wellhead A-02", "Wellhead", "upstream", "Field Alpha, Pad 1", "operational", "2026-09-28", "2026-12-28"],
  ["UP-ESP-003", "ESP Pump A-03", "Electric Submersible Pump", "upstream", "Field Alpha, Pad 2", "maintenance", "2026-12-15", "2027-03-15"],
  ["UP-ESP-004", "ESP Pump B-01", "Electric Submersible Pump", "upstream", "Field Bravo, Pad 1", "operational", "2026-08-20", "2027-02-20"],
  ["UP-RIG-005", "Drilling Rig R-7", "Drilling Rig", "upstream", "Field Bravo, Pad 3", "operational", "2026-11-02", "2027-02-02"],
  ["UP-SEP-006", "Three-Phase Separator S-1", "Separator", "upstream", "Field Alpha, CPF", "operational", "2026-07-30", "2027-01-30"],
  ["UP-SEP-007", "Test Separator S-2", "Separator", "upstream", "Field Bravo, CPF", "offline", "2026-06-18", "2026-12-18"],
  ["MS-PL-008", "Crude Pipeline Segment KP0-KP45", "Pipeline Segment", "midstream", "Trunkline North", "operational", "2026-10-05", "2027-04-05"],
  ["MS-PL-009", "Gas Pipeline Segment KP45-KP90", "Pipeline Segment", "midstream", "Trunkline North", "maintenance", "2026-12-10", "2027-06-10"],
  ["MS-CS-010", "Compressor Station CS-2", "Compressor Station", "midstream", "Trunkline North, KP45", "operational", "2026-09-14", "2027-01-14"],
  ["MS-PS-011", "Pump Station PS-1", "Pump Station", "midstream", "Trunkline South, KP0", "operational", "2026-11-21", "2027-02-21"],
  ["MS-TK-012", "Crude Storage Tank T-101", "Storage Tank", "midstream", "Coastal Tank Farm", "operational", "2026-05-09", "2027-05-09"],
  ["MS-TK-013", "Crude Storage Tank T-102", "Storage Tank", "midstream", "Coastal Tank Farm", "offline", "2026-04-22", "2026-12-30"],
  ["MS-LNG-014", "LNG Loading Arm LA-1", "Loading Arm", "midstream", "Coastal LNG Terminal", "operational", "2026-10-30", "2027-01-30"],
  ["DS-CDU-015", "Crude Distillation Unit CDU-1", "Process Unit", "downstream", "Refinery One", "operational", "2026-03-15", "2027-03-15"],
  ["DS-FCC-016", "Fluid Catalytic Cracker FCC-1", "Process Unit", "downstream", "Refinery One", "maintenance", "2026-12-01", "2027-12-01"],
  ["DS-HDT-017", "Diesel Hydrotreater HDT-2", "Process Unit", "downstream", "Refinery One", "operational", "2026-08-11", "2027-02-11"],
  ["DS-TK-018", "Product Tank PT-201", "Storage Tank", "downstream", "Refinery One, Tank Farm", "operational", "2026-07-07", "2027-01-07"],
  ["DS-LR-019", "Truck Loading Rack LR-3", "Loading Rack", "downstream", "Inland Product Terminal", "operational", "2026-11-18", "2027-01-18"],
  ["DS-PMP-020", "Product Transfer Pump P-305", "Pump", "downstream", "Inland Product Terminal", "offline", "2026-09-01", "2026-12-20"],
];

export const assets: Asset[] = rows.map(
  ([id, name, type, segment, location, status, lastMaintenance, nextMaintenance]) => ({
    id,
    name,
    type,
    segment,
    location,
    status,
    lastMaintenance,
    nextMaintenance,
    history: [
      { date: lastMaintenance, activity: "Scheduled preventive maintenance completed" },
      { date: "2026-02-14", activity: "Visual inspection and condition check" },
      { date: "2025-11-03", activity: "Calibration of instrumentation" },
    ],
  })
);

export const assetTypes = Array.from(new Set(assets.map((a) => a.type))).sort();

export function getAssetById(id: string) {
  return assets.find((a) => a.id === id);
}
`;

files["src/data/production.ts"] = `/** SIMULATED DATA - used by the Release 2 dashboard. */
export interface ProductionPoint {
  date: string;
  oilBblPerDay: number;
  gasMMscfPerDay: number;
}

export const production: ProductionPoint[] = [
  { date: "2026-12-14", oilBblPerDay: 12350, gasMMscfPerDay: 41.2 },
  { date: "2026-12-15", oilBblPerDay: 12110, gasMMscfPerDay: 40.8 },
  { date: "2026-12-16", oilBblPerDay: 12480, gasMMscfPerDay: 41.9 },
  { date: "2026-12-17", oilBblPerDay: 12520, gasMMscfPerDay: 42.1 },
  { date: "2026-12-18", oilBblPerDay: 12290, gasMMscfPerDay: 41.5 },
  { date: "2026-12-19", oilBblPerDay: 12610, gasMMscfPerDay: 42.4 },
  { date: "2026-12-20", oilBblPerDay: 12540, gasMMscfPerDay: 42.0 },
];
`;

files["src/data/glossary.ts"] = `import type { GlossaryTerm } from "@/types/glossary";

/** Starter set - extend to 25+ terms in Release 2. */
export const glossary: GlossaryTerm[] = [
  { term: "API Gravity", category: "Units", definition: "A measure of how heavy or light a petroleum liquid is compared with water; higher values mean lighter crude." },
  { term: "Barrel of Oil Equivalent (BOE)", category: "Units", definition: "A unit that expresses natural gas volumes in terms of the energy content of one barrel of crude oil." },
  { term: "Enhanced Oil Recovery (EOR)", category: "Upstream", definition: "Techniques such as gas, chemical or thermal injection used to recover more oil than primary and secondary methods." },
  { term: "Liquefied Natural Gas (LNG)", category: "Midstream", definition: "Natural gas cooled to a liquid state so it can be shipped and stored efficiently." },
  { term: "SCADA", category: "Technology", definition: "Supervisory Control and Data Acquisition - systems that monitor and control distributed industrial equipment." },
  { term: "Fluid Catalytic Cracking (FCC)", category: "Downstream", definition: "A refinery process that converts heavy hydrocarbons into gasoline and other lighter products using a catalyst." },
];
`;

/* ------------------------------------------------------------------ */
/* Utilities                                                           */
/* ------------------------------------------------------------------ */
files["src/lib/utils.ts"] = `export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
`;

files["src/features/assets/utils/filterAssets.ts"] = `import type { Asset, AssetStatus } from "@/types/asset";

export interface AssetFilterState {
  query: string;
  type: string;
  status: AssetStatus | "all";
}

export const initialAssetFilters: AssetFilterState = { query: "", type: "all", status: "all" };

export function filterAssets(assets: Asset[], filters: AssetFilterState): Asset[] {
  const q = filters.query.trim().toLowerCase();
  return assets.filter((asset) => {
    const matchesQuery =
      q === "" || asset.name.toLowerCase().includes(q) || asset.id.toLowerCase().includes(q);
    const matchesType = filters.type === "all" || asset.type === filters.type;
    const matchesStatus = filters.status === "all" || asset.status === filters.status;
    return matchesQuery && matchesType && matchesStatus;
  });
}
`;

/* ------------------------------------------------------------------ */
/* Shared UI                                                           */
/* ------------------------------------------------------------------ */
files["src/components/ui/Card.tsx"] = `import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-xl border border-slate-200 bg-white p-6 shadow-sm", className)}>
      {children}
    </div>
  );
}
`;

files["src/components/ui/Badge.tsx"] = `import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const tones = {
  neutral: "bg-slate-100 text-slate-700",
  teal: "bg-teal-100 text-teal-800",
  orange: "bg-orange-100 text-orange-800",
  red: "bg-red-100 text-red-800",
  green: "bg-emerald-100 text-emerald-800",
};

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: keyof typeof tones }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", tones[tone])}>
      {children}
    </span>
  );
}
`;

files["src/components/ui/PageHeader.tsx"] = `export function PageHeader({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return (
    <div className="mb-10">
      {eyebrow && <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">{eyebrow}</p>}
      <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">{title}</h1>
      {description && <p className="mt-3 max-w-3xl text-lg text-slate-600">{description}</p>}
    </div>
  );
}
`;

files["src/components/ui/SimulatedDataNotice.tsx"] = `export function SimulatedDataNotice() {
  return (
    <p role="note" className="mb-6 rounded-lg border border-orange-200 bg-orange-50 px-4 py-3 text-sm text-orange-900">
      All asset and operational data in EnergySphere is simulated for demonstration purposes and does not represent any real company or facility.
    </p>
  );
}
`;

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */
files["src/components/layout/navLinks.ts"] = `export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/industry", label: "Industry" },
  { href: "/solutions", label: "Solutions" },
  { href: "/assets", label: "Assets" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/knowledge", label: "Knowledge" },
  { href: "/about", label: "About" },
];
`;

files["src/components/layout/Header.tsx"] = `"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks } from "./navLinks";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-900 text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="text-xl font-bold tracking-tight">
          Energy<span className="text-orange-400">Sphere</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400",
                    isActive(link.href) ? "bg-teal-600 text-white" : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="rounded-md px-3 py-2 text-sm font-medium ring-1 ring-slate-600 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile navigation" className="border-t border-slate-800 md:hidden">
          <ul className="space-y-1 px-4 py-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "block rounded-md px-3 py-2 text-base",
                    isActive(link.href) ? "bg-teal-600 text-white" : "text-slate-300 hover:bg-slate-800"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
`;

files["src/components/layout/Footer.tsx"] = `export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 text-sm text-slate-600 sm:px-6">
        <p className="font-semibold text-slate-800">EnergySphere - Oil and Gas Digital Experience Platform</p>
        <p className="mt-1">Proof of concept built with Next.js, React and TypeScript. Not an official product. All operational data is simulated.</p>
      </div>
    </footer>
  );
}
`;

/* ------------------------------------------------------------------ */
/* Feature components                                                  */
/* ------------------------------------------------------------------ */
files["src/features/industry/components/IndustryCard.tsx"] = `import Link from "next/link";
import type { Industry } from "@/types/industry";
import { Card } from "@/components/ui/Card";

export function IndustryCard({ industry }: { industry: Industry }) {
  return (
    <Card className="flex flex-col">
      <p className="text-sm font-semibold text-teal-700">{industry.tagline}</p>
      <h3 className="mt-1 text-xl font-bold text-slate-900">{industry.title}</h3>
      <p className="mt-3 flex-1 text-slate-600">{industry.description}</p>
      <Link href={"/industry/" + industry.id} className="mt-4 font-medium text-orange-600 hover:underline">
        Explore {industry.title} &rarr;
      </Link>
    </Card>
  );
}
`;

files["src/features/solutions/components/SolutionCard.tsx"] = `import Link from "next/link";
import type { DigitalSolution } from "@/types/solution";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { capitalize } from "@/lib/utils";

export function SolutionCard({ solution }: { solution: DigitalSolution }) {
  return (
    <Card className="flex flex-col">
      <h3 className="text-lg font-bold text-slate-900">{solution.title}</h3>
      <p className="mt-2 flex-1 text-slate-600">{solution.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {solution.segments.map((s) => (
          <Badge key={s} tone="teal">{capitalize(s)}</Badge>
        ))}
      </div>
      <Link href={"/solutions/" + solution.slug} className="mt-4 font-medium text-orange-600 hover:underline">
        View details &rarr;
      </Link>
    </Card>
  );
}
`;

files["src/features/solutions/components/SolutionsExplorer.tsx"] = `"use client";

import { useState } from "react";
import type { DigitalSolution } from "@/types/solution";
import type { IndustrySegment } from "@/types/asset";
import { SolutionCard } from "./SolutionCard";

const options: Array<IndustrySegment | "all"> = ["all", "upstream", "midstream", "downstream"];

export function SolutionsExplorer({ solutions }: { solutions: DigitalSolution[] }) {
  const [segment, setSegment] = useState<IndustrySegment | "all">("all");
  const visible = segment === "all" ? solutions : solutions.filter((s) => s.segments.includes(segment));

  return (
    <div>
      <div role="group" aria-label="Filter by industry segment" className="mb-6 flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={segment === o}
            onClick={() => setSegment(o)}
            className={
              "rounded-full px-4 py-2 text-sm font-medium capitalize " +
              (segment === o ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200")
            }
          >
            {o === "all" ? "All segments" : o}
          </button>
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((s) => (
          <SolutionCard key={s.slug} solution={s} />
        ))}
      </div>
    </div>
  );
}
`;

files["src/features/assets/components/StatusBadge.tsx"] = `import type { AssetStatus } from "@/types/asset";
import { Badge } from "@/components/ui/Badge";

const map = {
  operational: { label: "Operational", tone: "green" },
  maintenance: { label: "Maintenance", tone: "orange" },
  offline: { label: "Offline", tone: "red" },
} as const;

export function StatusBadge({ status }: { status: AssetStatus }) {
  const { label, tone } = map[status];
  return <Badge tone={tone}>{label}</Badge>;
}
`;

files["src/features/assets/components/AssetFilters.tsx"] = `"use client";

import type { AssetFilterState } from "../utils/filterAssets";

interface Props {
  filters: AssetFilterState;
  types: string[];
  onChange: (next: AssetFilterState) => void;
  onReset: () => void;
}

const field = "mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500";

export function AssetFilters({ filters, types, onChange, onReset }: Props) {
  return (
    <form className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" onSubmit={(e) => e.preventDefault()}>
      <label className="text-sm font-medium text-slate-700">
        Search name or ID
        <input
          type="search"
          className={field}
          value={filters.query}
          placeholder="e.g. UP-ESP-003"
          onChange={(e) => onChange({ ...filters, query: e.target.value })}
        />
      </label>
      <label className="text-sm font-medium text-slate-700">
        Equipment type
        <select className={field} value={filters.type} onChange={(e) => onChange({ ...filters, type: e.target.value })}>
          <option value="all">All types</option>
          {types.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="text-sm font-medium text-slate-700">
        Status
        <select
          className={field}
          value={filters.status}
          onChange={(e) => onChange({ ...filters, status: e.target.value as AssetFilterState["status"] })}
        >
          <option value="all">All statuses</option>
          <option value="operational">Operational</option>
          <option value="maintenance">Maintenance</option>
          <option value="offline">Offline</option>
        </select>
      </label>
      <div className="flex items-end">
        <button
          type="button"
          onClick={onReset}
          className="w-full rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
        >
          Reset filters
        </button>
      </div>
    </form>
  );
}
`;

files["src/features/assets/components/AssetTable.tsx"] = `import Link from "next/link";
import type { Asset } from "@/types/asset";
import { StatusBadge } from "./StatusBadge";
import { capitalize, formatDate } from "@/lib/utils";

export function AssetTable({ assets }: { assets: Asset[] }) {
  if (assets.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-slate-300 p-8 text-center text-slate-600">
        No assets match your filters. Try a different search or reset the filters.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <caption className="sr-only">Simulated Oil and Gas asset inventory</caption>
        <thead className="bg-slate-50 text-left text-slate-700">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">Asset ID</th>
            <th scope="col" className="px-4 py-3 font-semibold">Name</th>
            <th scope="col" className="px-4 py-3 font-semibold">Type</th>
            <th scope="col" className="px-4 py-3 font-semibold">Segment</th>
            <th scope="col" className="px-4 py-3 font-semibold">Status</th>
            <th scope="col" className="px-4 py-3 font-semibold">Next maintenance</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {assets.map((a) => (
            <tr key={a.id} className="hover:bg-slate-50">
              <td className="px-4 py-3 font-mono text-xs">{a.id}</td>
              <td className="px-4 py-3">
                <Link href={"/assets/" + a.id} className="font-medium text-teal-700 hover:underline">{a.name}</Link>
              </td>
              <td className="px-4 py-3">{a.type}</td>
              <td className="px-4 py-3">{capitalize(a.segment)}</td>
              <td className="px-4 py-3"><StatusBadge status={a.status} /></td>
              <td className="px-4 py-3">{formatDate(a.nextMaintenance)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
`;

files["src/features/assets/components/AssetExplorer.tsx"] = `"use client";

import { useMemo, useState } from "react";
import type { Asset } from "@/types/asset";
import { AssetFilters } from "./AssetFilters";
import { AssetTable } from "./AssetTable";
import { filterAssets, initialAssetFilters } from "../utils/filterAssets";

export function AssetExplorer({ assets, types }: { assets: Asset[]; types: string[] }) {
  const [filters, setFilters] = useState(initialAssetFilters);
  const results = useMemo(() => filterAssets(assets, filters), [assets, filters]);

  return (
    <div>
      <AssetFilters filters={filters} types={types} onChange={setFilters} onReset={() => setFilters(initialAssetFilters)} />
      <p aria-live="polite" className="mb-3 text-sm text-slate-600">
        Showing {results.length} of {assets.length} assets
      </p>
      <AssetTable assets={results} />
    </div>
  );
}
`;

files["src/features/assets/components/AssetDetails.tsx"] = `import type { Asset } from "@/types/asset";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "./StatusBadge";
import { capitalize, formatDate } from "@/lib/utils";

export function AssetDetails({ asset }: { asset: Asset }) {
  const rows: Array<[string, string]> = [
    ["Asset ID", asset.id],
    ["Type", asset.type],
    ["Segment", capitalize(asset.segment)],
    ["Location", asset.location],
    ["Last maintenance", formatDate(asset.lastMaintenance)],
    ["Next maintenance", formatDate(asset.nextMaintenance)],
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Asset information</h2>
          <StatusBadge status={asset.status} />
        </div>
        <dl className="mt-4 divide-y divide-slate-100">
          {rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-2 py-2 text-sm">
              <dt className="text-slate-500">{k}</dt>
              <dd className="font-medium text-slate-900">{v}</dd>
            </div>
          ))}
        </dl>
      </Card>
      <Card>
        <h2 className="text-lg font-bold text-slate-900">Maintenance history</h2>
        <ol className="mt-4 space-y-3">
          {asset.history.map((h) => (
            <li key={h.date + h.activity} className="border-l-2 border-teal-500 pl-3 text-sm">
              <p className="font-medium text-slate-900">{formatDate(h.date)}</p>
              <p className="text-slate-600">{h.activity}</p>
            </li>
          ))}
        </ol>
      </Card>
    </div>
  );
}
`;

/* ------------------------------------------------------------------ */
/* App routes                                                          */
/* ------------------------------------------------------------------ */
files["src/app/globals.css"] = `@import "tailwindcss";

:root {
  --es-navy: #0f172a;
  --es-teal: #0d9488;
  --es-orange: #f97316;
}

html {
  scroll-behavior: smooth;
}

body {
  background: #ffffff;
  color: var(--es-navy);
  font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
}
`;

files["src/app/layout.tsx"] = `import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: { default: "EnergySphere", template: "%s | EnergySphere" },
  description: "Oil and Gas Digital Experience Platform - a Next.js proof of concept.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
`;

files["src/app/page.tsx"] = `import Link from "next/link";
import { industries } from "@/data/industries";
import { IndustryCard } from "@/features/industry/components/IndustryCard";

export default function HomePage() {
  return (
    <>
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
          <p className="text-sm font-semibold uppercase tracking-widest text-orange-400">Oil and Gas Digital Experience</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
            Explore the energy value chain, from reservoir to retail.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            EnergySphere explains how upstream, midstream and downstream operations work and how digital
            technologies such as IoT, AI and digital twins transform them.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/industry" className="rounded-md bg-orange-500 px-5 py-3 font-semibold text-slate-900 hover:bg-orange-400">
              Explore the industry
            </Link>
            <Link href="/assets" className="rounded-md px-5 py-3 font-semibold ring-1 ring-white/40 hover:bg-white/10">
              Open Asset Explorer
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">The Oil and Gas value chain</h2>
        <p className="mt-2 max-w-3xl text-slate-600">
          The industry is commonly divided into three connected segments. Hydrocarbons are produced upstream,
          transported and stored midstream, and refined and sold downstream.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {industries.map((industry) => (
            <IndustryCard key={industry.id} industry={industry} />
          ))}
        </div>
      </section>
    </>
  );
}
`;

files["src/app/not-found.tsx"] = `import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <p className="text-sm font-semibold text-orange-600">404</p>
      <h1 className="mt-2 text-3xl font-bold text-slate-900">Page not found</h1>
      <p className="mt-3 text-slate-600">The page or record you are looking for does not exist.</p>
      <Link href="/" className="mt-6 inline-block rounded-md bg-slate-900 px-5 py-3 font-medium text-white">
        Back to home
      </Link>
    </div>
  );
}
`;

files["src/app/industry/page.tsx"] = `import type { Metadata } from "next";
import { industries } from "@/data/industries";
import { IndustryCard } from "@/features/industry/components/IndustryCard";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Industry Explorer" };

export default function IndustryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <PageHeader
        eyebrow="Industry Explorer"
        title="Upstream, midstream and downstream"
        description="Each segment has distinct operations, assets and challenges. Select a segment to explore it in depth."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {industries.map((i) => (
          <IndustryCard key={i.id} industry={i} />
        ))}
      </div>
    </div>
  );
}
`;

files["src/app/industry/[segment]/page.tsx"] = `import Link from "next/link";
import { notFound } from "next/navigation";
import { industries, getIndustry } from "@/data/industries";
import { getSolution } from "@/data/solutions";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";

export function generateStaticParams() {
  return industries.map((i) => ({ segment: i.id }));
}

export default async function SegmentPage({ params }: { params: Promise<{ segment: string }> }) {
  const { segment } = await params;
  const industry = getIndustry(segment);
  if (!industry) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <Link href="/industry" className="text-sm font-medium text-teal-700 hover:underline">&larr; All segments</Link>
      <PageHeader eyebrow={industry.tagline} title={industry.title} description={industry.description} />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-lg font-bold text-slate-900">Key activities</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-700">
            {industry.activities.map((a) => <li key={a}>{a}</li>)}
          </ul>
        </Card>
        <Card>
          <h2 className="text-lg font-bold text-slate-900">Typical assets and facilities</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-700">
            {industry.examples.map((e) => <li key={e}>{e}</li>)}
          </ul>
        </Card>
      </div>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">Challenges and digital opportunities</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {industry.challenges.map((c) => {
          const solution = getSolution(c.solutionSlug);
          return (
            <Card key={c.title}>
              <h3 className="font-bold text-slate-900">{c.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{c.impact}</p>
              {solution && (
                <Link href={"/solutions/" + solution.slug} className="mt-4 inline-block text-sm font-medium text-orange-600 hover:underline">
                  Solution: {solution.title} &rarr;
                </Link>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
`;

files["src/app/solutions/page.tsx"] = `import type { Metadata } from "next";
import { solutions } from "@/data/solutions";
import { PageHeader } from "@/components/ui/PageHeader";
import { SolutionsExplorer } from "@/features/solutions/components/SolutionsExplorer";

export const metadata: Metadata = { title: "Digital Solutions" };

export default function SolutionsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <PageHeader
        eyebrow="Digital Solutions"
        title="Technology across the value chain"
        description="How digital capabilities address real operational challenges in Oil and Gas."
      />
      <SolutionsExplorer solutions={solutions} />
    </div>
  );
}
`;

files["src/app/solutions/[slug]/page.tsx"] = `import Link from "next/link";
import { notFound } from "next/navigation";
import { solutions, getSolution } from "@/data/solutions";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { capitalize } from "@/lib/utils";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Link href="/solutions" className="text-sm font-medium text-teal-700 hover:underline">&larr; All solutions</Link>
      <PageHeader eyebrow="Digital Solution" title={solution.title} description={solution.summary} />
      <div className="mb-6 flex flex-wrap gap-2">
        {solution.segments.map((s) => <Badge key={s} tone="teal">{capitalize(s)}</Badge>)}
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-3">
          <h2 className="text-lg font-bold text-slate-900">Example use case</h2>
          <p className="mt-2 text-slate-700">{solution.useCase}</p>
        </Card>
        <Card>
          <h2 className="font-bold text-slate-900">Technologies</h2>
          <ul className="mt-2 list-disc pl-5 text-sm text-slate-700">
            {solution.technologies.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </Card>
        <Card className="md:col-span-2">
          <h2 className="font-bold text-slate-900">Business benefits</h2>
          <ul className="mt-2 list-disc pl-5 text-sm text-slate-700">
            {solution.benefits.map((b) => <li key={b}>{b}</li>)}
          </ul>
        </Card>
      </div>
    </div>
  );
}
`;

files["src/app/assets/page.tsx"] = `import type { Metadata } from "next";
import { assets, assetTypes } from "@/data/assets";
import { PageHeader } from "@/components/ui/PageHeader";
import { SimulatedDataNotice } from "@/components/ui/SimulatedDataNotice";
import { AssetExplorer } from "@/features/assets/components/AssetExplorer";

export const metadata: Metadata = { title: "Asset Explorer" };

export default function AssetsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <PageHeader
        eyebrow="Asset Explorer"
        title="Oil and Gas asset inventory"
        description="Search and filter wells, pumps, pipelines, tanks and process units across the value chain."
      />
      <SimulatedDataNotice />
      <AssetExplorer assets={assets} types={assetTypes} />
    </div>
  );
}
`;

files["src/app/assets/[id]/page.tsx"] = `import Link from "next/link";
import { notFound } from "next/navigation";
import { assets, getAssetById } from "@/data/assets";
import { PageHeader } from "@/components/ui/PageHeader";
import { SimulatedDataNotice } from "@/components/ui/SimulatedDataNotice";
import { AssetDetails } from "@/features/assets/components/AssetDetails";

export function generateStaticParams() {
  return assets.map((a) => ({ id: a.id }));
}

export default async function AssetPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const asset = getAssetById(id);
  if (!asset) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <Link href="/assets" className="text-sm font-medium text-teal-700 hover:underline">&larr; Back to Asset Explorer</Link>
      <PageHeader eyebrow={asset.type} title={asset.name} description={asset.location} />
      <SimulatedDataNotice />
      <AssetDetails asset={asset} />
    </div>
  );
}
`;

function placeholder(route, title, text) {
  files["src/app/" + route + "/page.tsx"] = `import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "${title}" };

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <PageHeader eyebrow="Coming in Release 2" title="${title}" description="${text}" />
    </div>
  );
}
`;
}
placeholder("dashboard", "Operational Dashboard", "KPIs and charts for simulated asset status and production (bbl/d, MMscf/d).");
placeholder("knowledge", "Knowledge Center", "A searchable glossary of Oil and Gas terminology.");

files["src/app/about/page.tsx"] = `import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = { title: "About" };

const stack = ["Next.js (App Router)", "React", "TypeScript", "Tailwind CSS"];
const roadmap = [
  "Release 2: Operational dashboard, knowledge center, simulated status updates",
  "Release 3: Backend APIs, database, authentication and role-based access",
  "Future: Angular version of the front end",
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <PageHeader
        eyebrow="About this POC"
        title="Why EnergySphere?"
        description="A proof of concept showcasing modern front-end engineering applied to the Oil and Gas industry."
      />
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <h2 className="font-bold text-slate-900">Technology stack</h2>
          <ul className="mt-2 list-disc pl-5 text-slate-700">{stack.map((s) => <li key={s}>{s}</li>)}</ul>
        </Card>
        <Card>
          <h2 className="font-bold text-slate-900">Roadmap</h2>
          <ul className="mt-2 list-disc pl-5 text-slate-700">{roadmap.map((r) => <li key={r}>{r}</li>)}</ul>
        </Card>
      </div>
    </div>
  );
}
`;

files["README.md"] = `# EnergySphere

Oil and Gas Digital Experience Platform - a Next.js proof of concept.

> All operational and asset data in this project is simulated. Not an official product.

## Tech stack
Next.js (App Router), React, TypeScript, Tailwind CSS.

## Getting started
\`\`\`bash
npm install
npm run dev
\`\`\`
Open http://localhost:3000

## Scripts
- \`npm run dev\` - development server
- \`npm run build\` - production build
- \`npm run lint\` - lint checks

## Release 1 features
- Home page with value-chain overview
- Industry Explorer (upstream / midstream / downstream) with challenges
- Digital Solutions with segment filter and detail pages
- Asset Explorer with search, filters, empty state and detail pages

## Architecture
- \`src/app\` - routes and layouts
- \`src/components\` - shared layout and UI
- \`src/features\` - feature-specific components and logic
- \`src/data\` - typed synthetic datasets
- \`src/types\` - domain models (portable to Angular)

## Roadmap
Release 2: dashboard, knowledge center, simulated status updates.
Release 3: APIs, database, authentication.
`;

/* ------------------------------------------------------------------ */
/* Write files                                                         */
/* ------------------------------------------------------------------ */
for (const dir of ["public/images/industry", "public/images/assets", "public/images/solutions"]) {
  fs.mkdirSync(path.join(root, dir), { recursive: true });
}

// Remove default create-next-app SVGs only if untouched placeholders
let count = 0;
for (const [rel, content] of Object.entries(files)) {
  const target = path.join(root, rel);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  const existed = fs.existsSync(target);
  fs.writeFileSync(target, content, "utf8");
  console.log((existed ? "updated  " : "created  ") + rel);
  count++;
}
console.log("\nEnergySphere scaffold complete: " + count + " files written.");
console.log("Next: npm run dev  ->  http://localhost:3000");
