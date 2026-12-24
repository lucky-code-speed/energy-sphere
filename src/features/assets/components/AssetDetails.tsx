import type { Asset } from "@/types/asset";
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
