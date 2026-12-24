import type { AcademyTopic } from "@/types/academy";

export const distributionTopic: AcademyTopic = {
  slug: "distribution",
  order: 4,
  title: "Distribution and Delivery",
  segment: "downstream",
  tagline: "Getting finished fuels from the refinery to every customer",
  summary:
    "How products move in bulk to terminals, are loaded onto road tankers, and reach fuel stations, airports and industrial sites.",
  heroImage: "fuelTerminal",
  intro: [
    "After refining, fuels must reach thousands of delivery points: fuel stations, airports, factories, farms and power plants. Distribution is usually split into two legs.",
    "Primary distribution moves large volumes in bulk from refineries or import terminals to storage terminals and depots, using pipelines, coastal tankers, barges and rail. Secondary distribution is the last mile, where road tankers carry fuel from terminals to customers.",
    "The economics are simple to state but hard to optimise: bulk modes are cheap per litre but inflexible, while road delivery is flexible but expensive. Getting the right product to the right place at the right time, without running out or tying up too much money in stock, is a constant planning challenge.",
  ],
  keyFacts: [
    {
      value: "2 legs",
      label: "Primary (bulk) distribution to terminals, then secondary (last-mile) delivery to customers.",
    },
    {
      value: "Pipelines first",
      label: "Pipelines are usually the most cost-effective way to move fuel from refineries, where they exist.",
      source: "American Petroleum Institute, citing U.S. EIA (2026)",
      sourceUrl: "https://www.api.org/news-policy-and-issues/news/2026/05/05/gas-prices-explained-what-goes-into-the-price-at-the-pump",
    },
    {
      value: "Multi-grade trucks",
      label: "Road tankers have several compartments, so one trip can deliver different fuel grades.",
    },
  ],
  stages: [
    {
      title: "Primary transport",
      description: "Bulk movement from refinery to terminals.",
      points: [
        "Product pipelines carry different fuels in sequential batches",
        "Coastal tankers and barges supply terminals near water",
        "Rail serves inland areas without pipelines",
        "Imports arrive by ship at coastal import terminals",
      ],
    },
    {
      title: "Terminals and depots",
      description: "Terminals receive, store and prepare fuel for local delivery.",
      points: [
        "Separate tanks for each grade prevent contamination",
        "Tank gauging tracks inventory continuously",
        "Biofuels such as ethanol or biodiesel are often blended in at the terminal",
        "Additives and dyes are injected at the loading point in many markets",
        "Quality is checked on receipt and before release",
      ],
      image: "tankFarm",
    },
    {
      title: "Loading rack",
      description: "Automated bays where road tankers are filled.",
      points: [
        "Bottom loading through metered arms",
        "Overfill protection and grounding prevent spills and static sparks",
        "Vapour recovery captures fumes displaced from the tanker",
        "A terminal automation system authorises drivers and records each load",
      ],
      image: "fuelTerminal",
    },
    {
      title: "Road delivery",
      description: "Tankers deliver to fuel stations, commercial sites and farms.",
      points: [
        "Routes and schedules are planned around station stock levels and demand",
        "Drivers follow strict procedures for unloading into underground tanks",
        "Delivery records reconcile what left the terminal with what arrived",
      ],
    },
    {
      title: "Specialised supply",
      description: "Some customers need dedicated supply chains.",
      points: [
        "Aviation: jet fuel is filtered and tested repeatedly, then delivered by hydrant systems or refueller trucks",
        "Marine: ships are refuelled (bunkered) from barges or at berth",
        "LPG: delivered in bulk or in cylinders for homes and businesses",
      ],
    },
  ],
  diagrams: [
    {
      key: "distribution-network",
      title: "Primary and secondary distribution",
      caption: "Bulk modes feed terminals; road tankers complete the last mile to different customer types. Simplified.",
    },
  ],
  equipment: [
    {
      name: "Product pipeline",
      role: "Moves refined fuels in batches",
      whereUsed: "Refinery to terminal",
      engineeringNote: "Batch scheduling and interface detection minimise mixing between grades.",
    },
    {
      name: "Terminal storage tanks",
      role: "Hold each fuel grade before loading",
      whereUsed: "Terminals and depots",
      engineeringNote: "Level gauges and high-level alarms prevent overfills.",
    },
    {
      name: "Loading arms and meters",
      role: "Transfer and measure fuel into tankers",
      whereUsed: "Loading racks",
      engineeringNote: "Meters are calibrated regularly because they are used for billing.",
    },
    {
      name: "Vapour recovery unit",
      role: "Captures fuel vapour displaced during loading",
      whereUsed: "Loading racks",
      engineeringNote: "Reduces emissions and recovers product.",
    },
    {
      name: "Additive injection system",
      role: "Doses additives and dyes into each load",
      whereUsed: "Loading racks",
      engineeringNote: "Branded fuels differ mainly in their additive packages.",
    },
    {
      name: "Road tanker",
      role: "Delivers fuel to end customers",
      whereUsed: "Secondary distribution",
      engineeringNote: "Compartments, bottom valves and rollover protection are standard safety features.",
    },
    {
      name: "Automatic tank gauge (ATG)",
      role: "Measures fuel and water levels in customer tanks",
      whereUsed: "Fuel stations and commercial sites",
      engineeringNote: "Remote gauge data enables vendor-managed replenishment.",
    },
  ],
  engineering: [
    {
      title: "Inventory and measurement",
      text: "Accurate tank gauging and metering keep stock records and billing correct and reveal losses early.",
    },
    {
      title: "Product quality control",
      text: "Segregation, sampling and testing prevent contamination, especially for jet fuel where quality is safety-critical.",
    },
    {
      title: "Loading safety",
      text: "Grounding, overfill protection and emergency shutdown systems manage fire and spill risks at the rack.",
    },
    {
      title: "Logistics optimisation",
      text: "Operations research methods plan routes, truck loads and delivery windows to minimise cost per litre.",
    },
    {
      title: "Terminal automation",
      text: "Terminal automation systems control access, loading and documentation, and connect to company ERP systems.",
    },
  ],
  safety: [
    "Static electricity and ignition sources during loading",
    "Road transport incidents involving tankers",
    "Spills during unloading at customer sites",
    "Fuel contamination or wrong-grade delivery",
    "Vapour emissions at terminals and stations",
  ],
  business: {
    model:
      "Distribution is mostly a cost to be minimised per litre delivered, while meeting service levels. Companies use their own terminals or pay throughput fees at third-party terminals, and often swap product with competitors through exchange agreements to cut transport costs.",
    revenueDrivers: [
      "Volume delivered",
      "Terminal throughput fees from third parties",
      "Reliable supply that protects retail and commercial sales",
    ],
    costDrivers: [
      "Transport cost by mode (pipeline, ship, rail, road)",
      "Terminal operating costs",
      "Working capital tied up in inventory",
      "Product losses and contamination",
      "Driver labour, fuel and vehicle maintenance",
    ],
    kpis: [
      {
        name: "Cost per litre delivered",
        definition: "Total distribution cost divided by volume delivered",
        whyItMatters: "The headline efficiency measure",
      },
      {
        name: "On-time in-full (OTIF)",
        definition: "Share of deliveries made on time with the right quantity and grade",
        whyItMatters: "Measures service to customers",
      },
      {
        name: "Stock-outs",
        definition: "Number of times a site runs out of a grade",
        whyItMatters: "Every stock-out is lost sales and customer trust",
      },
      {
        name: "Days of cover",
        definition: "Inventory divided by average daily demand",
        whyItMatters: "Balances supply security against working capital",
      },
      {
        name: "Product loss/gain",
        definition: "Difference between book and measured inventory, as a percentage",
        whyItMatters: "Flags measurement errors, leaks or theft",
      },
    ],
  },
  digital: [
    { solutionSlug: "supply-chain-optimisation", text: "Forecast demand by site and optimise truck routes and loads." },
    { solutionSlug: "industrial-iot-monitoring", text: "Read customer tank levels remotely to plan deliveries before stock runs low." },
  ],
  didYouKnow: [
    "Fuel suppliers often exchange product with competitors, so the fuel at a station may have come from another company's refinery nearby.",
    "Jet fuel is filtered and checked for water and particles several times between the refinery and the aircraft.",
    "Branded fuels from different companies often share the same base fuel; the difference is mostly in the additives.",
  ],
};
