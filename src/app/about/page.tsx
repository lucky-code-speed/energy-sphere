import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = { title: "About" };

const stack = ["Next.js (App Router)", "React", "TypeScript", "Tailwind CSS"];
const roadmap = [
  "Release 2: Operational dashboard, knowledge center, simulated status updates",
  "Release 3: Backend APIs, database, authentication and role-based access",
  "Future: Angular version of the front end",
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <PageHeader
        eyebrow="About this POC"
        title="Why EnergySphere?"
        description="A proof of concept showcasing modern front-end engineering applied to the Oil and Gas industry."
      />
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <h2 className="font-bold text-slate-900">Technology stack</h2>
          <ul className="mt-2 list-disc pl-5 text-slate-700">{stack.map((s) => <li key={s}>{s}</li>)}</ul>
        </Card>
        <Card>
          <h2 className="font-bold text-slate-900">Roadmap</h2>
          <ul className="mt-2 list-disc pl-5 text-slate-700">{roadmap.map((r) => <li key={r}>{r}</li>)}</ul>
        </Card>
      </div>
    </div>
  );
}
