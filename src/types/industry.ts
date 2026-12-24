import type { IndustrySegment } from "./asset";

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
