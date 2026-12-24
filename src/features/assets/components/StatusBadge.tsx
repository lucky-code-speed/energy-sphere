import type { AssetStatus } from "@/types/asset";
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
