import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { academyTopics, getAdjacentTopics, getTopic } from "@/data/academy";
import { getSolution } from "@/data/solutions";
import { TopicHero } from "@/features/academy/components/TopicHero";
import { TopicSubNav } from "@/features/academy/components/TopicSubNav";
import { KeyFacts } from "@/features/academy/components/KeyFacts";
import { ProcessStages } from "@/features/academy/components/ProcessStages";
import { EquipmentTable } from "@/features/academy/components/EquipmentTable";
import { BusinessPanel } from "@/features/academy/components/BusinessPanel";
import { TopicPager } from "@/features/academy/components/TopicPager";
import { DiagramRenderer } from "@/features/academy/diagrams/DiagramRenderer";
import { SectionHeading } from "@/components/ui/SectionHeading";

type PageProps = { params: Promise<{ topic: string }> };

export function generateStaticParams() {
  return academyTopics.map((t) => ({ topic: t.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { topic } = await params;
  const t = getTopic(topic);
  return t ? { title: t.title, description: t.summary } : { title: "Module not found" };
}

export default async function TopicPage({ params }: PageProps) {
  const { topic: slug } = await params;
  const topic = getTopic(slug);
  if (!topic) notFound();

  const { previous, next } = getAdjacentTopics(topic.slug);

  return (
    <>
      <TopicHero topic={topic} totalModules={academyTopics.length} />
      <TopicSubNav />

      {/* Overview */}
      <section id="overview" className="scroll-mt-28 py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionHeading eyebrow="Overview" title="What happens here" />
            <div className="space-y-4 text-lg leading-relaxed text-slate-700">
              {topic.intro.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </div>
          <aside aria-label="Did you know" className="self-start rounded-3xl border border-flame-500/30 bg-orange-50 p-6">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-flame-500">Did you know?</p>
            <ul className="mt-4 space-y-4 text-slate-700">
              {topic.didYouKnow.map((d) => (
                <li key={d.slice(0, 40)} className="border-l-4 border-flame-500 pl-3">
                  {d}
                </li>
              ))}
            </ul>
          </aside>
        </div>
        <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6">
          <KeyFacts facts={topic.keyFacts} />
        </div>
      </section>

      {/* Process */}
      <section id="process" className="scroll-mt-28 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Process" title="Step by step" description="The main stages, in the order they happen." />
          <ProcessStages stages={topic.stages} />
        </div>
      </section>

      {/* Diagrams */}
      <section id="diagrams" className="scroll-mt-28 py-16">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6">
          <SectionHeading eyebrow="Diagrams" title="See how it flows" />
          {topic.diagrams.map((d) => (
            <figure key={d.key} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-xl font-bold text-navy-900">{d.title}</h3>
              <figcaption className="mt-1 text-sm text-slate-600">{d.caption}</figcaption>
              <div className="mt-6">
                <DiagramRenderer diagramKey={d.key} />
              </div>
            </figure>
          ))}
        </div>
      </section>

      {/* Equipment */}
      <section id="equipment" className="scroll-mt-28 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Equipment"
            title="The assets that do the work"
            description="What each piece of equipment does, where it is used, and what engineers watch closely."
          />
          <EquipmentTable items={topic.equipment} />
        </div>
      </section>

      {/* Engineering and safety */}
      <section id="engineering" className="scroll-mt-28 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Engineering"
            title="The disciplines behind the operations"
            description="Each area of engineering solves a different problem in keeping operations safe, reliable and efficient."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {topic.engineering.map((e) => (
              <div key={e.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold text-navy-900">{e.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{e.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-3xl bg-navy-900 p-8 text-white">
            <h3 className="text-lg font-bold">
              <span className="text-flame-400">Safety first:</span> main hazards and risks
            </h3>
            <ul className="mt-4 grid gap-3 text-sm text-slate-200 sm:grid-cols-2">
              {topic.safety.map((s) => (
                <li key={s} className="flex gap-2">
                  <span aria-hidden="true" className="text-flame-400">
                    &#9650;
                  </span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Business */}
      <section id="business" className="scroll-mt-28 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Business" title="How this part of the industry makes money" />
          <BusinessPanel business={topic.business} />
        </div>
      </section>

      {/* Digital */}
      <section id="digital" className="scroll-mt-28 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Digital" title="Where technology adds value" />
          <div className="grid gap-5 md:grid-cols-3">
            {topic.digital.map((d) => {
              const solution = getSolution(d.solutionSlug);
              if (!solution) return null;
              return (
                <Link
                  key={d.solutionSlug}
                  href={"/solutions/" + solution.slug}
                  className="group rounded-2xl border border-slate-200 p-6 transition hover:border-teal-500 hover:shadow-lg"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-teal-700">Digital solution</p>
                  <h3 className="mt-2 text-lg font-bold text-navy-900">{solution.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{d.text}</p>
                  <span className="mt-4 inline-block text-sm font-semibold text-flame-500 group-hover:underline">
                    Learn more &rarr;
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mt-16">
            <TopicPager previous={previous} next={next} />
          </div>
        </div>
      </section>
    </>
  );
}
