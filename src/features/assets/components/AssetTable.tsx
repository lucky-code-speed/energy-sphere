import Link from "next/link";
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
