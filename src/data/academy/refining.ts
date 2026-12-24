import type { AcademyTopic } from "@/types/academy";

export const refiningTopic: AcademyTopic = {
  slug: "refining",
  order: 3,
  title: "Refining: From Crude to Products",
  segment: "downstream",
  tagline: "Separating, converting and treating crude oil into usable fuels",
  summary:
    "How a refinery separates crude by boiling point, cracks heavy molecules into lighter ones, removes sulfur and blends products to specification.",
  heroImage: "downstream",
  intro: [
    "Crude oil is a mixture of thousands of different hydrocarbon molecules and is not useful in its raw form. A refinery turns it into products people can use: LPG, gasoline, jet fuel, diesel, fuel oil, asphalt, lubricants and feedstocks for petrochemicals.",
    "Every refinery does three basic things. Separation splits crude into fractions by boiling point. Conversion breaks heavy, low-value molecules into lighter, high-value ones. Treating removes impurities such as sulfur. The finished streams are then blended to meet strict product specifications.",
    "Refineries differ in complexity. A simple refinery mainly distils crude. A complex refinery has conversion units that upgrade heavy fractions, so it can process cheaper heavy or sour crude and still make a high share of gasoline and diesel.",
  ],
  keyFacts: [
    {
      value: "42 → ~44.5 gallons",
      label: "One barrel of crude yields more volume in products than it started with. This is called processing gain.",
      source: "U.S. EIA refinery yield, 2025",
      sourceUrl: "https://www.eia.gov/energyexplained/oil-and-petroleum-products/refining-crude-oil.php",
    },
    {
      value: "45.9%",
      label: "Share of each barrel of crude that U.S. refineries turned into gasoline in 2025.",
      source: "U.S. EIA refinery yield, 2025",
      sourceUrl: "https://www.eia.gov/energyexplained/oil-and-petroleum-products/refining-crude-oil.php",
    },
    {
      value: "Margin business",
      label: "Refiners earn the difference between what products sell for and what crude costs, known as the crack spread.",
    },
  ],
  stages: [
    {
      title: "Crude receipt and desalting",
      description: "Crude arrives by pipeline or tanker, is stored, and is cleaned before processing.",
      points: [
        "Different crudes are often blended to give the refinery its ideal feed",
        "A desalter mixes crude with water to wash out salts",
        "Removing salt and water protects equipment from corrosion and fouling",
        "A preheat train of heat exchangers warms the crude using heat from hot product streams",
      ],
    },
    {
      title: "Atmospheric distillation",
      description: "The crude distillation unit (CDU) is the first and largest unit in every refinery.",
      points: [
        "A fired heater raises crude to roughly 350 °C",
        "Vapours rise up the column and cool; each fraction condenses at a different height",
        "Light gases and naphtha are drawn from the top, kerosene and diesel from the middle",
        "Heavy residue collects at the bottom",
      ],
      image: "distillationColumn",
    },
    {
      title: "Vacuum distillation",
      description: "The heavy residue is distilled again at low pressure.",
      points: [
        "Lower pressure lowers boiling points",
        "This separates heavy gas oils without overheating and cracking them",
        "Vacuum gas oil feeds conversion units; vacuum residue goes to coking, asphalt or fuel oil",
      ],
    },
    {
      title: "Conversion",
      description: "Conversion units upgrade heavy fractions into lighter, more valuable products.",
      points: [
        "Fluid catalytic cracking (FCC): breaks gas oil into gasoline and LPG using a hot catalyst",
        "Hydrocracking: uses hydrogen and high pressure to make diesel and jet fuel",
        "Coking: thermally cracks the heaviest residue, leaving solid petroleum coke",
        "Catalytic reforming: turns low-octane naphtha into high-octane gasoline components and produces hydrogen",
        "Alkylation and isomerisation: make clean, high-octane blending components",
      ],
    },
    {
      title: "Treating",
      description: "Impurities are removed so products meet environmental specifications.",
      points: [
        "Hydrotreaters remove sulfur by reacting it with hydrogen to form hydrogen sulfide",
        "Amine units capture the hydrogen sulfide from gas streams",
        "Sulfur recovery units convert it into solid elemental sulfur that can be sold",
      ],
    },
    {
      title: "Blending and dispatch",
      description: "Components are blended into finished products, tested and shipped.",
      points: [
        "Gasoline is blended for octane and vapour pressure, which changes between summer and winter",
        "Diesel is blended for cetane, sulfur and cold-weather performance",
        "Laboratories certify each batch before release",
        "Products leave by pipeline, ship, rail or truck",
      ],
      image: "controlRoom",
    },
  ],
  diagrams: [
    {
      key: "distillation-column",
      title: "How a distillation column separates crude",
      caption:
        "Hot crude enters near the bottom. Lighter fractions rise and are drawn off higher up the column. Boiling ranges are approximate and vary by refinery.",
    },
    {
      key: "before-after-refining",
      title: "Before and after refining",
      caption: "What goes into a refinery and what comes out.",
    },
  ],
  equipment: [
    {
      name: "Fired heater (furnace)",
      role: "Heats crude and other feeds to process temperature",
      whereUsed: "Distillation, coking, reforming",
      engineeringNote: "One of the largest energy users in a refinery; efficiency drives cost and emissions.",
    },
    {
      name: "Distillation column",
      role: "Separates a mixture into fractions by boiling point",
      whereUsed: "Crude and vacuum units, and throughout the refinery",
      engineeringNote: "Internal trays or packing give vapour and liquid repeated contact.",
    },
    {
      name: "Heat exchangers",
      role: "Transfer heat between hot and cold streams",
      whereUsed: "Crude preheat trains and most process units",
      engineeringNote: "Fouling reduces heat recovery, so cleaning schedules matter.",
    },
    {
      name: "FCC reactor and regenerator",
      role: "Crack gas oil over a circulating catalyst; burn off coke to reuse the catalyst",
      whereUsed: "Gasoline-focused refineries",
      engineeringNote: "Often called the profit engine of a gasoline refinery.",
    },
    {
      name: "Hydrotreater / hydrocracker reactor",
      role: "React feed with hydrogen over catalyst at high pressure",
      whereUsed: "Sulfur removal and diesel or jet production",
      engineeringNote: "Thick-walled pressure vessels; catalyst life sets run length.",
    },
    {
      name: "Pumps and compressors",
      role: "Move liquids and gases through the plant",
      whereUsed: "Every unit",
      engineeringNote: "Critical machines are monitored for vibration and temperature.",
    },
    {
      name: "Flare system",
      role: "Safely burns gases released during upsets or emergencies",
      whereUsed: "Site-wide safety system",
      engineeringNote: "A key protection layer; routine flaring is minimised for emissions.",
    },
    {
      name: "Sulfur recovery unit",
      role: "Converts hydrogen sulfide into elemental sulfur",
      whereUsed: "Downstream of amine treating",
      engineeringNote: "Its availability can limit how much sour crude the refinery runs.",
    },
  ],
  engineering: [
    {
      title: "Process engineering",
      text: "Balances heat, mass and yields across units, and decides which crude slate and operating conditions maximise margin.",
    },
    {
      title: "Catalyst management",
      text: "Selects and monitors catalysts in FCC, hydrotreating and reforming units, whose activity determines yields and run length.",
    },
    {
      title: "Energy efficiency",
      text: "Refineries use a lot of energy. Heat integration and furnace efficiency reduce both cost and CO2 emissions.",
    },
    {
      title: "Reliability and turnarounds",
      text: "Units run continuously for years, then shut down for a planned turnaround. Shortening turnarounds and avoiding unplanned outages protects margin.",
    },
    {
      title: "Process safety",
      text: "Studies such as HAZOP, pressure relief design and safety instrumented systems prevent fires, explosions and toxic releases.",
    },
    {
      title: "Product quality",
      text: "Laboratory and online analysers make sure every batch meets specification before it leaves the site.",
    },
  ],
  safety: [
    "Fire and explosion risk from hydrocarbons at high temperature and pressure",
    "Toxic hydrogen sulfide in sour streams",
    "High-pressure hydrogen in hydroprocessing units",
    "Hazards during start-up, shutdown and maintenance",
    "Emissions to air: SO2, NOx, particulates and CO2",
  ],
  business: {
    model:
      "Refining is a margin business. Profit is the value of all products made minus the cost of the crude and operating costs. Market margins are often tracked with crack spreads, such as the 3-2-1 crack, which compares three barrels of crude with two of gasoline and one of diesel.",
    revenueDrivers: [
      "Product prices, especially gasoline, diesel and jet fuel",
      "Yield of high-value light products",
      "Utilisation: running units close to capacity",
      "Crude selection: buying cheaper crudes the refinery can still process",
    ],
    costDrivers: [
      "Crude oil, by far the largest cost",
      "Energy: fuel gas, natural gas and electricity",
      "Catalysts, chemicals and hydrogen",
      "Maintenance and turnarounds",
      "Environmental compliance and carbon costs",
    ],
    kpis: [
      {
        name: "Gross refining margin",
        definition: "Product value minus crude cost, per barrel ($/bbl)",
        whyItMatters: "The core measure of refinery profitability",
      },
      {
        name: "Utilisation",
        definition: "Crude processed as a percentage of capacity",
        whyItMatters: "Fixed costs are spread over more barrels at higher utilisation",
      },
      {
        name: "Light product yield",
        definition: "Share of output that is gasoline, jet fuel and diesel",
        whyItMatters: "Higher-value products raise the margin",
      },
      {
        name: "Energy intensity",
        definition: "Energy used per barrel processed",
        whyItMatters: "Drives operating cost and emissions",
      },
      {
        name: "Mechanical availability",
        definition: "Time units are available to run, excluding planned shutdowns",
        whyItMatters: "Unplanned outages are among the biggest margin losses",
      },
    ],
  },
  digital: [
    { solutionSlug: "ai-production-analytics", text: "Recommend better operating points for distillation and conversion units." },
    { solutionSlug: "digital-twins", text: "Simulate turnaround plans and process changes before doing them for real." },
    { solutionSlug: "predictive-maintenance", text: "Watch critical pumps and compressors to avoid unplanned unit shutdowns." },
  ],
  didYouKnow: [
    "Catalytic reforming produces hydrogen as a by-product, which the refinery reuses in its hydrotreaters.",
    "Refineries burn part of their own light gases as fuel for their furnaces.",
    "Gasoline is blended differently in summer and winter so cars start easily in the cold and evaporative emissions stay low in the heat.",
  ],
};
