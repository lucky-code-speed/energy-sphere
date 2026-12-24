import type { Metadata } from "next";
import { solutions } from "@/data/solutions";
import { PageHeader } from "@/components/ui/PageHeader";
import { SolutionsExplorer } from "@/features/solutions/components/SolutionsExplorer";

export const metadata: Metadata = { title: "Digital Solutions" };

export default function SolutionsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <PageHeader
        eyebrow="Digital Solutions"
        title="Technology across the value chain"
        description="How digital capabilities address real operational challenges in Oil and Gas."
      />
      <SolutionsExplorer solutions={solutions} />
    </div>
  );
}
