export interface GlossaryTerm {
  term: string;
  definition: string;
  category: "Upstream" | "Midstream" | "Downstream" | "Technology" | "Units";
}
