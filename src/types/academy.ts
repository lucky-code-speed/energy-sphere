import type { IndustrySegment } from "./asset";
import type { ImageKey } from "@/data/media";

export type TopicSlug = "upstream" | "midstream" | "refining" | "distribution" | "marketing";

export type DiagramKey =
  | "well-cross-section"
  | "midstream-network"
  | "distillation-column"
  | "before-after-refining"
  | "distribution-network"
  | "price-breakdown";

export interface KeyFact {
  value: string;
  label: string;
  source?: string;
  sourceUrl?: string;
}

export interface ProcessStage {
  title: string;
  description: string;
  points: string[];
  image?: ImageKey;
}

export interface TopicDiagram {
  key: DiagramKey;
  title: string;
  caption: string;
}

export interface EquipmentItem {
  name: string;
  role: string;
  whereUsed: string;
  engineeringNote: string;
}

export interface FocusArea {
  title: string;
  text: string;
}

export interface Kpi {
  name: string;
  definition: string;
  whyItMatters: string;
}

export interface BusinessView {
  model: string;
  revenueDrivers: string[];
  costDrivers: string[];
  kpis: Kpi[];
}

export interface DigitalLink {
  solutionSlug: string;
  text: string;
}

export interface AcademyTopic {
  slug: TopicSlug;
  order: number;
  title: string;
  segment: IndustrySegment;
  tagline: string;
  summary: string;
  heroImage: ImageKey;
  intro: string[];
  keyFacts: KeyFact[];
  stages: ProcessStage[];
  diagrams: TopicDiagram[];
  equipment: EquipmentItem[];
  engineering: FocusArea[];
  safety: string[];
  business: BusinessView;
  digital: DigitalLink[];
  didYouKnow: string[];
}
