import Link from "next/link";
import { notFound } from "next/navigation";
import { industries, getIndustry } from "@/data/industries";
import { getSolution } from "@/data/solutions";
import { getTopic, topicsBySegment } from "@/data/academy";
import type { AcademyTopic } from "@/types/academy";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";

export function generateStaticParams() {
  return industries.map((i) => ({ segment: i.id }));
}

export default async function SegmentPage({ params }: { params: Promise<{ segment: string }> }) {
  const { segment } = await params;
  const industry = getIndustry(segment);
  if (!industry) notFound();

  const academyModules = topicsBySegment[industry.id]
    .map((slug) => getTopic(slug))
    .filter((t): t is AcademyTopic => t !== undefined);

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

      {academyModules.length > 0 && (
        <section aria-labelledby="go-deeper" className="mt-12 rounded-3xl bg-navy-900 p-8 text-white">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-flame-400">Value Chain Academy</p>
          <h2 id="go-deeper" className="mt-2 text-2xl font-bold">
            Go deeper into {industry.title.toLowerCase()}
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {academyModules.map((t) => (
              <li key={t.slug}>
                <Link
                  href={"/academy/" + t.slug}
                  className="block h-full rounded-2xl bg-white/5 p-5 transition hover:bg-white/10"
                >
                  <span className="text-xs text-slate-400">Module {t.order}</span>
                  <span className="mt-1 block font-semibold">{t.title}</span>
                  <span className="mt-3 block text-sm font-semibold text-teal-300">Open module &rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
