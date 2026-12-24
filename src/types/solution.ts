import type { IndustrySegment } from "./asset";

export interface DigitalSolution {
  slug: string;
  title: string;
  summary: string;
  useCase: string;
  segments: IndustrySegment[];
  technologies: string[];
  benefits: string[];
}
