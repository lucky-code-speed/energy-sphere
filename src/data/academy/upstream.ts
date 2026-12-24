import type { AcademyTopic } from "@/types/academy";

export const upstreamTopic: AcademyTopic = {
  slug: "upstream",
  order: 1,
  title: "Upstream: Exploration and Production",
  segment: "upstream",
  tagline: "Finding oil and gas and bringing it to the surface",
  summary:
    "How companies find reservoirs, drill and complete wells, and produce oil and gas over a field life of several decades.",
  heroImage: "upstream",
  intro: [
    "Upstream, also called Exploration and Production (E&P), is where oil and gas are discovered and brought to the surface. A company first wins the right to explore an area through a licence, lease or contract with the resource owner, usually a government. It then studies the subsurface, drills wells and, if the discovery is commercial, produces from the field for many years.",
    "Oil and gas are not found in underground lakes. They sit in tiny pore spaces inside rocks such as sandstone and limestone, trapped beneath an impermeable layer of rock called the cap rock or seal. Getting them out requires understanding the rock, the fluids and the pressure, which is why upstream relies heavily on geoscience and engineering.",
    "Upstream is the most capital-intensive and highest-risk part of the value chain. Large investments are made before anyone knows exactly how much can be recovered, and revenue moves directly with oil and gas prices.",
  ],
  keyFacts: [
    {
      value: "Pores, not lakes",
      label: "Hydrocarbons fill microscopic pore spaces in reservoir rock, held in place by an impermeable seal above.",
    },
    {
      value: "Decades",
      label: "A producing field typically operates for decades, from first oil through to decommissioning.",
    },
    {
      value: "13.6 million b/d",
      label: "U.S. crude oil production in 2025, an annual record.",
      source: "U.S. EIA, Short-Term Energy Outlook (Jan 2026)",
      sourceUrl: "https://www.eia.gov/outlooks/steo/",
    },
  ],
  stages: [
    {
      title: "Exploration",
      description:
        "Geologists and geophysicists look for places where oil and gas may have formed, migrated and become trapped.",
      points: [
        "Acquire exploration rights through a licence, lease or production-sharing contract",
        "Study regional geology and existing well data",
        "Run 2D or 3D seismic surveys: sound waves reflected from rock layers build an image of the subsurface",
        "Rank prospects by size, chance of success and cost",
        "Drill an exploration (wildcat) well to test the best prospect",
      ],
      image: "seismicVessel",
    },
    {
      title: "Appraisal",
      description:
        "After a discovery, more data is gathered to estimate how big the field is and how well it will flow.",
      points: [
        "Drill appraisal wells to find the edges of the reservoir",
        "Take rock cores and fluid samples; run well tests to measure flow rates",
        "Build a reservoir model to estimate recoverable volumes (reserves)",
        "Classify reserves by confidence: proved, probable and possible",
        "Decide whether development is commercially viable",
      ],
    },
    {
      title: "Development",
      description:
        "Once the Final Investment Decision (FID) is taken, the company drills production wells and builds the facilities.",
      points: [
        "Design the field: number and location of wells, platforms or well pads, and pipelines",
        "Drill development wells, line them with steel casing and cement",
        "Complete wells: install production tubing, perforate the casing at the reservoir",
        "Build processing facilities to separate oil, gas and water",
        "Connect to export routes: pipelines, tankers or a nearby processing hub",
      ],
      image: "drillingRig",
    },
    {
      title: "Production",
      description:
        "Oil and gas flow to the surface for years. Engineers work continuously to keep rates up and costs down.",
      points: [
        "Primary recovery: natural reservoir pressure pushes fluids to the well",
        "Secondary recovery: inject water or gas to maintain reservoir pressure",
        "Enhanced oil recovery (EOR): thermal, gas or chemical methods to recover more oil",
        "Artificial lift when pressure falls: beam pumps, electric submersible pumps (ESPs) or gas lift",
        "Well interventions and workovers to fix problems and restore output",
      ],
      image: "beamPump",
    },
    {
      title: "Decommissioning",
      description: "At the end of field life, wells are permanently sealed and facilities are removed.",
      points: [
        "Plug and abandon (P&A) wells with cement barriers",
        "Remove or repurpose platforms, pipelines and equipment",
        "Restore the site to agreed environmental standards",
        "Plan and fund decommissioning costs years in advance",
      ],
    },
  ],
  diagrams: [
    {
      key: "well-cross-section",
      title: "Inside a producing well",
      caption:
        "Simplified cross-section, not to scale. Nested steel casings protect groundwater and keep the hole stable; oil enters through perforations and rises up the production tubing.",
    },
  ],
  equipment: [
    {
      name: "Seismic vessel / vibroseis trucks",
      role: "Generate sound waves and record their echoes to image the subsurface",
      whereUsed: "Exploration (offshore and onshore)",
      engineeringNote: "Data quality depends on source strength, receiver spacing and processing.",
    },
    {
      name: "Drilling rig",
      role: "Hoists and rotates the drill string; circulates drilling mud",
      whereUsed: "Exploration, appraisal and development wells",
      engineeringNote: "Mud weight is set to balance formation pressure without fracturing the rock.",
    },
    {
      name: "Blowout preventer (BOP)",
      role: "A stack of valves that can seal the well in an emergency",
      whereUsed: "On every well during drilling and intervention",
      engineeringNote: "A critical safety barrier that is pressure-tested regularly.",
    },
    {
      name: "Casing and cement",
      role: "Steel pipe cemented in place to line the wellbore",
      whereUsed: "Every well, in several concentric strings",
      engineeringNote: "Forms the barriers that protect aquifers and contain pressure.",
    },
    {
      name: "Wellhead and Christmas tree",
      role: "Surface valves and fittings that control flow from the well",
      whereUsed: "Top of every producing well",
      engineeringNote: "Includes choke valves that set the production rate.",
    },
    {
      name: "Artificial lift (beam pump, ESP, gas lift)",
      role: "Adds energy to lift fluids when reservoir pressure is too low",
      whereUsed: "Producing wells, especially in mature fields",
      engineeringNote: "ESP failures are costly because replacing one needs a workover rig.",
    },
    {
      name: "Three-phase separator",
      role: "Splits the well stream into oil, gas and water",
      whereUsed: "Production facilities",
      engineeringNote: "Sized for residence time so phases can separate by gravity.",
    },
    {
      name: "Water injection pumps",
      role: "Push treated water into the reservoir to maintain pressure",
      whereUsed: "Secondary recovery",
      engineeringNote: "Water quality matters: solids and oxygen can damage the reservoir and pipework.",
    },
  ],
  engineering: [
    {
      title: "Reservoir engineering",
      text: "Estimates how much oil and gas can be recovered and how fast, using models built from seismic, core and well-test data. Decides where to place wells and whether to inject water or gas.",
    },
    {
      title: "Drilling engineering",
      text: "Designs the well path, casing programme and drilling fluids, balancing speed, cost and safety. Every day of rig time saved reduces well cost.",
    },
    {
      title: "Production engineering",
      text: "Keeps wells flowing at their best rate: selects artificial lift, diagnoses declining wells and plans interventions.",
    },
    {
      title: "Flow assurance",
      text: "Prevents wax, hydrates, scale and asphaltenes from blocking wells and flowlines, especially in deep water and cold environments.",
    },
    {
      title: "Facilities engineering",
      text: "Designs separation, compression and water treatment so that oil and gas meet export specifications.",
    },
    {
      title: "Well integrity",
      text: "Makes sure at least two independent barriers contain the well fluids throughout the well's life.",
    },
  ],
  safety: [
    "Well control: preventing uncontrolled release of reservoir fluids (blowouts)",
    "Hydrogen sulfide (H2S): a toxic gas present in some reservoirs",
    "Process safety: containing hydrocarbons in pressurised equipment",
    "Methane emissions: detecting and repairing leaks, reducing flaring and venting",
    "Produced water: treating and disposing of it safely",
  ],
  business: {
    model:
      "Revenue equals volume produced multiplied by the realised price, minus royalties and taxes paid to the resource owner. Costs are split into capital expenditure (CAPEX: wells, platforms, pipelines) and operating expenditure (OPEX: the cost of running the field each day).",
    revenueDrivers: [
      "Production volume and uptime",
      "Realised oil and gas prices (linked to benchmarks such as Brent and WTI)",
      "Crude quality: light, sweet crude sells at a premium to heavy, sour crude",
      "Reserves added through exploration and better recovery",
    ],
    costDrivers: [
      "Drilling and completion of wells",
      "Facilities and infrastructure",
      "Lifting cost: daily operations, energy, chemicals and maintenance",
      "Royalties, taxes and government take",
      "Future decommissioning obligations",
    ],
    kpis: [
      {
        name: "Production rate",
        definition: "Barrels per day (bbl/d) of oil, or barrels of oil equivalent per day (boe/d) including gas",
        whyItMatters: "The main driver of revenue",
      },
      {
        name: "Lifting cost",
        definition: "Operating cost per barrel of oil equivalent produced ($/boe)",
        whyItMatters: "Determines how profitable each barrel is at a given price",
      },
      {
        name: "Production efficiency",
        definition: "Actual production as a percentage of the maximum potential",
        whyItMatters: "Shows how much is lost to downtime and constraints",
      },
      {
        name: "Deferred production",
        definition: "Volume not produced because of unplanned events such as equipment failure",
        whyItMatters: "Direct, measurable value lost to reliability problems",
      },
      {
        name: "Reserve replacement ratio",
        definition: "Reserves added in a year divided by volume produced",
        whyItMatters: "Below 100% means the company is shrinking its resource base",
      },
    ],
  },
  digital: [
    { solutionSlug: "predictive-maintenance", text: "Spot early signs of ESP and compressor failure to cut deferred production." },
    { solutionSlug: "ai-production-analytics", text: "Optimise artificial-lift settings and choke positions well by well." },
    { solutionSlug: "industrial-iot-monitoring", text: "Monitor remote wells without sending crews on long site visits." },
  ],
  didYouKnow: [
    "Crude oil is described as light or heavy (API gravity) and sweet or sour (sulfur content). These qualities set its price relative to benchmarks such as Brent and WTI.",
    "Horizontal drilling lets one well travel a long way sideways through a thin reservoir layer, contacting far more rock than a vertical well.",
    "As fields age, many wells produce more water than oil, so water handling becomes a major operating cost.",
  ],
};
