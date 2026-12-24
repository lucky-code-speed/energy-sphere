import Image from "next/image";
import Link from "next/link";
import { industries } from "@/data/industries";
import { segmentImages } from "@/data/media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function SegmentShowcase() {
  return (
    <section aria-labelledby="segments-title" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          id="segments-title"
          eyebrow="The value chain"
          title="Three segments, one connected industry"
          description="Upstream finds and produces, midstream moves and stores, downstream refines and sells. Explore each in depth."
        />
        <div className="grid gap-8 lg:grid-cols-3">
          {industries.map((industry, i) => {
            const img = segmentImages[industry.id];
            return (
              <Reveal key={industry.id} delay={i * 100}>
                <Link
                  href={"/industry/" + industry.id}
                  className="group relative block h-[28rem] overflow-hidden rounded-3xl focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-400"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(180deg, rgba(7,13,26,0.05) 20%, rgba(7,13,26,0.92) 100%)" }}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-flame-400">{industry.tagline}</p>
                    <h3 className="mt-2 text-3xl font-bold">{industry.title}</h3>
                    <p className="mt-3 line-clamp-3 text-sm text-slate-200">{industry.description}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal-300">
                      Explore {industry.title}
                      <span aria-hidden="true" className="transition group-hover:translate-x-1">
                        &rarr;
                      </span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
