"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { equipmentHighlights } from "@/data/home";
import { images } from "@/data/media";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { capitalize } from "@/lib/utils";

export function EquipmentShowcase() {
  const trackRef = useRef<HTMLUListElement>(null);

  const scrollBy = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 24 : 360;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section aria-labelledby="equipment-title" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            id="equipment-title"
            eyebrow="Equipment showcase"
            title="The machines that move energy"
            description="What each key piece of equipment does, how it works, and why operators care about it."
          />
          <div className="mb-12 flex gap-3">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="Previous equipment"
              className="h-12 w-12 rounded-full border border-slate-300 bg-white text-xl text-navy-900 transition hover:bg-navy-900 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              &larr;
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="Next equipment"
              className="h-12 w-12 rounded-full border border-slate-300 bg-white text-xl text-navy-900 transition hover:bg-navy-900 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              &rarr;
            </button>
          </div>
        </div>

        <ul
          ref={trackRef}
          className="es-no-scrollbar -mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6"
          aria-label="Equipment carousel"
        >
          {equipmentHighlights.map((eq) => {
            const img = images[eq.image];
            return (
              <li
                key={eq.name}
                className="w-[85%] shrink-0 snap-start overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm sm:w-[26rem]"
              >
                <div className="relative h-56">
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width: 640px) 26rem, 85vw" className="object-cover" />
                  <span className="absolute left-4 top-4 rounded-full bg-navy-950/80 px-3 py-1 text-xs font-semibold text-white">
                    {capitalize(eq.segment)}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-navy-900">{eq.name}</h3>
                  <p className="mt-1 font-medium text-teal-700">{eq.role}</p>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-500">How it works</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{eq.howItWorks}</p>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Why it matters</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{eq.whyItMatters}</p>
                </div>
              </li>
            );
          })}
        </ul>

        <p className="mt-6 text-sm text-slate-600">
          Want to see these assets in operation?{" "}
          <Link href="/assets" className="font-semibold text-flame-500 hover:underline">
            Browse the simulated asset inventory &rarr;
          </Link>
        </p>
      </div>
    </section>
  );
}
