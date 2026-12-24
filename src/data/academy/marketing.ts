import type { AcademyTopic } from "@/types/academy";

export const marketingTopic: AcademyTopic = {
  slug: "marketing",
  order: 5,
  title: "Marketing and Retail",
  segment: "downstream",
  tagline: "Selling fuels and products to consumers and businesses",
  summary:
    "How fuel is priced and sold through retail stations, commercial contracts, aviation, marine and lubricants, and how the business is changing.",
  heroImage: "retailStation",
  intro: [
    "Marketing is where molecules become revenue. Oil companies and independent marketers sell fuels and products through several channels: retail fuel stations, commercial and industrial contracts, aviation and marine fuelling, lubricants, and wholesale supply to other resellers.",
    "The price a driver pays at the pump is built from four parts: the cost of crude oil, refining costs and margin, distribution and marketing costs and margin, and taxes. The shares change month by month, and taxes vary greatly between countries.",
    "Retail is changing fast. Stations increasingly compete on convenience stores, food, car washes, loyalty apps and electric vehicle charging, not just on fuel price.",
  ],
  keyFacts: [
    {
      value: "~51%",
      label: "Share of the U.S. retail gasoline price that came from crude oil in January 2026.",
      source: "U.S. EIA data, reported by the American Petroleum Institute",
      sourceUrl: "https://www.api.org/news-policy-and-issues/news/2026/05/05/gas-prices-explained-what-goes-into-the-price-at-the-pump",
    },
    {
      value: "US$1.00 per litre",
      label: "Global average pump price of gasoline in 2025, ranging from about $0.33 to $2.35 across countries.",
      source: "IEA, End-Use Prices Data Explorer",
      sourceUrl: "https://www.iea.org/data-and-statistics/data-tools/end-use-prices-data-explorer",
    },
    {
      value: "18.4¢ vs 24.4¢",
      label: "U.S. federal excise tax per gallon on gasoline versus diesel.",
      source: "Fuel Price Grid, How U.S. diesel prices are set",
      sourceUrl: "https://fuelpricegrid.com/articles/how-diesel-prices-are-set",
    },
  ],
  stages: [
    {
      title: "Retail network",
      description: "Fuel stations are the most visible part of the industry.",
      points: [
        "Sites can be company-owned and operated, company-owned and dealer-operated, or dealer-owned under a brand",
        "Site selection depends on traffic, visibility, access and competition",
        "Convenience stores, food and car washes add non-fuel income",
        "Pricing teams set prices site by site against local competitors",
      ],
      image: "retailStation",
    },
    {
      title: "Commercial and industrial (B2B)",
      description: "Businesses buy fuel and products under contract.",
      points: [
        "Fleet fuel cards for trucking and delivery companies",
        "Bulk diesel for mining, construction, farming and power generation",
        "Bitumen for road building and roofing",
        "Contracts often link price to a published benchmark plus a fixed differential",
      ],
    },
    {
      title: "Aviation and marine",
      description: "Specialised fuels with strict quality and service requirements.",
      points: [
        "Into-plane fuelling at airports, often through joint ventures",
        "Marine bunker fuels sold at major ports",
        "Sustainable aviation fuel (SAF) is a growing segment",
      ],
    },
    {
      title: "Lubricants and specialities",
      description: "Smaller volumes but higher value per litre.",
      points: [
        "Engine oils, industrial lubricants and greases",
        "Made by blending base oils with additive packages",
        "Strong role for brands, technical service and distributors",
      ],
    },
    {
      title: "Pricing, supply and trading",
      description: "Behind the scenes, teams manage price risk and supply.",
      points: [
        "Wholesale prices track benchmark product prices",
        "Traders buy and sell cargoes to balance supply and demand",
        "Hedging protects margins against sudden price moves",
      ],
    },
    {
      title: "Customer and energy transition",
      description: "The retail model is adapting to new customer needs.",
      points: [
        "Loyalty programmes and mobile payment apps",
        "EV charging hubs at stations",
        "Lower-carbon fuels such as renewable diesel and biofuel blends",
      ],
    },
  ],
  diagrams: [
    {
      key: "price-breakdown",
      title: "What makes up the price at the pump",
      caption: "Shares of the U.S. retail price for gasoline and diesel in two recent months. The mix changes over time.",
    },
  ],
  equipment: [
    {
      name: "Fuel dispenser",
      role: "Measures and delivers fuel to vehicles",
      whereUsed: "Retail stations",
      engineeringNote: "Legal-for-trade meters are inspected and calibrated by authorities.",
    },
    {
      name: "Underground storage tank (UST)",
      role: "Stores fuel at the station",
      whereUsed: "Retail and commercial sites",
      engineeringNote: "Double-walled tanks and leak detection protect soil and groundwater.",
    },
    {
      name: "Automatic tank gauge",
      role: "Monitors stock levels and detects leaks",
      whereUsed: "Retail stations",
      engineeringNote: "Feeds replenishment planning and wet-stock reconciliation.",
    },
    {
      name: "Point of sale and payment",
      role: "Processes fuel and shop transactions",
      whereUsed: "Stations and fleet card networks",
      engineeringNote: "Must integrate with loyalty, pricing and fraud controls.",
    },
    {
      name: "EV charger",
      role: "Charges electric vehicles",
      whereUsed: "Retail hubs and fleet depots",
      engineeringNote: "Needs a strong grid connection; fast chargers draw high power.",
    },
    {
      name: "Lubricant blending plant",
      role: "Blends base oils and additives into finished lubricants",
      whereUsed: "Lubricant supply chain",
      engineeringNote: "Precise dosing and testing ensure each product meets its specification.",
    },
  ],
  engineering: [
    {
      title: "Site design and safety",
      text: "Stations are designed with hazardous-area zones, emergency stops, fire protection and safe traffic flow.",
    },
    {
      title: "Environmental protection",
      text: "Tank and pipework integrity, leak detection and vapour recovery prevent pollution.",
    },
    {
      title: "Metrology",
      text: "Dispensers must measure accurately because every litre sold is a legal transaction.",
    },
    {
      title: "Electrification",
      text: "Adding EV charging needs grid connections, load management and sometimes on-site batteries.",
    },
    {
      title: "Retail data platforms",
      text: "Pricing, loyalty and payment systems turn transaction data into insight on customers and margins.",
    },
  ],
  safety: [
    "Fire risk on the forecourt from fuel vapours",
    "Leaks from underground tanks into soil and groundwater",
    "Customer and staff safety around vehicles",
    "Safe handling of deliveries from road tankers",
  ],
  business: {
    model:
      "A retail site earns a fuel margin (pump price minus product cost, taxes and delivery) on every litre, plus income from the shop, food and services. Commercial sales earn a contracted margin over a benchmark price. Lubricants earn higher margins on smaller volumes.",
    revenueDrivers: [
      "Fuel volume per site",
      "Fuel margin per litre",
      "Non-fuel retail sales",
      "Commercial contract volumes",
      "Lubricant and speciality sales",
    ],
    costDrivers: [
      "Product supply cost",
      "Site operating costs, rent and staff",
      "Card and payment fees",
      "Marketing, branding and loyalty programmes",
      "Environmental compliance",
    ],
    kpis: [
      {
        name: "Fuel volume per site",
        definition: "Litres or gallons sold per site per year",
        whyItMatters: "Shows how productive each site is",
      },
      {
        name: "Retail fuel margin",
        definition: "Cents per litre earned after product cost, taxes and delivery",
        whyItMatters: "The core profit measure on fuel",
      },
      {
        name: "Non-fuel revenue share",
        definition: "Shop and services revenue as a share of gross profit",
        whyItMatters: "Reduces reliance on volatile fuel margins",
      },
      {
        name: "Loyalty penetration",
        definition: "Share of transactions made by loyalty members",
        whyItMatters: "Indicates customer retention and data value",
      },
      {
        name: "Market share",
        definition: "Share of fuel sold in a region",
        whyItMatters: "Measures competitive position",
      },
    ],
  },
  digital: [
    { solutionSlug: "supply-chain-optimisation", text: "Forecast site demand and keep tanks replenished without stock-outs." },
    { solutionSlug: "industrial-iot-monitoring", text: "Monitor tank levels, dispensers and leak sensors across the network." },
  ],
  didYouKnow: [
    "Pump prices differ widely between countries mainly because of taxes and price regulation, not just crude costs.",
    "When diesel refining margins are wide, refining can become the largest part of the diesel pump price.",
    "Many fuel stations earn a large share of their profit from the shop rather than from fuel.",
  ],
};
