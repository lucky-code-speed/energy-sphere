export const topicSections = [
  { id: "overview", label: "Overview" },
  { id: "process", label: "Process" },
  { id: "diagrams", label: "Diagrams" },
  { id: "equipment", label: "Equipment" },
  { id: "engineering", label: "Engineering" },
  { id: "business", label: "Business" },
  { id: "digital", label: "Digital" },
];

/** In-page navigation that sticks below the main header. */
export function TopicSubNav() {
  return (
    <nav aria-label="On this page" className="sticky top-14 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <ul className="es-no-scrollbar mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 py-2 sm:px-6">
        {topicSections.map((s) => (
          <li key={s.id} className="shrink-0">
            <a
              href={"#" + s.id}
              className="block rounded-full px-4 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-navy-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
