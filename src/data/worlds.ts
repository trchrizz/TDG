import { THEMES, type BiomeTheme, type ElementId } from "./themes.ts";

export interface WorldDef {
  id: string;
  mapId: string;
  themeId: ElementId;
}

const world = (themeId: ElementId): WorldDef => ({
  id: themeId === "default" ? "plain-01" : themeId, // "plain-01" keeps existing i18n keys
  mapId: "plain-01",
  themeId,
});

export const WORLDS: Record<string, WorldDef> = Object.fromEntries(
  (Object.keys(THEMES) as ElementId[]).map((id) => [world(id).id, world(id)])
);

export function themeFor(worldId: string): BiomeTheme {
  return THEMES[WORLDS[worldId]?.themeId ?? "default"];
}
