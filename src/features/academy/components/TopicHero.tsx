import Image from "next/image";
import Link from "next/link";
import type { AcademyTopic } from "@/types/academy";
import { images } from "@/data/media";

export function TopicHero({ topic, totalModules }: { topic: AcademyTopic; totalModules: number }) {
  const img = images[topic.heroImage];
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <Image src={img.src} alt={img.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{ background: "linear-gradient(90deg, rgba(7,13,26,0.95) 0%, rgba(7,13,26,0.8) 50%, rgba(7,13,26,0.45) 100%)" }}
      />
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-24">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-300">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/academy" className="hover:text-white">
                Academy
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-white">
              Module {topic.order}
            </li>
          </ol>
        </nav>
        <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-flame-400">
          Module {topic.order} of {totalModules}
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">{topic.title}</h1>
        <p className="mt-4 max-w-2xl text-xl text-teal-200">{topic.tagline}</p>
        <p className="mt-4 max-w-2xl text-slate-300">{topic.summary}</p>
      </div>
    </section>
  );
}
