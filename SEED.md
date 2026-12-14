# Bloomveil — Procedural World Seed (Minecraft-style)
- World generation is seeded: terrain noise, vegetation, rocks, props and
  placement all derive from WORLD_SEED via mulberry32.
- Choose a seed: open the game with ?seed=12345 (or any word, e.g.
  ?seed=orchid) — it saves and reuses that seed on later visits.
- Same seed = same world for every player; share seeds to share worlds.
- New Game / Settings: show current seed, enter a new seed, random seed,
  regenerate world (reload with the new seed).
- Hand-designed landmarks/regions/dungeons stay anchored; procedural
  detail (trees, rocks, grass, props, ambient spawns) varies by seed.
