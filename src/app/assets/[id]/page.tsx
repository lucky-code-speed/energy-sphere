import Link from "next/link";
import { notFound } from "next/navigation";
import { assets, getAssetById } from "@/data/assets";
import { PageHeader } from "@/components/ui/PageHeader";
import { SimulatedDataNotice } from "@/components/ui/SimulatedDataNotice";
import { AssetDetails } from "@/features/assets/components/AssetDetails";

export function generateStaticParams() {
  return assets.map((a) => ({ id: a.id }));
}

export default async function AssetPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const asset = getAssetById(id);
  if (!asset) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <Link href="/assets" className="text-sm font-medium text-teal-700 hover:underline">&larr; Back to Asset Explorer</Link>
      <PageHeader eyebrow={asset.type} title={asset.name} description={asset.location} />
      <SimulatedDataNotice />
      <AssetDetails asset={asset} />
    </div>
  );
}
