import Image from "next/image";
import type { ProcessStage } from "@/types/academy";
import { images } from "@/data/media";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function ProcessStages({ stages }: { stages: ProcessStage[] }) {
  return (
    <ol className="space-y-8">
      {stages.map((stage, i) => {
        const img = stage.image ? images[stage.image] : undefined;
        return (
          <li key={stage.title}>
            <Reveal>
              <article
                className={cn(
                  "overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm",
                  img && "grid lg:grid-cols-2"
                )}
              >
                {img && (
                  <div className={cn("relative min-h-64", i % 2 === 1 && "lg:order-2")}>
                    <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                  </div>
                )}
                <div className="p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-flame-500 font-bold text-navy-950">
                      {i + 1}
                    </span>
                    <h3 className="text-2xl font-bold text-navy-900">{stage.title}</h3>
                  </div>
                  <p className="mt-4 text-lg text-slate-600">{stage.description}</p>
                  <ul className="mt-5 space-y-2.5">
                    {stage.points.map((p) => (
                      <li key={p} className="flex gap-3 text-slate-700">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
