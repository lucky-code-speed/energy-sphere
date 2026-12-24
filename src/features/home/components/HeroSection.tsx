import Image from "next/image";
import Link from "next/link";
import { images } from "@/data/media";
import { ValueChainFlow } from "./ValueChainFlow";
import { KpiTicker } from "./KpiTicker";

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-navy-950 text-white">
      <Image
        src={images.hero.src}
        alt={images.hero.alt}
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-right"
      />
      {/* Gradient keeps text readable over the photo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(90deg, rgba(7,13,26,0.96) 0%, rgba(7,13,26,0.82) 45%, rgba(7,13,26,0.35) 100%)",
        }}
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-20 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:pb-28 lg:pt-28">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-flame-400">
            <span className="h-2 w-2 rounded-full bg-flame-500" aria-hidden="true" />
            Oil and Gas Digital Experience
          </p>
          <h1 id="hero-title" className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            From reservoir to retail,
            <span className="block text-teal-300">see how energy really flows.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            Follow a barrel of oil from the rock to the fuel pump, explore the equipment that keeps it moving, and see how
            digital technology changes operations.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="#journey"
              className="rounded-full bg-flame-500 px-6 py-3 font-semibold text-navy-950 shadow-lg shadow-orange-500/20 transition hover:bg-flame-400"
            >
              Start the journey
            </Link>
            <Link
              href="/assets"
              className="rounded-full px-6 py-3 font-semibold ring-1 ring-white/40 transition hover:bg-white/10"
            >
              Open Asset Explorer
            </Link>
          </div>
          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-6">
            {[
              ["3", "Value chain segments"],
              ["7", "Steps in a barrel's journey"],
              ["20", "Simulated assets"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="text-3xl font-bold text-white">{value}</dd>
                <dd className="mt-1 text-xs text-slate-400">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="hidden lg:block">
          <ValueChainFlow />
        </div>
      </div>

      <KpiTicker />
    </section>
  );
}
