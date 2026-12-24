/** SIMULATED DATA - used by the Release 2 dashboard. */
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
