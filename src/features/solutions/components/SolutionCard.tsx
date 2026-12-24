import Link from "next/link";
import type { DigitalSolution } from "@/types/solution";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { capitalize } from "@/lib/utils";

export function SolutionCard({ solution }: { solution: DigitalSolution }) {
  return (
    <Card className="flex flex-col">
      <h3 className="text-lg font-bold text-slate-900">{solution.title}</h3>
      <p className="mt-2 flex-1 text-slate-600">{solution.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {solution.segments.map((s) => (
          <Badge key={s} tone="teal">{capitalize(s)}</Badge>
        ))}
      </div>
      <Link href={"/solutions/" + solution.slug} className="mt-4 font-medium text-orange-600 hover:underline">
        View details &rarr;
      </Link>
    </Card>
  );
}
