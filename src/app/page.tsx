import Link from "next/link";
import { industries } from "@/data/industries";
import { IndustryCard } from "@/features/industry/components/IndustryCard";

export default function HomePage() {
  return (
    <>
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
          <p className="text-sm font-semibold uppercase tracking-widest text-orange-400">Oil and Gas Digital Experience</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
            Explore the energy value chain, from reservoir to retail.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            EnergySphere explains how upstream, midstream and downstream operations work and how digital
            technologies such as IoT, AI and digital twins transform them.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/industry" className="rounded-md bg-orange-500 px-5 py-3 font-semibold text-slate-900 hover:bg-orange-400">
              Explore the industry
            </Link>
            <Link href="/assets" className="rounded-md px-5 py-3 font-semibold ring-1 ring-white/40 hover:bg-white/10">
              Open Asset Explorer
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">The Oil and Gas value chain</h2>
        <p className="mt-2 max-w-3xl text-slate-600">
          The industry is commonly divided into three connected segments. Hydrocarbons are produced upstream,
          transported and stored midstream, and refined and sold downstream.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {industries.map((industry) => (
            <IndustryCard key={industry.id} industry={industry} />
          ))}
        </div>
      </section>
    </>
  );
}
