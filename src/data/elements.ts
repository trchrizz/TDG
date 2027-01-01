// Elemental monster variants: existing enemy type + affix. Pure data, no THREE.
// Matchups come from ELEMENT_MATRIX (types.ts); nothing to configure here.
import type { RGB } from "./types.ts";
import type { ElementId } from "./themes.ts";

export type VariantElement = Exclude<ElementId, "default">;

export interface ElementAffix {
  element: VariantElement;
  tint: RGB; // multiplies the enemy's vertex colors, also colors the marker
  hpMul: number;
  speedMul: number;
}

const affix = (element: VariantElement, tint: RGB, hpMul: number, speedMul: number): ElementAffix =>
  ({ element, tint, hpMul, speedMul });

export const ELEMENT_AFFIXES: Record<VariantElement, ElementAffix> = {
  fire: affix("fire", [1.6, 0.6, 0.35], 1.0, 1.05),
  ice: affix("ice", [0.7, 1.15, 1.6], 1.1, 0.95),
  water: affix("water", [0.45, 0.8, 1.5], 1.1, 1.0),
  earth: affix("earth", [1.15, 0.85, 0.55], 1.4, 0.8),
  wind: affix("wind", [0.8, 1.45, 1.1], 0.75, 1.35),
  lightning: affix("lightning", [1.5, 1.4, 0.4], 0.85, 1.2),
  light: affix("light", [1.6, 1.5, 1.05], 1.2, 1.0),
  darkness: affix("darkness", [0.75, 0.45, 1.25], 1.0, 1.15),
};

export function variantShare(wave: number): number {
  return wave < 3 ? 0 : Math.min(0.5, 0.2 + 0.05 * (wave - 3));
}

// FNV-1a + final mix, 0..1. Separate from ctx.rng so the run stream is untouched.
function hash01(key: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 0x01000193);
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export function rollAffix(
  element: ElementId,
  seed: number,
  worldId: string,
  wave: number,
  spawnIndex: number
): ElementAffix | undefined {
  if (element === "default") return undefined;
  if (hash01(`${seed}|${worldId}|${wave}|${spawnIndex}`) >= variantShare(wave)) return undefined;
  return ELEMENT_AFFIXES[element];
}