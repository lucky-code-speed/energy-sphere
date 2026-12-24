export type AssetStatus = "operational" | "maintenance" | "offline";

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
