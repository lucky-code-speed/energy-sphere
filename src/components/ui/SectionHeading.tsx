import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  id?: string;
}

export function SectionHeading({ eyebrow, title, description, tone = "light", align = "left", id }: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div className={cn("mb-12 max-w-3xl", align === "center" && "mx-auto text-center")}>
      <p className={cn("text-sm font-semibold uppercase tracking-[0.2em]", dark ? "text-flame-400" : "text-teal-700")}>
        {eyebrow}
      </p>
      <h2 id={id} className={cn("mt-3 text-3xl font-bold tracking-tight sm:text-4xl", dark ? "text-white" : "text-navy-900")}>
        {title}
      </h2>
      {description && (
        <p className={cn("mt-4 text-lg leading-relaxed", dark ? "text-slate-300" : "text-slate-600")}>{description}</p>
      )}
    </div>
  );
}
