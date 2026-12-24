import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Operational Dashboard" };

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <PageHeader eyebrow="Coming in Release 2" title="Operational Dashboard" description="KPIs and charts for simulated asset status and production (bbl/d, MMscf/d)." />
    </div>
  );
}
