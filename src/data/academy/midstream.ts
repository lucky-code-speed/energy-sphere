import type { AcademyTopic } from "@/types/academy";

export const midstreamTopic: AcademyTopic = {
  slug: "midstream",
  order: 2,
  title: "Midstream: Transport, Storage and Processing",
  segment: "midstream",
  tagline: "Moving oil and gas from fields to refineries and markets",
  summary:
    "How pipelines, compressor and pump stations, tank farms, gas plants and LNG carriers connect production to customers.",
  heroImage: "midstream",
  intro: [
    "Midstream is the link between production and consumption. It gathers oil and gas from fields, processes natural gas to pipeline quality, and moves crude, gas and refined products over long distances by pipeline, ship, barge and rail. It also stores them so that supply can meet demand that changes by season and by day.",
    "Midstream businesses usually earn fees for moving and storing hydrocarbons rather than owning them. Long-term contracts make their income more stable and less exposed to oil and gas prices than upstream or refining.",
    "Liquefied natural gas (LNG) has turned gas into a global commodity. Cooling gas to a liquid shrinks it enough to ship across oceans to markets that pipelines cannot reach.",
  ],
  keyFacts: [
    {
      value: "437 million tonnes",
      label: "Global LNG trade in 2025, a record year.",
      source: "International Gas Union, 2026 World LNG Report",
      sourceUrl: "https://www.igu.org/igu-reports/2026-world-lng-report",
    },
    {
      value: "About -162 °C",
      label: "Natural gas becomes a liquid at roughly this temperature, shrinking to a tiny fraction of its gas volume.",
      source: "U.S. EIA, Liquefied natural gas explained",
      sourceUrl: "https://www.eia.gov/energyexplained/natural-gas/liquefied-natural-gas.php",
    },
    {
      value: "Fee-based",
      label: "Most midstream revenue comes from tariffs and capacity contracts, not from selling the hydrocarbons.",
    },
  ],
  stages: [
    {
      title: "Gathering",
      description: "Small-diameter flowlines collect oil, gas and water from individual wells and bring them to central facilities.",
      points: [
        "Networks of flowlines connect wells, well pads or subsea manifolds",
        "Field facilities separate oil, gas and water before transport",
        "Metering measures what each well or lease contributes",
      ],
    },
    {
      title: "Gas processing",
      description: "Raw natural gas is cleaned and separated so it meets pipeline specifications.",
      points: [
        "Remove water (dehydration) to prevent corrosion and hydrates",
        "Remove CO2 and hydrogen sulfide (sweetening), often with amine units",
        "Recover natural gas liquids (NGLs) such as ethane, propane and butane, which have their own markets",
        "Deliver dry, pipeline-quality gas that is mostly methane",
      ],
    },
    {
      title: "Long-distance pipelines",
      description: "Large steel pipelines are the cheapest way to move large volumes over land.",
      points: [
        "Crude, refined-product and gas pipelines are usually separate systems",
        "Pump stations keep liquids moving; compressor stations restore gas pressure",
        "Product pipelines move different fuels in sequence as batches",
        "Pigs (pipeline inspection gauges) clean the line and inspect wall thickness",
        "A control room monitors pressure and flow around the clock using SCADA",
      ],
      image: "compressorStation",
    },
    {
      title: "Storage",
      description: "Storage balances steady production with demand that rises and falls.",
      points: [
        "Tank farms store crude and products in large floating-roof or fixed-roof tanks",
        "Natural gas is stored underground in depleted fields, salt caverns or aquifers",
        "Gas storage is filled in summer and drawn down in winter",
        "Storage also lets traders hold supply when future prices are higher",
      ],
      image: "tankFarm",
    },
    {
      title: "LNG value chain",
      description: "LNG makes it possible to sell gas between continents.",
      points: [
        "Liquefaction plants cool gas to about -162 °C in processing units called trains",
        "LNG carriers with insulated tanks ship it across oceans",
        "Import terminals or floating storage and regasification units (FSRUs) warm it back into gas",
        "Regasified LNG enters the local pipeline grid",
      ],
      image: "lngCarrier",
    },
    {
      title: "Marine and rail",
      description: "Where pipelines do not exist, ships, barges and rail cars carry crude and products.",
      points: [
        "Crude tankers range from coastal vessels to very large crude carriers (VLCCs)",
        "Barges serve rivers and coastal routes",
        "Rail is flexible but costs more per barrel than pipelines",
      ],
    },
  ],
  diagrams: [
    {
      key: "midstream-network",
      title: "How gas and crude move from field to market",
      caption: "Three common routes: pipeline gas, LNG for export, and crude oil to refineries or export terminals. Simplified.",
    },
  ],
  equipment: [
    {
      name: "Steel pipeline",
      role: "Carries crude, products or gas over long distances",
      whereUsed: "Gathering, transmission and product systems",
      engineeringNote: "Protected by external coating plus cathodic protection against corrosion.",
    },
    {
      name: "Pump station",
      role: "Adds pressure to keep liquids flowing",
      whereUsed: "Crude and product pipelines",
      engineeringNote: "Pumps must be protected from surge, a pressure wave caused by sudden valve closure.",
    },
    {
      name: "Compressor station",
      role: "Restores gas pressure lost to friction",
      whereUsed: "Gas transmission pipelines, gas plants, LNG plants",
      engineeringNote: "Often driven by gas turbines; availability directly sets pipeline capacity.",
    },
    {
      name: "Pig launcher and receiver",
      role: "Insert and recover pigs that clean or inspect the pipeline",
      whereUsed: "Ends of pipeline sections",
      engineeringNote: "Smart pigs measure wall loss and cracks to guide repairs.",
    },
    {
      name: "Metering station",
      role: "Measures volumes for custody transfer between companies",
      whereUsed: "Handover points",
      engineeringNote: "Small measurement errors add up to large financial differences.",
    },
    {
      name: "Storage tank",
      role: "Holds crude or products at near-atmospheric pressure",
      whereUsed: "Tank farms, terminals, refineries",
      engineeringNote: "Floating roofs reduce vapour losses; tanks sit in bunds to contain spills.",
    },
    {
      name: "Gas processing plant",
      role: "Removes impurities and recovers NGLs",
      whereUsed: "Between gathering and transmission",
      engineeringNote: "Cryogenic units cool gas to condense out ethane and heavier liquids.",
    },
    {
      name: "LNG train and carrier",
      role: "Liquefy gas and ship it",
      whereUsed: "Export terminals and sea routes",
      engineeringNote: "Some cargo boils off during the voyage and can be used as ship fuel.",
    },
  ],
  engineering: [
    {
      title: "Pipeline integrity",
      text: "Prevents leaks and ruptures through coatings, cathodic protection, in-line inspection and risk-based repair planning.",
    },
    {
      title: "Hydraulics and flow",
      text: "Calculates pressure drop, pump and compressor needs, and how product batches move and mix along the line.",
    },
    {
      title: "Rotating equipment reliability",
      text: "Keeps pumps, compressors and turbines running; their downtime directly reduces throughput.",
    },
    {
      title: "Measurement and custody transfer",
      text: "Ensures accurate, auditable volumes at every handover point, because each barrel measured is money.",
    },
    {
      title: "Control and leak detection",
      text: "SCADA systems and pipeline monitoring software compare flows and pressures to detect leaks quickly.",
    },
    {
      title: "Cryogenic and LNG engineering",
      text: "Designs refrigeration cycles, insulated tanks and loading systems that work safely at around -162 °C.",
    },
  ],
  safety: [
    "Overpressure protection on pipelines and stations",
    "Leak detection and emergency shutdown valves",
    "Third-party damage: excavation near buried pipelines is a leading risk",
    "Methane emissions from compressors, valves and venting",
    "Fire and explosion prevention at tank farms and terminals",
  ],
  business: {
    model:
      "Midstream companies mostly earn fees. Shippers pay tariffs per barrel or per unit of gas moved, or reserve capacity under long-term contracts that may require payment even if the capacity is not used. Storage, processing and LNG liquefaction work in a similar way.",
    revenueDrivers: [
      "Throughput volumes",
      "Contracted capacity and tariff rates",
      "Storage fees and seasonal price spreads",
      "NGL sales from gas processing",
    ],
    costDrivers: [
      "Large up-front construction costs",
      "Energy for pumping and compression",
      "Integrity, inspection and maintenance programmes",
      "Regulatory compliance and permitting",
    ],
    kpis: [
      {
        name: "Throughput",
        definition: "Volume moved per day (b/d for liquids, MMscf/d for gas)",
        whyItMatters: "Drives fee-based revenue",
      },
      {
        name: "Capacity utilisation",
        definition: "Actual throughput as a percentage of design capacity",
        whyItMatters: "Shows how well expensive infrastructure is being used",
      },
      {
        name: "System availability",
        definition: "Percentage of time the system can operate at full capacity",
        whyItMatters: "Lost availability means lost revenue and missed delivery commitments",
      },
      {
        name: "Losses and unaccounted-for gas",
        definition: "Difference between volumes received and delivered",
        whyItMatters: "Indicates measurement problems, leaks or theft",
      },
      {
        name: "Integrity incidents",
        definition: "Number of leaks or failures per thousand kilometres",
        whyItMatters: "Key safety, environmental and licence-to-operate measure",
      },
    ],
  },
  digital: [
    { solutionSlug: "industrial-iot-monitoring", text: "Continuous pressure, flow and corrosion monitoring along the pipeline." },
    { solutionSlug: "supply-chain-optimisation", text: "Optimise batch schedules and shipper nominations across the network." },
    { solutionSlug: "digital-twins", text: "Model ageing assets to plan risk-based inspection and repair." },
  ],
  didYouKnow: [
    "One refined-product pipeline can carry gasoline, diesel and jet fuel one after another. The small mixed zone between two batches is called transmix and is reprocessed.",
    "Natural gas has no smell. An odorant is added before it reaches homes so that leaks can be detected.",
    "Salt caverns used for storage are created by dissolving underground salt with water, leaving a large sealed cavity.",
  ],
};
