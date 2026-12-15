# Bloomveil — Patch Notes

## 1.2.0 "Villages of the Veil" — Dec 14, 2026
- Seven new settlements built in-world, each with a Bloom Lantern (fast travel),
  its own area banner and town music:
  Coral Cove (-585, 300), Saltveil Reef Port (-541, 546), Glasshollow (480, -112),
  Moonroot Boughs (318, -505), Pearlwell Oasis (655, -478),
  Starfall Spires (610, 380), Orchid Crown City (-140, -575).
- 13 OBJ meshes from meshes/ now load in-game as instanced world dressing
  (~870 placements): giant flowers + pollen fields, bloom trees, glow mushrooms,
  crystal clusters, frostbloom pines, moss rocks, road lantern posts, thorn gates
  at settlement roads, gardener-knight / pearl-stag / orchid-warden statues.
- All 70 images written out as real files under assets/ (ashforge-engine.png is
  now a true PNG).
- Offline cache bumped to bloomveil-v1.2.0.

## 1.1.0 "Settlements & Seeds" — Dec 14, 2026
- Towns/villages/cities designed + world detail pass.
- Procedural world seed (?seed=, Minecraft-style, shareable).
- World mesh files (14 OBJ + seeded generator in meshes/).
- Error fixes: boot watchdog, error guard, WebGL check, texture fallback.
- Asset images in-game: shrine gallery + murals everywhere.

## 1.0.0 "Bloomveil" — Dec 14, 2026
- Full reskin of Cinderveil/Ashbound Realms into Bloomveil: cover, 26 drop-in
  world assets, terrain textures per biome, marble ruin structures.
- Open world at Elden Ring scale: x8 world (11.5 km across, ~132 km²),
  5 biomes, 13 regions, 5 frontier zones, 4 legacy dungeons, field bosses.
- Spectral pearl stag mount, Bloom Lantern grace sites, map + fragments.
- Asset art in-world: region murals, monster banners, dungeon art, cover mural.
- Monsters and everything in the world re-paletted (777 colors): petal/spore/
  pollen language, emerald/teal/coral/pearl/gold.
- Combat FX system: petal hit bursts, spore trails, pollen parry flash,
  healing bloom, death bloom, boss phase nova, shockwave rings, hitstop,
  camera shake, rumble; ailments (poison/rot/bleed/frost/sleep/madness/blight)
  and buffs/coats from the exact codebase.
- Title/menus redesigned to match the original site, no overlap/cutoff on
  iPhone/iPad portrait + landscape.
- Controls: PS5 DualSense, Xbox, mouse + keyboard (pointer-lock look),
  touch joystick/buttons; prompt glyphs switch per device.
- Saves in localStorage (settings, save, character slots).

## Update system
- Version shown on title screen; Patch Notes in the main menu + System tab.
- On load, if the stored version differs, show "What's new" once.
- Changelog kept in PATCHNOTES.md and mirrored in-game (data.js PATCH_NOTES).
