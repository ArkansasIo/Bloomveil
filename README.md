# Bloomveil (exact-file reskin of Cinderveil)

Built from the owner's original Cinderveil/Ashbound Realms files, with every
world image asset reskinned to Bloomveil (see ASSET-MAP in the asset pack).

- `index.html` — title/HUD shell, BLOOMVEIL branding, original title/menu look
- `src/` — original game code (game/data/engine/world/expeditions/story/music/ui,
  art/catalog/effects/rpg, style.css) with:
  - localStorage save shim replacing the Aura host state
  - `src/aura-kit/media.js` local asset helper replacing Aura media
  - Bloomveil atmosphere palette (teal fog/sky, pearl broken moon, teal water)
  - title/menu anti-overlap responsive fixes (iPhone/iPad portrait+landscape)
  - PS5 DualSense + Xbox gamepad, mouse + keyboard, and touch controls (original)
- `assets/` — all 70 Bloomveil images as real files (cover, sheets, murals,
  banners, terrain textures). The same images are also embedded in
  `src/assets-data-*.js`, so the game still runs if `assets/` is missing.
- `meshes/` — 14 OBJ models; 13 are placed in the world at load time
  (flowers, trees, mushrooms, crystals, pines, rocks, lantern posts, gates,
  statues). `terrain_chunk.obj` is a reference sample only.
- Settlements (1.2.0): Coral Cove, Saltveil Reef Port, Glasshollow,
  Moonroot Boughs, Pearlwell Oasis, Starfall Spires and Orchid Crown City,
  each with a Bloom Lantern — built in `src/world.js` (see SETTLEMENTS.md).
- Landscape (1.3.0): rivers, lakes, waterfalls, caves and landmarks in every
  zone, plus day/night and regional weather (see WORLD-DESIGN.md).

Run: serve this folder statically (e.g. `python3 -m http.server`) and open
index.html. Three.js loads from CDN.

Note on world size: the code still uses the original layout (`WORLD = 720`,
1,440 x 1,440 units). The x8 scale described in OPENWORLD.md and earlier
patch notes is a design target, not yet implemented.
