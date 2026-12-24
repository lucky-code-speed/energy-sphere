import type { AcademyTopic, TopicSlug } from "@/types/academy";
import { upstreamTopic } from "./upstream";
import { midstreamTopic } from "./midstream";
import { refiningTopic } from "./refining";
import { distributionTopic } from "./distribution";
import { marketingTopic } from "./marketing";

export const academyTopics: AcademyTopic[] = [
  upstreamTopic,
  midstreamTopic,
  refiningTopic,
  distributionTopic,
  marketingTopic,
].sort((a, b) => a.order - b.order);

export function getTopic(slug: string): AcademyTopic | undefined {
  return academyTopics.find((t) => t.slug === slug);
}

export function getAdjacentTopics(slug: TopicSlug) {
  const index = academyTopics.findIndex((t) => t.slug === slug);
  return {
    previous: index > 0 ? academyTopics[index - 1] : undefined,
    next: index >= 0 && index < academyTopics.length - 1 ? academyTopics[index + 1] : undefined,
  };
}

/** Which academy modules go deeper on each Industry Explorer segment. */
export const topicsBySegment = {
  upstream: ["upstream"],
  midstream: ["midstream"],
  downstream: ["refining", "distribution", "marketing"],
} as const satisfies Record<string, readonly TopicSlug[]>;

/**
 * Price build-up data for the marketing diagram.
 * Gasoline: January 2026, EIA data reported by API.
 * Diesel: September 2026, EIA Diesel Fuel Pump Components History.
 */
export interface PriceComponent {
  label: string;
  percent: number;
  color: string;
}

export interface PriceBreakdown {
  fuel: string;
  period: string;
  components: PriceComponent[];
  source: string;
  sourceUrl: string;
}

export const priceBreakdowns: PriceBreakdown[] = [
  {
    fuel: "Gasoline",
    period: "January 2026",
    components: [
      { label: "Crude oil", percent: 51, color: "#0b1426" },
      { label: "Refining", percent: 20, color: "#f97316" },
      { label: "Distribution and marketing", percent: 11, color: "#14b8a6" },
      { label: "Taxes", percent: 18, color: "#94a3b8" },
    ],
    source: "U.S. EIA data, reported by the American Petroleum Institute",
    sourceUrl: "https://www.api.org/news-policy-and-issues/news/2026/05/05/gas-prices-explained-what-goes-into-the-price-at-the-pump",
  },
  {
    fuel: "Diesel",
    period: "September 2026",
    components: [
      { label: "Crude oil", percent: 36, color: "#0b1426" },
      { label: "Refining", percent: 44, color: "#f97316" },
      { label: "Distribution and marketing", percent: 10.4, color: "#14b8a6" },
      { label: "Taxes", percent: 9.6, color: "#94a3b8" },
    ],
    source: "U.S. EIA Diesel Fuel Pump Components History, via dieselcostpergallon.com",
    sourceUrl: "https://www.eia.gov/petroleum/gasdiesel/",
  },
];
