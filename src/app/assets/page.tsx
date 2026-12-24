import type { Metadata } from "next";
import { assets, assetTypes } from "@/data/assets";
import { PageHeader } from "@/components/ui/PageHeader";
import { SimulatedDataNotice } from "@/components/ui/SimulatedDataNotice";
import { AssetExplorer } from "@/features/assets/components/AssetExplorer";

export const metadata: Metadata = { title: "Asset Explorer" };

export default function AssetsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <PageHeader
        eyebrow="Asset Explorer"
        title="Oil and Gas asset inventory"
        description="Search and filter wells, pumps, pipelines, tanks and process units across the value chain."
      />
      <SimulatedDataNotice />
      <AssetExplorer assets={assets} types={assetTypes} />
    </div>
  );
}
