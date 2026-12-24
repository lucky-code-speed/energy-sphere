import type { GlossaryTerm } from "@/types/glossary";

/** Starter set - extend to 25+ terms in Release 2. */
export const glossary: GlossaryTerm[] = [
  { term: "API Gravity", category: "Units", definition: "A measure of how heavy or light a petroleum liquid is compared with water; higher values mean lighter crude." },
  { term: "Barrel of Oil Equivalent (BOE)", category: "Units", definition: "A unit that expresses natural gas volumes in terms of the energy content of one barrel of crude oil." },
  { term: "Enhanced Oil Recovery (EOR)", category: "Upstream", definition: "Techniques such as gas, chemical or thermal injection used to recover more oil than primary and secondary methods." },
  { term: "Liquefied Natural Gas (LNG)", category: "Midstream", definition: "Natural gas cooled to a liquid state so it can be shipped and stored efficiently." },
  { term: "SCADA", category: "Technology", definition: "Supervisory Control and Data Acquisition - systems that monitor and control distributed industrial equipment." },
  { term: "Fluid Catalytic Cracking (FCC)", category: "Downstream", definition: "A refinery process that converts heavy hydrocarbons into gasoline and other lighter products using a catalyst." },
];
