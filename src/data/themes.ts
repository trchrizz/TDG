// Biome themes: plain numbers only (no THREE). Every field is optional;
// a missing field keeps the meadow value hardcoded in the renderer.
export type ElementId =
  | "default" | "fire" | "water" | "earth" | "wind"
  | "lightning" | "ice" | "light" | "darkness";

export interface BiomeTheme {
  id: ElementId;
  sky?: [horizon: number, zenith: number];
  fogDensity?: number;
  sun?: [color: number, intensity: number];
  hemi?: [sky: number, ground: number, intensity: number];
  grass?: [dark: number, mid: number, light: number, dry: number, clover: number];
  dirt?: number;
  path?: number;
  liquid?: {
    deep: number; shallow: number; foam: number;
    emissive?: number; glow?: number; roughness?: number; flow?: number;
  };
  bridge?: number;
  fence?: number;
  rock?: number;      // mountain color
  floraTint?: number; // multiplies tree, bush and tuft colors
  groundDetail?: boolean; // false hides grass tufts and flowers
  // Per-world music + optional looping ambience (ElementWorlds §4; files under
  // public/audio/music/ and public/audio/ambience/). Absent → default track.
  audio?: { music: string; ambience?: string };
}

export const THEMES: Record<ElementId, BiomeTheme> = {
  default: { id: "default" },
  fire: {
    id: "fire", sky: [0x8a4a3a, 0x2a1a22], sun: [0xffb074, 1.6], hemi: [0xd98a6a, 0x2d2226, 0.75],
    grass: [0x231f22, 0x2d292e, 0x413a3c, 0x4a3a34, 0x35282a], dirt: 0x5a3a2a, path: 0x6b5a55,
    liquid: { deep: 0xd9370b, shallow: 0xff7a18, foam: 0x3a1208, emissive: 0xff4a00, glow: 0.7, roughness: 0.75, flow: 0.35 },
    bridge: 0x2e2a2c, fence: 0x3a3638, rock: 0x3a2c2e, floraTint: 0x5a403a, groundDetail: false,
  },
  water: {
    id: "water", sky: [0xbfe6ee, 0x3f8fc4], grass: [0x4f8f6a, 0x6fae7a, 0xa8cf8a, 0xd8cc9c, 0x5aa890],
    dirt: 0xc9b98a, path: 0xe8dec8, liquid: { deep: 0x0b7fb0, shallow: 0x38bdf8, foam: 0xe0f7ff },
    bridge: 0x9a8a72, rock: 0x6a8890,
  },
  earth: {
    id: "earth", sky: [0xe6cfae, 0x7a9cc0], sun: [0xffe0b0, 1.8],
    grass: [0x66704a, 0x7c8456, 0x9a9a66, 0xb89a68, 0x6e7a50], path: 0xc9b99a,
    liquid: { deep: 0x3a2a1e, shallow: 0x5a4230, foam: 0x7a6248, roughness: 0.9, flow: 0 },
    rock: 0xa8663c, fence: 0x77706a, floraTint: 0xc8b890,
  },
  wind: {
    id: "wind", sky: [0xdcecf8, 0x6aaae0], grass: [0x5a9a62, 0x78b870, 0xa8d488, 0xc8d890, 0x68a878],
    path: 0xf1f5f9, liquid: { deep: 0x8cc4ee, shallow: 0xc4e4fa, foam: 0xffffff, flow: 2 },
    rock: 0x9aa8bc, fence: 0xb8c4d0,
  },
  lightning: {
    id: "lightning", sky: [0x56607a, 0x1c2238], fogDensity: 0.02, sun: [0xbcd0ff, 1.25], hemi: [0x8a9ac8, 0x2a3038, 0.8],
    grass: [0x283038, 0x334155, 0x475569, 0x5a544a, 0x2f4048], dirt: 0x3a322a, path: 0x454a52,
    liquid: { deep: 0x0e7490, shallow: 0x22d3ee, foam: 0xe0ffff, emissive: 0x06b6d4, glow: 0.6, flow: 2.5 },
    bridge: 0x707a84, fence: 0xa8673a, rock: 0x3c4454, floraTint: 0x8890a0,
  },
  ice: {
    id: "ice", sky: [0xd8ecf8, 0x6a94c8], sun: [0xeaf4ff, 1.6], hemi: [0xe0f0ff, 0x8aa0b8, 0.9],
    grass: [0xbcd4e4, 0xdceef8, 0xf4fbff, 0xcfe0ec, 0xc4dcec], dirt: 0x9ab0c0, path: 0x5b7083,
    liquid: { deep: 0x7cc4e4, shallow: 0xb8e6f8, foam: 0xffffff, roughness: 0.35, flow: 0 },
    bridge: 0x8a9aa8, rock: 0xa8c4dc, floraTint: 0xd8ecff, groundDetail: false,
  },
  light: {
    id: "light", sky: [0xfbeecb, 0x7ab8ec], sun: [0xfff2c8, 2.0], hemi: [0xfff6dc, 0xa89868, 0.95],
    grass: [0xbfa864, 0xd6c87a, 0xeadf9c, 0xe8d490, 0xc8c070], path: 0xf2e6c8,
    liquid: { deep: 0x2ab8b0, shallow: 0x7ee0d0, foam: 0xfff4c0 },
    bridge: 0xe8e2d4, fence: 0xf0ece0, rock: 0xd8d0c0, floraTint: 0xfff0b0,
  },
  darkness: {
    id: "darkness", sky: [0x2a2046, 0x0a0818], fogDensity: 0.022, sun: [0x9a8ae0, 1.0], hemi: [0x6a5aa0, 0x1a1428, 0.75],
    grass: [0x1e1a2a, 0x272235, 0x383050, 0x342c40, 0x2a2440], dirt: 0x2a2030, path: 0x94a3b8,
    liquid: { deep: 0x3b0a6e, shallow: 0x9333ea, foam: 0xd8b4fe, emissive: 0x7e22ce, glow: 0.7, flow: 0.4 },
    bridge: 0x4a4658, fence: 0x2a2830, rock: 0x2c2440, floraTint: 0x6a5c90,
  },
};