import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Knowledge Center" };

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <PageHeader eyebrow="Coming in Release 2" title="Knowledge Center" description="A searchable glossary of Oil and Gas terminology." />
    </div>
  );
}
