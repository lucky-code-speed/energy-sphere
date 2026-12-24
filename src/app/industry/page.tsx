import type { Metadata } from "next";
import { industries } from "@/data/industries";
import { IndustryCard } from "@/features/industry/components/IndustryCard";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Industry Explorer" };

export default function IndustryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <PageHeader
        eyebrow="Industry Explorer"
        title="Upstream, midstream and downstream"
        description="Each segment has distinct operations, assets and challenges. Select a segment to explore it in depth."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {industries.map((i) => (
          <IndustryCard key={i.id} industry={i} />
        ))}
      </div>
    </div>
  );
}
