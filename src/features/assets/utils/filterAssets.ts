import type { Asset, AssetStatus } from "@/types/asset";

export interface AssetFilterState {
  query: string;
  type: string;
  status: AssetStatus | "all";
}

export const initialAssetFilters: AssetFilterState = { query: "", type: "all", status: "all" };

export function filterAssets(assets: Asset[], filters: AssetFilterState): Asset[] {
  const q = filters.query.trim().toLowerCase();
  return assets.filter((asset) => {
    const matchesQuery =
      q === "" || asset.name.toLowerCase().includes(q) || asset.id.toLowerCase().includes(q);
    const matchesType = filters.type === "all" || asset.type === filters.type;
    const matchesStatus = filters.status === "all" || asset.status === filters.status;
    return matchesQuery && matchesType && matchesStatus;
  });
}
