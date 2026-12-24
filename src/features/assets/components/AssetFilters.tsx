"use client";

import type { AssetFilterState } from "../utils/filterAssets";

interface Props {
  filters: AssetFilterState;
  types: string[];
  onChange: (next: AssetFilterState) => void;
  onReset: () => void;
}

const field = "mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500";

export function AssetFilters({ filters, types, onChange, onReset }: Props) {
  return (
    <form className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" onSubmit={(e) => e.preventDefault()}>
      <label className="text-sm font-medium text-slate-700">
        Search name or ID
        <input
          type="search"
          className={field}
          value={filters.query}
          placeholder="e.g. UP-ESP-003"
          onChange={(e) => onChange({ ...filters, query: e.target.value })}
        />
      </label>
      <label className="text-sm font-medium text-slate-700">
        Equipment type
        <select className={field} value={filters.type} onChange={(e) => onChange({ ...filters, type: e.target.value })}>
          <option value="all">All types</option>
          {types.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="text-sm font-medium text-slate-700">
        Status
        <select
          className={field}
          value={filters.status}
          onChange={(e) => onChange({ ...filters, status: e.target.value as AssetFilterState["status"] })}
        >
          <option value="all">All statuses</option>
          <option value="operational">Operational</option>
          <option value="maintenance">Maintenance</option>
          <option value="offline">Offline</option>
        </select>
      </label>
      <div className="flex items-end">
        <button
          type="button"
          onClick={onReset}
          className="w-full rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
        >
          Reset filters
        </button>
      </div>
    </form>
  );
}
