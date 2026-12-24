import Link from "next/link";
import { notFound } from "next/navigation";
import { industries, getIndustry } from "@/data/industries";
import { getSolution } from "@/data/solutions";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";

export function generateStaticParams() {
  return industries.map((i) => ({ segment: i.id }));
}

export default async function SegmentPage({ params }: { params: Promise<{ segment: string }> }) {
  const { segment } = await params;
  const industry = getIndustry(segment);
  if (!industry) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <Link href="/industry" className="text-sm font-medium text-teal-700 hover:underline">&larr; All segments</Link>
      <PageHeader eyebrow={industry.tagline} title={industry.title} description={industry.description} />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-lg font-bold text-slate-900">Key activities</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-700">
            {industry.activities.map((a) => <li key={a}>{a}</li>)}
          </ul>
        </Card>
        <Card>
          <h2 className="text-lg font-bold text-slate-900">Typical assets and facilities</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-700">
            {industry.examples.map((e) => <li key={e}>{e}</li>)}
          </ul>
        </Card>
      </div>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">Challenges and digital opportunities</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {industry.challenges.map((c) => {
          const solution = getSolution(c.solutionSlug);
          return (
            <Card key={c.title}>
              <h3 className="font-bold text-slate-900">{c.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{c.impact}</p>
              {solution && (
                <Link href={"/solutions/" + solution.slug} className="mt-4 inline-block text-sm font-medium text-orange-600 hover:underline">
                  Solution: {solution.title} &rarr;
                </Link>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
