# Bloomveil — Patch Notes

## 1.3.0 "Lay of the Land" — Dec 14, 2026
Map size unchanged (1,440 x 1,440 units); every zone filled with its own landscape.
- Rivers carved into the terrain: The Petalrun (Hollow Reach), The Rimeflow
  (frozen, Frostmantle Heights), The Moonrill (Moonroot Weald), The Molten
  Glassrun (glowing, Glassfire Barrens). Roads cross on stone causeway bridges.
- Lakes: Petalmere, Rimeglass Tarn (frozen), The Golden Mere, the two pools
  under Orl's falls, The Moonpool.
- Waterfalls with animated water and mist: Petalmere, Rimeglass Tarn (frozen),
  Orl west + east, The Moonpool.
- Caves (rock mounds with a mouth and loot): Mossmouth Hollow, Sporewell Grotto,
  Rimefang Cave, Undercroft of Orl, Gilded Burrow, Starglass Hollow, Kiln of
  Shards, Mooncap Den, Tomb of the Dune-King.
- Landmarks per zone: Standing Stones + Arch of the Old Road (Reach); Sunken
  Arches + The Drowned Elder + lily pads/reeds (Fen); The Rime Spires (Heights);
  hanging gardens by the falls (Orl); Isles of the Broken Moon (Crownlands);
  sea stacks, coral reefs, Wreck of the Pearl Gull (Saltveil); The Fallen Star
  crater (Starfall); The Obsidian Field + glowing fissures (Glassfire); The
  Capwood giant mushrooms (Moonroot); sandstone arches, mesas, The Buried
  Colossus (Sable). Boulders and crags scattered through every region.
- 30 named places show an area banner on arrival.
- Day/night cycle (24 min, from SYSTEMS.world.dayNight): moving sun, dawn/dusk
  colour, darker nights with stars; time of day is remembered between visits.
- Regional weather: petal rain (Reach, Orl), spore fog (Fen), frostbloom snow
  (Heights), pollen storm (Crownlands).
- Checked: no existing lantern, foe, item or merchant changed height.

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
