import Link from "next/link";
import type { Industry } from "@/types/industry";
import { Card } from "@/components/ui/Card";

export function IndustryCard({ industry }: { industry: Industry }) {
  return (
    <Card className="flex flex-col">
      <p className="text-sm font-semibold text-teal-700">{industry.tagline}</p>
      <h3 className="mt-1 text-xl font-bold text-slate-900">{industry.title}</h3>
      <p className="mt-3 flex-1 text-slate-600">{industry.description}</p>
      <Link href={"/industry/" + industry.id} className="mt-4 font-medium text-orange-600 hover:underline">
        Explore {industry.title} &rarr;
      </Link>
    </Card>
  );
}
