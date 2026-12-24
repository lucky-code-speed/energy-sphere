"use client";

import { useMemo, useState } from "react";
import type { Asset } from "@/types/asset";
import { AssetFilters } from "./AssetFilters";
import { AssetTable } from "./AssetTable";
import { filterAssets, initialAssetFilters } from "../utils/filterAssets";

export function AssetExplorer({ assets, types }: { assets: Asset[]; types: string[] }) {
  const [filters, setFilters] = useState(initialAssetFilters);
  const results = useMemo(() => filterAssets(assets, filters), [assets, filters]);

  return (
    <div>
      <AssetFilters filters={filters} types={types} onChange={setFilters} onReset={() => setFilters(initialAssetFilters)} />
      <p aria-live="polite" className="mb-3 text-sm text-slate-600">
        Showing {results.length} of {assets.length} assets
      </p>
      <AssetTable assets={results} />
    </div>
  );
}
