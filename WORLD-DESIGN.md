# Bloomveil — In-Game World Design (x8, 11.5 km)
## Spawn vista
Shrine gallery murals flanking the starting road, first Bloom Lantern,
world-tree + broken pearl moon + conservatory spires on the horizon,
golden road leading north to the Cinder Gate.
## Regions (match region panoramas)
- Hollow Reach (core): emerald plain, marble ruins, giant flowers, Emberhold
- Mirewater Fen: lily water, boardwalks, drowned chapel, spore fog
- Frostmantle Heights: frostbloom snow, glass conservatories, crystal grotto
- Orl Waterfall City: marble cliffs, bridges, falls, palace
- Orchid Crown: pollen fields, orchid palace, Shattered Dais
- Frontiers: Saltveil coral coast/shell gate, Starfall crystal basin,
  Glassfire barrens, Moonroot weald, Sable pearl dunes
## Routes & POIs
Golden roads + passes between regions; ruins/caves/field bosses/merchants/
lanterns every ~400-600 units; 4 legacy dungeon entrances framed in-world;
boss arenas with monster banners; guidance wisps from lanterns.
## Dressing
Giant luminous flowers, mushroom rings, crystals, coral braziers, marble
pillars/vines/arches, asset murals as shrine art, petal/spore ambience,
day/night + weather (petal rain, spore fog, pollen storm).

## Built in-game (1.3.0) — current map size (1,440 x 1,440 units)
| Zone | Water | Landmarks | Cave |
|---|---|---|---|
| Hollow Reach | Petalmere + waterfall, The Petalrun + causeway bridge | Standing Stones, Arch of the Old Road, boulders | Mossmouth Hollow |
| Mirewater Fen | lily pads + reeds on the fen water | Sunken Arches, The Drowned Elder | Sporewell Grotto |
| Frostmantle Heights | Rimeglass Tarn (frozen) + frozen fall, The Rimeflow (frozen) | The Rime Spires, crags | Rimefang Cave |
| Orl | west + east waterfalls and pools | hanging gardens | Undercroft of Orl |
| Crownlands | The Golden Mere | Isles of the Broken Moon | Gilded Burrow |
| Saltveil Coast | coral reefs in the shallows | sea stacks, Wreck of the Pearl Gull | — |
| Starfall Basin | — | The Fallen Star crater | Starglass Hollow |
| Glassfire Barrens | The Molten Glassrun (glowing) | The Obsidian Field, fissures | Kiln of Shards |
| Moonroot Weald | The Moonpool + waterfall, The Moonrill | The Capwood (giant mushrooms) | Mooncap Den |
| Sable Dunes | — | sandstone arches, mesas, The Buried Colossus | Tomb of the Dune-King |

Day/night (24 min) and regional weather are live. Code: rivers/lakes/falls data
and terrain carving in `src/engine.js` (LAKES, RIVERS, FALLS, landCarve);
everything built on top in `src/world.js` (landscape pass, day/night + weather).
