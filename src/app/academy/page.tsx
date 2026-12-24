import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { academyTopics } from "@/data/academy";
import { images } from "@/data/media";
import { TopicCard } from "@/features/academy/components/TopicCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Value Chain Academy",
  description: "Learn how the Oil and Gas industry works, from exploration to the fuel pump.",
};

const learningOutcomes = [
  "Explain each stage of the value chain and how they connect",
  "Recognise the key equipment and what it does",
  "Understand the engineering disciplines behind each stage",
  "Describe how each segment makes money and which KPIs matter",
  "Spot where digital technology creates value",
];

export default function AcademyPage() {
  const totalStages = academyTopics.reduce((n, t) => n + t.stages.length, 0);
  const totalEquipment = academyTopics.reduce((n, t) => n + t.equipment.length, 0);
  const totalDiagrams = academyTopics.reduce((n, t) => n + t.diagrams.length, 0);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-950 text-white">
        <Image src={images.controlRoom.src} alt={images.controlRoom.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{ background: "linear-gradient(90deg, rgba(7,13,26,0.96) 0%, rgba(7,13,26,0.85) 55%, rgba(7,13,26,0.55) 100%)" }}
        />
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-flame-400">Value Chain Academy</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">
            Learn how Oil and Gas really works, one module at a time.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            Five modules take you from finding oil underground to selling fuel at the pump. Each covers the process, the
            equipment, the engineering and the business.
          </p>
          <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-6 border-t border-white/15 pt-6 sm:grid-cols-4">
            {[
              [String(academyTopics.length), "Modules"],
              [String(totalStages), "Process stages"],
              [String(totalEquipment), "Equipment types"],
              [String(totalDiagrams), "Diagrams and charts"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="text-3xl font-bold">{value}</dd>
                <dd className="mt-1 text-xs text-slate-400">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Learning path"
            title="Five modules along the value chain"
            description="Follow them in order for the full story, or jump to the segment you need."
          />
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {academyTopics.map((t, i) => (
              <li key={t.slug}>
                <Reveal delay={i * 80} className="h-full">
                  <TopicCard topic={t} />
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="What you will learn" title="By the end of the Academy you will be able to" />
            <ul className="space-y-3">
              {learningOutcomes.map((o) => (
                <li key={o} className="flex gap-3 text-slate-700">
                  <span aria-hidden="true" className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-500 text-xs font-bold text-white">
                    &#10003;
                  </span>
                  {o}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-navy-900 p-8 text-white">
            <h2 className="text-2xl font-bold">How each module is structured</h2>
            <ol className="mt-6 space-y-4 text-slate-200">
              {[
                ["Overview", "What this part of the industry does, with key facts"],
                ["Process", "Step-by-step stages, with images"],
                ["Diagrams", "Visual explanations of how things flow"],
                ["Equipment", "Key assets, their roles and engineering notes"],
                ["Engineering and safety", "The disciplines and risks behind the operations"],
                ["Business", "How money is made, cost drivers and KPIs"],
                ["Digital", "Where technology adds value"],
              ].map(([title, text], i) => (
                <li key={title} className="flex gap-4">
                  <span className="font-bold text-flame-400">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="font-semibold text-white">{title}: </span>
                    {text}
                  </span>
                </li>
              ))}
            </ol>
            <Link href={"/academy/" + academyTopics[0].slug} className="mt-8 inline-block rounded-full bg-flame-500 px-6 py-3 font-semibold text-navy-950 hover:bg-flame-400">
              Start with Module 1
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
