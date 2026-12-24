import Link from "next/link";
import { notFound } from "next/navigation";
import { solutions, getSolution } from "@/data/solutions";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { capitalize } from "@/lib/utils";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Link href="/solutions" className="text-sm font-medium text-teal-700 hover:underline">&larr; All solutions</Link>
      <PageHeader eyebrow="Digital Solution" title={solution.title} description={solution.summary} />
      <div className="mb-6 flex flex-wrap gap-2">
        {solution.segments.map((s) => <Badge key={s} tone="teal">{capitalize(s)}</Badge>)}
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-3">
          <h2 className="text-lg font-bold text-slate-900">Example use case</h2>
          <p className="mt-2 text-slate-700">{solution.useCase}</p>
        </Card>
        <Card>
          <h2 className="font-bold text-slate-900">Technologies</h2>
          <ul className="mt-2 list-disc pl-5 text-sm text-slate-700">
            {solution.technologies.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </Card>
        <Card className="md:col-span-2">
          <h2 className="font-bold text-slate-900">Business benefits</h2>
          <ul className="mt-2 list-disc pl-5 text-sm text-slate-700">
            {solution.benefits.map((b) => <li key={b}>{b}</li>)}
          </ul>
        </Card>
      </div>
    </div>
  );
}
