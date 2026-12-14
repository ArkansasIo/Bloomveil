# Bloomveil Open World (Elden Ring-scale structure, original Bloomveil IP)

No Elden Ring assets/names are used; this is the same *structure* at full scale,
built on the exact Cinderveil codebase, which already contains the skeleton:

## Regions (5 macro biomes + 5 frontiers)
- Core / Hollow Reach (starting plain, Emberhold town, Road of Fallen Pillars,
  Ashbound Ruins, Cinder Gate) — Limgrave role
- Fen / Mirewater Fen + Drowned Chapel — Liurnia role
- Heights / Frostmantle Heights + White Vigil — Mountaintops role
- City / Orl Hollow City + Palace of the Hollow Heir — Leyndell role
- Crown / Ashfields + Shattered Dais — endgame role
- Frontiers: Saltveil Coast, Starfall Basin, Glassfire Barrens,
  Moonroot Weald, Sable Dunes — Caelid/Altus-style side regions

## Legacy dungeons (4) + arenas
Catacombs of the Unlit, Sunken Cistern, Hollowfrost Grotto, Gaol of Orl,
each with a named boss; plus overworld boss arenas and frontier wardens.

## Open-world systems to surface
- Bloom Lanterns = Sites of Grace (rest, level, fast travel, guidance wisps)
- Fogged parchment map + map fragments per region, markers, lost spores
- Spectral pearl stag mount (summon, sprint, double jump) for traversal
- Field bosses (coral golem, moonpetal dragon, pollen knight), roaming packs,
  wandering merchant, grace-guided main path with free exploration
- Day/night + regional atmosphere, landmarks visible across regions
  (world-tree, broken pearl moon, conservatory spires, orchid palace)

## New assets (assets/art/)
- bloomveil-openworld-map.jpg — full illustrated world map
- bloomveil-openworld-regions.jpg — 6 region panoramas
- bloomveil-legacy-dungeons.jpg — 6 dungeon/boss panels
- bloomveil-mount-creatures.jpg — mount + field creatures/bosses

## World scale (Elden Ring size)
- Current exact layout: 1,440 x 1,440 units (WORLD=720), 5 biomes + 5 frontiers.
- Target: x4 coordinate scale = 5,760 x 5,760 units (~5.8 km across if 1 unit = 1 m,
  ~33 km²) with chunk streaming, lower fog density for landmark vistas,
  mount traversal tuned so cross-region rides take minutes, not seconds,
  and POI density filled in per region (ruins, caves, field bosses, merchants,
  lanterns every ~400-600 units) so scale feels inhabited, not empty.
- Camera far plane, sky sphere, broken-moon crown and shadow cascades scale with it.
- CHOSEN BY USER: x8 scale — 11,520 x 11,520 units (~11.5 km across, ~132 km²),
  Elden Ring / Lands Between-sized. Mount + lantern fast travel carry traversal;
  POI density and chunk streaming are mandatory at this scale.
