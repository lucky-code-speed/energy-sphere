/**
 * Central image registry.
 * All images in /public/images/home are AI-generated with Microsoft Copilot
 * for this proof of concept. They do not show real company facilities.
 */
export interface MediaImage {
  src: string;
  alt: string;
}

export const images = {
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
} satisfies Record<string, MediaImage>;

export type ImageKey = keyof typeof images;

export const segmentImages: Record<"upstream" | "midstream" | "downstream", MediaImage> = {
  upstream: images.upstream,
  midstream: images.midstream,
  downstream: images.downstream,
};
