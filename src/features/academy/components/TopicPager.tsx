import Link from "next/link";
import type { AcademyTopic } from "@/types/academy";

export function TopicPager({ previous, next }: { previous?: AcademyTopic; next?: AcademyTopic }) {
  return (
    <nav aria-label="Module navigation" className="grid gap-4 sm:grid-cols-2">
      {previous ? (
        <Link href={"/academy/" + previous.slug} className="rounded-2xl border border-slate-200 p-6 transition hover:border-teal-500 hover:shadow-md">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">&larr; Previous module</span>
          <span className="mt-2 block text-lg font-bold text-navy-900">{previous.title}</span>
        </Link>
      ) : (
        <Link href="/academy" className="rounded-2xl border border-slate-200 p-6 transition hover:border-teal-500 hover:shadow-md">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">&larr; Back</span>
          <span className="mt-2 block text-lg font-bold text-navy-900">All modules</span>
        </Link>
      )}
      {next ? (
        <Link href={"/academy/" + next.slug} className="rounded-2xl bg-navy-900 p-6 text-right text-white transition hover:bg-navy-800">
          <span className="text-xs font-semibold uppercase tracking-wider text-flame-400">Next module &rarr;</span>
          <span className="mt-2 block text-lg font-bold">{next.title}</span>
        </Link>
      ) : (
        <Link href="/assets" className="rounded-2xl bg-navy-900 p-6 text-right text-white transition hover:bg-navy-800">
          <span className="text-xs font-semibold uppercase tracking-wider text-flame-400">Course complete &rarr;</span>
          <span className="mt-2 block text-lg font-bold">Explore the Asset Explorer</span>
        </Link>
      )}
    </nav>
  );
}
