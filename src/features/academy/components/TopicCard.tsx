import Image from "next/image";
import Link from "next/link";
import type { AcademyTopic } from "@/types/academy";
import { images } from "@/data/media";
import { capitalize } from "@/lib/utils";

export function TopicCard({ topic }: { topic: AcademyTopic }) {
  const img = images[topic.heroImage];
  return (
    <Link
      href={"/academy/" + topic.slug}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-400"
    >
      <div className="relative h-52">
        <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
        <span className="absolute left-4 top-4 rounded-full bg-navy-950/85 px-3 py-1 text-xs font-bold text-white">
          Module {topic.order}
        </span>
        <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-navy-900">
          {capitalize(topic.segment)}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-navy-900">{topic.title}</h3>
        <p className="mt-2 flex-1 text-slate-600">{topic.summary}</p>
        <p className="mt-4 text-xs text-slate-500">
          {topic.stages.length} process stages · {topic.equipment.length} equipment types · {topic.business.kpis.length} KPIs
        </p>
        <span className="mt-4 inline-flex items-center gap-2 font-semibold text-flame-500">
          Start module
          <span aria-hidden="true" className="transition group-hover:translate-x-1">
            &rarr;
          </span>
        </span>
      </div>
    </Link>
  );
}
