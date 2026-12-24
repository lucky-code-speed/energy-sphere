/**
 * Central image registry.
 * All images in /public/images are AI-generated with Microsoft Copilot
 * for this proof of concept. They do not show real company facilities.
 */
export interface MediaImage {
  src: string;
  alt: string;
}

export const images = {
  /* ---- Home (v1.5 stage 1) ---- */
  hero: {
    src: "/images/home/hero-offshore-platform.webp",
    alt: "Offshore oil and gas production platform at dusk with a glowing flare stack",
  },
  upstream: {
    src: "/images/home/segment-upstream.webp",
    alt: "Onshore oil field at sunrise with pumpjacks and a drilling rig",
  },
  midstream: {
    src: "/images/home/segment-midstream.webp",
    alt: "Above-ground pipeline crossing open land towards a processing facility",
  },
  downstream: {
    src: "/images/home/segment-downstream.webp",
    alt: "Oil refinery illuminated at night with distillation columns and storage tanks",
  },
  drillingRig: {
    src: "/images/home/equipment-drilling-rig.webp",
    alt: "Land drilling rig with crew on the drill floor and drill pipe on racks",
  },
  beamPump: {
    src: "/images/home/equipment-beam-pump.webp",
    alt: "Beam pump (pumpjack) silhouetted against a sunset",
  },
  compressorStation: {
    src: "/images/home/equipment-compressor-station.webp",
    alt: "Natural gas compressor station with compressor units and yellow gas piping",
  },
  tankFarm: {
    src: "/images/home/equipment-tank-farm.webp",
    alt: "Aerial view of large white floating-roof storage tanks in a tank farm",
  },
  distillationColumn: {
    src: "/images/home/equipment-distillation-column.webp",
    alt: "Tall refinery distillation columns and heat exchangers against a blue sky",
  },

  /* ---- Academy (v1.5 stage 2) ---- */
  seismicVessel: {
    src: "/images/academy/seismic-vessel.webp",
    alt: "Seismic survey vessel at sea towing long streamer cables behind it",
  },
  lngCarrier: {
    src: "/images/academy/lng-carrier.webp",
    alt: "LNG carrier with spherical cargo tanks berthed at an export terminal with loading arms",
  },
  controlRoom: {
    src: "/images/academy/refinery-control-room.webp",
    alt: "Refinery control room with operators at consoles facing large process display screens",
  },
  fuelTerminal: {
    src: "/images/academy/fuel-terminal-loading.webp",
    alt: "Road tanker trucks at a fuel terminal loading rack under a covered canopy at dusk",
  },
  retailStation: {
    src: "/images/academy/retail-fuel-station.webp",
    alt: "Retail fuel station at dusk with fuel dispensers, a convenience store and EV chargers",
  },
} satisfies Record<string, MediaImage>;

export type ImageKey = keyof typeof images;

export const segmentImages: Record<"upstream" | "midstream" | "downstream", MediaImage> = {
  upstream: images.upstream,
  midstream: images.midstream,
  downstream: images.downstream,
};
