import type { Asset, AssetStatus, IndustrySegment } from "@/types/asset";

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
