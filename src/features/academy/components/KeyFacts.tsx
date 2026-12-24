import type { KeyFact } from "@/types/academy";

export function KeyFacts({ facts }: { facts: KeyFact[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {facts.map((f) => (
        <div key={f.value} className="flex flex-col rounded-2xl bg-navy-900 p-6 text-white">
          <p className="text-2xl font-extrabold text-flame-400">{f.value}</p>
          <p className="mt-2 flex-1 text-sm text-slate-200">{f.label}</p>
          {f.source && f.sourceUrl && (
            <a
              href={f.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 text-xs text-slate-400 underline decoration-slate-600 underline-offset-4 hover:text-white"
            >
              Source: {f.source}
            </a>
          )}
        </div>
      ))}
    </div>
  );
}
