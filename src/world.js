'use strict';
// =====================================================================
//  Cinderveil — world construction: terrain, water, structures, props,
//  arenas, lanterns, foes, pickups, grass and regional atmosphere
// =====================================================================
const RM = (z, off = 0) => [pathX(z) + off, z];
const RW = (x, off = 0) => [x, roadWZ(x) + off];
const RE = (x, off = 0) => [x, roadEZ(x) + off];

// ---------- clear zones: places props must keep away from ----------
const ZONES = [];
const zone = (x, z, r) => ZONES.push({ x, z, r });
const zoneHit = (x, z, pad = 0) => { for (const q of ZONES){ const dx = x - q.x, dz = z - q.z, r = q.r + pad; if (dx * dx + dz * dz < r * r) return true; } return false; };
ARENAS.forEach(A => zone(A.x, A.z, A.R + 12));
// rivers, lakes and waterfall cliffs claim their ground before anything is built
LAKES.forEach(L => zone(L.x, L.z, L.R + 3));
RIVERS.forEach(R => R.S.forEach(q => zone(q.x, q.z, R.w + 2.5)));
FALLS.forEach(F => zone(F.x, F.z, 9));

// ---------- lanterns ----------
const SHRINES = [
  ['Lantern of the Old Road', ...RM(104, 4.2)], ['Lantern of the Fallen Pillars', ...RM(-8, -4.5)], ['Lantern before the Gate', ...RM(-132, 4.5)],
  ['Lantern of the Sinking Road', ...RW(-292, 5)], ['Lantern of the Stilt Village', ...RW(-470, 6)], ['Lantern of the Drowned Chapel', ...RW(-585, -6)],
  ['Lantern of the Rime Pass', ...RE(288, -5)], ['Lantern of the Frozen Steps', ...RE(420, 5)], ['Lantern of the White Vigil', ...RE(538, 6)],
  ['Lantern of the Broken Arch', ...RM(272, 5)], ['Lantern of the Market of Ash', ...RM(398, 6)], ['Lantern of the Heir’s Stair', ...RM(582, 6)],
  ['Lantern of the Crown’s Shadow', ...RM(-252, 5)], ['Lantern of the Ashfields', ...RM(-380, 6)], ['Lantern of the Shattered Dais', ...RM(-552, 6)],
].map(([name, x, z]) => ({ name, x, z }));
// dungeon entrances in the overworld, and a lantern inside each dungeon (appended for save compatibility)
const DUN_ENT = { catacomb: RM(20, 30), cistern: RW(-410, -34), grotto: RE(432, -32), gaol: RM(446, -44) };
DUNGEONS.forEach(D => { const [x, z] = DUN_ENT[D.id]; D.ent = { x, z }; zone(x, z, 7); SHRINES.push({ name: 'Lantern of ' + D.name.replace(/^The /, 'the '), x: D.lantern.x, z: D.lantern.z, dun: D }); });
for (const frontier of FRONTIERS){
  const [x, z] = frontier.lantern;
  SHRINES.push({ name: 'Lantern of ' + frontier.name, x, z });
  zone(...frontier.site, 30);
}
SHRINES.forEach(s => { s.macro = s.dun ? s.dun.macro : rectAt(s.x, s.z).id; s.mapX = s.dun ? s.dun.ent.x : s.x; s.mapZ = s.dun ? s.dun.ent.z : s.z; zone(s.x, s.z, 9); });

// ---------- foes ----------
const frontierWardens = [
  ['reedguard', 'Brinebound Tollkeeper', 1700, 140, 'rot', 'poison', 32, 0x457d6d, 0xc0ff78, 'A drowned collector who still guards the road to the last bell on Saltveil Coast.'],
  ['templar', 'Astral Penitent', 2600, 180, 'frost', 'frost', 34, 0x4b6cb2, 0xaec0ff, 'The last knight of the observatory wears shards of its shattered lens.'],
  ['crownguard', 'Crucible Revenant', 4000, 220, 'fire', 'blight', 34, 0x553a57, 0xffaa05, 'The furnace keeper outlasted the foundry and still carries its heat.'],
  ['templar', 'Rootbound Shepherd', 3100, 195, 'frost', 'sleep', 36, 0x574e80, 0xa777ff, 'The shepherd rouses the mooncaps that grow beneath the oldest roots.'],
  ['crownguard', 'Sable Sunwarden', 4400, 260, 'radiant', 'bleed', 42, 0x58716b, 0xffc149, 'One of the old temple’s guardians still stands above the dunes.'],
];
for (const [i, frontier] of FRONTIERS.entries()){
  const [base, name, hp, poise, elem, ailment, sb, metal, eye, desc] = frontierWardens[i];
  const original = EDEF[base];
  const weapons = [{ kind: 'reaper', len: 2.05, col: metal }, { kind: 'sword', len: 1.6, wide: true, col: metal }, { kind: 'hammer', len: 1.45, head: .9, col: metal }, { kind: 'twinblade', len: 1.35, col: metal }, { kind: 'spear', len: 2.4, col: metal }];
  EDEF[frontier.boss] = {
    ...original, name, desc, rank: 'Champion', region: frontier.name, hp, poise, elem, ailment, sb,
    field: true, unique: true, leash: 58, barY: 3.2, embers: hp * 3, drops: null,
    mul: 1.3 + i * .27, once: [frontier.reward, i === 2 ? 'forge3' : 'forge2'],
    atks: i === 0 ? ['sp1', 'sp3', 'el3'] : i === 1 ? ['el1', 'el3', 'el4'] : ['gh1', 'gh2', 'el4'],
    look: { ...original.look, armor: metal, metal, eye, eye2: 0xffd480, scale: 1.65, helm: 'crown', shield: null, weapon: weapons[i] },
  };
}
EDEF.mooncap_prowler = { ...EDEF.rimewolf, name: 'Mooncap Prowler', region: 'Moonroot Weald', ailment: 'sleep', sb: 34, desc: 'A wolf with mooncap growths along its spine.', look: { ...EDEF.rimewolf.look, fur: 0x2f357b, fur2: 0x615aa5, eye: 0xc083ff } };
EDEF.dune_wraith = { ...EDEF.wraith, name: 'Dune Lantern Wraith', region: 'Sable Dunes', ailment: 'madness', sb: 31, desc: 'Lamplight shines through the mask of a drifting temple servant.', look: { ...EDEF.wraith.look, armor: 0x3b9433, cloth: 0x516762, eye: 0xffb525 } };
const SPAWNS = [
  ['rookfang', ...RM(67, 10)], ['rookfang', ...RM(63, 14)],
  ['murkgill', -491, 507], ['murkgill', -480, 515],
  ['wicknose', -497, -543], ['wicknose', -540, -570],
  ['silkcarapace', 504, 498], ['silkcarapace', 526, 510],
  // The Hollow Reach → the Cinder Gate (original placements)
  ...[['husk', 3, 74], ['husk', -4, 64], ['husk', 13, 44], ['husk', 8, 38], ['husk', -2, 14], ['hound', -26, 18], ['hound', -29, 23], ['hound', -23, 26],
    ['husk', -14, -26], ['husk', -9, -34], ['husk', 4, -46], ['husk', -3, -52], ['elite', 0, -72], ['husk', 12, -96], ['husk', 16, -104], ['hound', 24, -84], ['hound', 27, -89],
    ['husk', 3, -112], ['husk', -5, -117], ['husk', 1, -121]].map(([t, o, z]) => [t, ...RM(z, o)]),
  ['roadwarden', ...RW(-150, 3)], ['roadwarden', ...RE(160, -3)], ['husk', ...RW(-100, 6)], ['husk', ...RW(-200, -8)], ['hound', ...RE(205, 22)], ['hound', ...RE(210, 26)], ['husk', ...RE(110, 5)],
  // Mirewater Fen
  ['wretch', ...RW(-280, 4)], ['wretch', ...RW(-305, -7)], ['wretch', ...RW(-335, 12)], ['wretch', ...RW(-360, 3)], ['wretch', ...RW(-366, -9)], ['wretch', ...RW(-372, 8)],
  ['stalker', ...RW(-390, 30)], ['stalker', ...RW(-394, 34)], ['stalker', ...RW(-386, 36)],
  ['fenwitch', ...RW(-350, -24)], ['reedguard', ...RW(-452, 4)], ['reedguard', ...RW(-488, -6)], ['wretch', ...RW(-430, -14)], ['wretch', ...RW(-500, 16)], ['wretch', ...RW(-520, -4)],
  ['fenwitch', ...RW(-505, 30)], ['stalker', ...RW(-560, -34)], ['stalker', ...RW(-565, -38)], ['stalker', ...RW(-555, -40)], ['wretch', ...RW(-600, 4)], ['wretch', ...RW(-630, -6)],
  ['fenwitch', ...RW(-645, 22)], ['reedguard', ...RW(-615, -24)], ['wretch', ...RW(-600, -46)], ['wretch', ...RW(-630, -48)],
  // Frostmantle Heights
  ['sentry', ...RE(268, 3)], ['sentry', ...RE(300, -4)], ['sentry', ...RE(332, -10)], ['rimeseer', ...RE(342, -30)], ['sentry', ...RE(362, 5)],
  ['rimewolf', ...RE(382, 40)], ['rimewolf', ...RE(386, 44)], ['rimewolf', ...RE(378, 46)], ['sentry', ...RE(400, -6)], ['templar', ...RE(452, 2)], ['sentry', ...RE(445, 14)],
  ['sentry', ...RE(470, -8)], ['rimeseer', ...RE(482, 26)], ['rimewolf', ...RE(500, -40)], ['rimewolf', ...RE(505, -44)], ['rimewolf', ...RE(496, -46)],
  ['sentry', ...RE(520, 4)], ['templar', ...RE(552, 8)], ['sentry', ...RE(552, -8)], ['sentry', ...RE(575, 12)], ['rimeseer', ...RE(600, -24)], ['templar', ...RE(650, 10)],
  // Orl, the Hollow City
  ['revenant', ...RM(268, 6)], ['revenant', ...RM(288, -8)], ['carrion', ...RM(300, 40)], ['carrion', ...RM(304, 44)], ['revenant', ...RM(312, 12)], ['revenant', ...RM(352, -14)],
  ['courtier', ...RM(380, 8)], ['revenant', ...RM(384, -24)], ['revenant', ...RM(405, 20)], ['courtier', ...RM(412, -8)], ['revenant', ...RM(440, 4)], ['revenant', ...RM(462, -10)],
  ['carrion', ...RM(500, -50)], ['carrion', ...RM(504, -46)], ['carrion', ...RM(496, -54)], ['revenant', ...RM(530, 8)], ['courtier', ...RM(552, -6)], ['revenant', ...RM(565, 14)],
  ['gilded', ...RM(600, -6)], ['gilded', ...RM(612, 7)], ['gilded', ...RM(624, -5)], ['revenant', ...RW(-60, 0).map((v, i) => i ? 430 : -200)],
  // The Crownlands
  ['cinderhound', ...RM(-280, 36)], ['cinderhound', ...RM(-284, 40)], ['crownguard', ...RM(-300, 2)], ['crownguard', ...RM(-360, -4)], ['wraith', ...RM(-392, -30)],
  ['cinderhound', ...RM(-330, -40)], ['cinderhound', ...RM(-334, -44)], ['cinderhound', ...RM(-326, -46)], ['crownguard', ...RM(-420, 5)], ['crownguard', ...RM(-440, -6)],
  ['cinderhound', ...RM(-452, -45)], ['cinderhound', ...RM(-456, -40)], ['crownguard', ...RM(-470, 3)], ['wraith', ...RM(-505, 26)], ['crownguard', ...RM(-530, -4)],
  ['cinderhound', ...RM(-512, 36)], ['cinderhound', ...RM(-516, 40)], ['crownguard', ...RM(-565, 3)],
  // Dragons
  ['drake', ...RM(-400, 62)], ['drake', ...RM(-560, -54)], ['wyrm', ...RE(630, -62)],
  // Champions
  ['morrow', -615, roadWZ(-615) - 38], ['ysolde', ...RE(612, 2)], ['cassien', ...RM(668, 0)], ['orvek', ...RM(-486, 0)],
];
for (const frontier of FRONTIERS){
  const [x, z] = frontier.site, [lx, lz] = frontier.lantern;
  SPAWNS.push([frontier.boss, x, z]);
  for (const [i, [dx, dz]] of [[16, 45], [-18, 35], [27, -25], [-24, -30], [36, 16], [-31, -7]].entries()){
    SPAWNS.push([frontier.foes[i % frontier.foes.length], x + dx, z + dz]);
  }
  SPAWNS.push([frontier.foes[0], lx + 25, lz + (z > lz ? 28 : -28)]);
}
DUNGEONS.forEach(D => D.spawns.forEach(([t, dx, dz]) => SPAWNS.push([t, D.ox + dx, dz])));
const CHAPEL = { x: -615, z: roadWZ(-615) - 38 };
SPAWNS.forEach(([, x, z]) => zone(x, z, 3));

// ---------- pickups ----------
const PICKDEF = [
  // The Hollow Reach (original)
  ['k_note1', 'note_road', 1, ...RM(106, -3)], ['k_moss1', 'moss', 3, ...RM(42, 11)], ['k_pot1', 'pot', 4, ...RM(70, -12)], ['k_locket', 'locket', 1, ...RM(30, 22)],
  ['k_buckler', 'buckler', 1, ...RM(22, -31)], ['k_shard1', 'shard', 2, ...RM(2, 7)], ['k_hatchet', 'hatchet', 1, pathX(-30) - 12, -27], ['k_huskh', 'husk_head', 1, pathX(-30) - 9, -33],
  ['k_huskc', 'husk_chest', 1, pathX(-30) - 15, -31], ['k_huska', 'husk_arms', 1, ...RM(-48, 9)], ['k_huskl', 'husk_legs', 1, pathX(-50) + 10, -51], ['k_charm', 'charm', 1, ...RM(-12, 45)],
  ['k_seed1', 'seed', 1, ...RM(-60, -40)], ['k_ashh', 'ash_head', 1, pathX(-72) + 5, -78], ['k_asha', 'ash_arms', 1, pathX(-72) - 5, -78], ['k_ashl', 'ash_legs', 1, pathX(-72) + 2, -66],
  ['k_note2', 'note_ruins', 1, pathX(-72) - 3, -66], ['k_grease', 'grease', 3, ...RM(-100, 13)], ['k_seed2', 'seed', 1, pathX(-100) + 16, -96], ['k_note3', 'note_warden', 1, ...RM(-136, -4)],
  ['k_moss2', 'moss', 2, ...RM(-124, 6)], ['k_heart', 'heart', 1, ...RM(-150, 42)], ['k_pot2', 'pot', 3, ...RM(-10, -8)],
  ['k_knife', 'pilgrim_knife', 1, ...RM(60, -18)], ['k_forge_c1', 'forge1', 2, ...RM(-90, 20)], ['k_hare', 'hare', 1, ...RW(-180, 18)], ['k_moss_c', 'moss', 2, ...RE(150, -14)], ['k_graven', 'graven', 1, ...RE(200, 25)],
  // Mirewater Fen
  ['k_fen_salve', 'salve', 3, ...RW(-300, 10)], ['k_fen_rotpot', 'rot_pot', 4, ...RW(-362, -22)], ['k_fen_head', 'fen_head', 1, ...RW(-420, 25)], ['k_fen_chest', 'fen_chest', 1, ...RW(-480, -20)],
  ['k_fen_arms', 'fen_arms', 1, ...RW(-522, 28)], ['k_fen_legs', 'fen_legs', 1, ...RW(-445, -28)], ['k_fen_forge', 'forge1', 3, ...RW(-560, -26)], ['k_fen_seed', 'seed', 1, ...RW(-648, 28)],
  ['k_fen_cleaver', 'mire_cleaver', 1, ...RW(-400, 32)], ['k_fen_note1', 'note_fen1', 1, ...RW(-466, -4)], ['k_fen_note2', 'note_fen2', 1, CHAPEL.x + 3, CHAPEL.z + 18], ['k_fen_mossheart', 'mossheart', 1, CHAPEL.x, CHAPEL.z - 11],
  ['k_fen_ember', 'knight_ember', 1, ...RW(-330, 30)], ['k_fen_forge2', 'forge2', 1, ...RW(-620, 30)],
  // Frostmantle Heights
  ['k_h_note1', 'note_heights1', 1, ...RE(292, 8)], ['k_h_draught', 'draught', 3, ...RE(320, -12)], ['k_h_rimepot', 'rime_pot', 4, ...RE(370, 20)], ['k_h_spear', 'rime_spear', 1, ...RE(410, -26)],
  ['k_h_chest', 'rime_chest', 1, ...RE(440, 22)], ['k_h_arms', 'rime_arms', 1, ...RE(470, -18)], ['k_h_legs', 'rime_legs', 1, ...RE(500, 24)], ['k_h_forge2', 'forge2', 2, ...RE(520, -30)],
  ['k_h_grease', 'rime_grease', 3, ...RE(395, 12)], ['k_h_rimewall', 'rimewall', 1, ...RE(590, 40)], ['k_h_note2', 'note_heights2', 1, ...RE(568, -14)], ['k_h_seed', 'seed', 1, ...RE(645, -35)],
  ['k_h_ember', 'knight_ember', 2, ...RE(350, -30)], ['k_h_knot', 'knot', 1, ...RE(660, 22)], ['k_h_forge', 'forge1', 3, ...RE(300, 26)],
  // Orl, the Hollow City
  ['k_c_note1', 'note_city1', 1, ...RM(262, 8)], ['k_c_resin', 'gold_resin', 3, ...RM(300, -20)], ['k_c_axe', 'revenant_axe', 1, ...RM(345, 30)], ['k_c_halberd', 'orl_halberd', 1, ...RM(470, -40)],
  ['k_c_note2', 'note_city2', 1, ...RM(404, 14)], ['k_c_forge', 'forge1', 3, ...RM(380, -25)], ['k_c_forge2', 'forge2', 2, ...RM(540, 28)], ['k_c_seed', 'seed', 1, ...RM(500, -60)],
  ['k_c_moss', 'moss', 4, ...RM(450, 20)], ['k_c_note3', 'note_city3', 1, ...RM(684, 4)], ['k_c_keeper', 'keeper', 1, ...RM(560, -50)], ['k_c_ember', 'knight_ember', 2, ...RM(620, -16)],
  ['k_c_pot', 'pot', 4, ...RM(330, 16)],
  // The Crownlands
  ['k_n_note1', 'note_crown1', 1, ...RM(-262, -8)], ['k_n_moss', 'crown_moss', 3, ...RM(-300, 22)], ['k_n_forge3', 'forge3', 3, ...RM(-340, -30)], ['k_n_forge3b', 'forge3', 3, ...RM(-430, 26)],
  ['k_n_forge2', 'forge2', 3, ...RM(-280, -24)], ['k_n_seed', 'seed', 1, ...RM(-410, -50)], ['k_n_ember', 'crown_ember', 1, ...RM(-460, 40)], ['k_n_note3', 'note_crown3', 1, ...RM(-560, -8)],
  ['k_n_resin', 'gold_resin', 3, ...RM(-520, 24)], ['k_n_forge3c', 'forge3', 3, ...RM(-575, 20)], ['k_n_moss2', 'crown_moss', 2, ...RM(-540, -20)],
];
DUNGEONS.forEach(D => D.picks.forEach(([id, item, q, dx, dz]) => PICKDEF.push([id, item, q, D.ox + dx, dz])));
PICKDEF.forEach(([, , , x, z]) => zone(x, z, 2.5));

// =====================================================================
//  Terrain chunks: built lazily, nearest first
// =====================================================================
for (const [i, frontier] of FRONTIERS.entries()){
  const [x, z] = frontier.site, [lx, lz] = frontier.lantern;
  const note = 'note_' + frontier.id;
  const texts = [
    'The last bell sank with its steeple. At low tide you can still hear the tollkeeper counting.',
    'The observatory recorded a star that never rose. Its light stayed beneath the ice.',
    'The foundry fires went out together. One forge still shines in the ravine after dark.',
    'At the Moonwell, the roots drink the light before the surface can reflect it.',
    'When the dunes move, the roof of the sun temple returns to the horizon.' ,
  ];
  NOTE(note, 'Note: ' + frontier.landmark, 'A traveler’s record of ' + frontier.name + '.', [texts[i]]);
  PICKDEF.push(['k_' + note, note, 1, lx + 3, lz + 2]);
  PICKDEF.push(['k_' + frontier.id + '_remedy', ['salve', 'draught', 'grave_salt', 'clearwake', 'blood_salt'][i], 3, lx - 5, lz - 1]);
  PICKDEF.push(['k_' + frontier.id + '_stone', i === 2 ? 'forge3' : 'forge2', 2, x + 11, z - 11]);
  zone(lx + 3, lz + 2, 2.5); zone(lx - 5, lz - 1, 2.5); zone(x + 11, z - 11, 2.5);
}

const detailTex = (() => {
  const S = 256, c = document.createElement('canvas'); c.width = c.height = S;
  const x = c.getContext('2d'), img = x.createImageData(S, S), d = img.data;
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++){
    const u = i / S * 8, v = j / S * 8;
    // tileable value noise
    const n = (a, b, p) => { const xi = Math.floor(a), zi = Math.floor(b), xf = a - xi, zf = b - zi, uu = xf * xf * (3 - 2 * xf), vv = zf * zf * (3 - 2 * zf); const hh = (q, r) => hash(((q % p) + p) % p, ((r % p) + p) % p); const A = hh(xi, zi), B = hh(xi + 1, zi), C = hh(xi, zi + 1), D = hh(xi + 1, zi + 1); return A + (B - A) * uu + (C - A) * vv + (A - B - C + D) * uu * vv; };
    const v1 = n(u, v, 8) * 0.5 + n(u * 2, v * 2, 16) * 0.3 + n(u * 4, v * 4, 32) * 0.2 + n(u * 8, v * 8, 64) * 0.12;
    const g = clamp(150 + v1 * 95 + (hash(i, j) - 0.5) * 30, 0, 255);
    const o = (j * S + i) * 4; d[o] = d[o + 1] = d[o + 2] = g; d[o + 3] = 255;
  }
  x.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return t;
})();
const terrMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96, metalness: 0, map: detailTex, bumpMap: detailTex, bumpScale: 0.05, envMapIntensity: 0.35 });
async function loadSurface(path){
  try {
    const tile = new Image();
    tile.src = cinderveilHost.asset(path);
    await tile.decode();

    const field = document.createElement('canvas');
    field.width = field.height = 512;
    const ctx = field.getContext('2d');
    ctx.drawImage(tile, 0, 0, 512, 512);
    const pixels = ctx.getImageData(0, 0, 512, 512);
    // The map modulates the region's own vertex color and doubles as relief.
    for (let i = 0; i < pixels.data.length; i += 4) {
      const grain = pixels.data[i] * 0.21 + pixels.data[i + 1] * 0.72 + pixels.data[i + 2] * 0.07;
      pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = 102 + grain * 0.95;
    }
    ctx.putImageData(pixels, 0, 0);

    const texture = new THREE.CanvasTexture(field);
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    readySurfaces.add(path.split('/').at(-1));
    return texture;
  } catch {
    return detailTex;
  }
}
const readySurfaces = new Set();
const terrainMaterials = {
  core: { path: 'assets/volcanic-ash.jpg' },
  fen: { path: 'assets/art/fen-mud.jpg', uniform: 'terrainFen' },
  heights: { path: 'assets/art/rime-ground.jpg', uniform: 'terrainRime' },
  crown: { path: 'assets/art/crown-cinders.jpg', uniform: 'terrainCinder' },
  moonroot: { path: 'assets/art/moonroot-loam.jpg', uniform: 'terrainLoam' },
  sable: { path: 'assets/art/sable-sand.jpg', uniform: 'terrainSand' },
};
terrainMaterials.city = terrainMaterials.core;
const terrainSurfaces = [...new Set(Object.values(terrainMaterials))];
for (const surface of terrainSurfaces){
  surface.map = detailTex;
  surface.sampler = { value: detailTex };
  loadSurface(surface.path).then(texture => {
    surface.map = surface.sampler.value = texture;
    if (surface === terrainMaterials.core){
      terrMat.map = terrMat.bumpMap = texture;
      terrMat.bumpScale = .065;
      terrMat.needsUpdate = true;
    }
  });
}
terrMat.onBeforeCompile = shader => {
  for (const surface of terrainSurfaces){
    if (surface.uniform) shader.uniforms[surface.uniform] = surface.sampler;
  }
  shader.vertexShader = 'attribute vec3 terrainBlend; attribute vec2 frontierLayer; varying vec3 vTerrainBlend; varying vec2 vFrontierLayer;\n' +
    shader.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\nvTerrainBlend = terrainBlend; vFrontierLayer = frontierLayer;');
  shader.fragmentShader = 'uniform sampler2D terrainFen, terrainRime, terrainCinder, terrainLoam, terrainSand; varying vec3 vTerrainBlend; varying vec2 vFrontierLayer;\n' +
    shader.fragmentShader.replace('#include <map_fragment>', `
      vec4 ash = texture2D(map, vMapUv);
      vec4 fen = texture2D(terrainFen, vMapUv);
      vec4 rime = texture2D(terrainRime, vMapUv);
      vec4 cinders = texture2D(terrainCinder, vMapUv);
      vec4 regional = ash * (1.0 - dot(vTerrainBlend, vec3(1.0))) + fen * vTerrainBlend.x + rime * vTerrainBlend.y + cinders * vTerrainBlend.z;
      diffuseColor *= regional * (1.0 - vFrontierLayer.x - vFrontierLayer.y) + texture2D(terrainLoam, vMapUv) * vFrontierLayer.x + texture2D(terrainSand, vMapUv) * vFrontierLayer.y;
    `);
};

const CH = 160, CN = 9, CSEG = 64, CH0 = -WORLD;
const chunks = new Map();
const _tc = new THREE.Color(), _t2 = new THREE.Color();
const TC = {
  core: { g1: [0.30, 0.48, 0.34], g2: [0.42, 0.58, 0.36], g3: [0.22, 0.42, 0.36], rock: [0.62, 0.66, 0.64], road: [0.78, 0.74, 0.64], ash: [0.85, 0.84, 0.78] },
  fen: { g1: [0.16, 0.38, 0.30], g2: [0.24, 0.48, 0.32], g3: [0.12, 0.34, 0.34], rock: [0.40, 0.50, 0.46], road: [0.45, 0.38, 0.26], mud: [0.14, 0.30, 0.28] },
  heights: { g1: [0.62, 0.74, 0.80], g2: [0.74, 0.84, 0.88], g3: [0.50, 0.66, 0.76], rock: [0.58, 0.66, 0.74], road: [0.80, 0.84, 0.86], snow: [0.95, 0.98, 1.0] },
  city: { g1: [0.48, 0.58, 0.44], g2: [0.62, 0.68, 0.52], g3: [0.40, 0.54, 0.48], rock: [0.78, 0.78, 0.74], road: [0.84, 0.82, 0.76] },
  crown: { g1: [0.62, 0.56, 0.30], g2: [0.74, 0.64, 0.34], g3: [0.66, 0.48, 0.52], rock: [0.66, 0.60, 0.56], road: [0.86, 0.80, 0.68], ember: [0.95, 0.55, 0.30] },
};
function biomeColor(b, x, y, z, ny, rd, out){
  const P = TC[BIOMES[b]];
  const set = a => out.setRGB(a[0], a[1], a[2]), mix = (a, t) => { _t2.setRGB(a[0], a[1], a[2]); out.lerp(_t2, t); };
  set(P.g1); mix(P.g2, fbm(x * 0.045, z * 0.045, 3));
  mix(P.g3, sstep(0.55, 0.75, fbm(x * 0.02 + 9, z * 0.02, 3)) * 0.8);
  if (b === 1) mix(P.mud, sstep(0.4, -0.6, y));
  if (b === 4){ const cr = Math.abs(fbm(x * 0.03 + 5, z * 0.03 - 5, 4) - 0.5); mix(P.ember, sstep(0.035, 0.0, cr) * 0.75); }
  mix(P.rock, sstep(0.12, 0.3, 1 - ny));
  if (b === 2) mix(P.snow, Math.max(sstep(20, 32, y) * sstep(0.25, 0.1, 1 - ny), sstep(40, 55, y) * 0.8));
  if (b === 0) mix(TC.core.ash, sstep(22, 40, y) * 0.7);
  mix(P.road, sstep(4.5, 1.5, rd + (vnoise(x * .5, z * .5) - .5) * 2) * 0.85);
}
function terrColor(x, y, z, ny, out){
  const w = biomeW(x, z), rd = roadNear(x, z).d;
  let first = true;
  for (let b = 0; b < 5; b++){
    if (w[b] < 0.01) continue;
    biomeColor(b, x, y, z, ny, rd, first ? out : _tc);
    if (first){ out.multiplyScalar(w[b]); first = false; }
    else { out.r += _tc.r * w[b]; out.g += _tc.g * w[b]; out.b += _tc.b * w[b]; }
  }
  const rg = ridgeAmt(x, z, rd);
  if (rg > 0.05){ _t2.setRGB(0.42, 0.40, 0.38); out.lerp(_t2, rg * sstep(0.1, 0.35, 1 - ny) * 0.9); if (y > 48){ _t2.setRGB(0.88, 0.89, 0.92); out.lerp(_t2, sstep(48, 70, y) * rg); } }
  for (const A of ARENAS){ const da = Math.hypot(x - A.x, z - A.z); if (da < A.R + 14){ _t2.setRGB(0.5, 0.47, 0.43); out.lerp(_t2, sstep(A.R + 14, A.R + 2, da) * 0.6); } }
  const frontier = frontierAt(x, z);
  if (frontier){ _t2.setHex(frontier.tint); out.lerp(_t2, frontierBlend(frontier, x, z) * .28); }
  const j = 0.94 + hash(x * 3.1, z * 1.7) * 0.12; out.multiplyScalar(j);
}
function buildChunk(ci, cj){
  const key = ci * 100 + cj; if (chunks.has(key)) return chunks.get(key);
  const x0 = CH0 + ci * CH, z0 = CH0 + cj * CH, N = CSEG, st = CH / N, G = N + 3;
  const hs = new Float32Array(G * G);
  for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) hs[j * G + i] = H(x0 + (i - 1) * st, z0 + (j - 1) * st);
  const V = (N + 1) * (N + 1), pos = new Float32Array(V * 3), nor = new Float32Array(V * 3), col = new Float32Array(V * 3), uv = new Float32Array(V * 2);
  const idx = new Uint32Array(N * N * 6);
  const n = new V3(), terrainBlend = new Float32Array(pos.length), frontierLayer = new Float32Array(uv.length);
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++){
    const v = j * (N + 1) + i, gi = (j + 1) * G + (i + 1), x = x0 + i * st, z = z0 + j * st, y = hs[gi];
    pos[v * 3] = x; pos[v * 3 + 1] = y; pos[v * 3 + 2] = z;
    n.set(hs[gi - 1] - hs[gi + 1], 2 * st, hs[gi - G] - hs[gi + G]).normalize();
    nor[v * 3] = n.x; nor[v * 3 + 1] = n.y; nor[v * 3 + 2] = n.z;
    terrColor(x, y, z, n.y, _tc); col[v * 3] = _tc.r; col[v * 3 + 1] = _tc.g; col[v * 3 + 2] = _tc.b;
    uv[v * 2] = x / 4; uv[v * 2 + 1] = z / 4;
    const weights = biomeW(x, z);
    terrainBlend[v * 3] = weights[1]; terrainBlend[v * 3 + 1] = weights[2]; terrainBlend[v * 3 + 2] = weights[4];
    const frontier = frontierAt(x, z);
    if (frontier?.surface !== undefined) frontierLayer[v * 2 + frontier.surface] = frontierBlend(frontier, x, z);
  }
  let k = 0;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++){ const a = j * (N + 1) + i, b = a + 1, c = a + N + 1, d = c + 1; idx[k++] = a; idx[k++] = c; idx[k++] = b; idx[k++] = b; idx[k++] = c; idx[k++] = d; }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setAttribute('terrainBlend', new THREE.BufferAttribute(terrainBlend, 3));
  g.setAttribute('frontierLayer', new THREE.BufferAttribute(frontierLayer, 2));
  g.setIndex(new THREE.BufferAttribute(idx, 1)); g.computeBoundingSphere();
  const m = new THREE.Mesh(g, terrMat); m.receiveShadow = true; scene.add(m);
  const ch = { mesh: m, cx: x0 + CH / 2, cz: z0 + CH / 2 }; chunks.set(key, ch); return ch;
}
const drawDist = () => [240, 360, 520][SET.draw];
function chunkQueue(x, z, r){
  const q = [];
  for (let ci = 0; ci < CN; ci++) for (let cj = 0; cj < CN; cj++){
    if (chunks.has(ci * 100 + cj)) continue;
    const d = Math.hypot(CH0 + (ci + 0.5) * CH - x, CH0 + (cj + 0.5) * CH - z) - CH * 0.71;
    if (d < r) q.push([d, ci, cj]);
  }
  return q.sort((a, b) => a[0] - b[0]);
}
function ensureChunks(x, z, r){ chunkQueue(x, z, r).forEach(([, i, j]) => buildChunk(i, j)); }
let chunkT = 0;
function updateChunks(dt, x, z){
  if (x > DUN_X0) return;
  const q = chunkQueue(x, z, drawDist() + 60);
  if (q.length) buildChunk(q[0][1], q[0][2]);
  chunkT -= dt; if (chunkT > 0) return; chunkT = 0.3;
  const dd = drawDist() + CH * 0.75;
  chunks.forEach(c => { c.mesh.visible = Math.hypot(c.cx - x, c.cz - z) < dd; });
}

// ---------- water (the fen) ----------
const water = new THREE.Mesh(new THREE.PlaneGeometry(480, 620, 1, 1), new THREE.MeshStandardMaterial({ color: 0x057b81, roughness: 0.08, metalness: 0.4, transparent: true, opacity: 0.8, envMapIntensity: 1.4 }));
water.rotation.x = -Math.PI / 2; water.position.set(-470, WATER_Y, -80); water.receiveShadow = true; scene.add(water);

// =====================================================================
//  Batched static structures (one instanced draw per shape/material)
// =====================================================================
const BGEO = { box: new THREE.BoxGeometry(1, 1, 1), cyl: new THREE.CylinderGeometry(0.45, 0.5, 1, 14), cone4: new THREE.ConeGeometry(0.71, 1, 4), cone: new THREE.ConeGeometry(0.5, 1, 12), oct: new THREE.OctahedronGeometry(1, 0) };
BGEO.cone4.rotateY(Math.PI / 4);
const BMAT = {
  stone: mat(0xffffff, { roughness: 0.92, metalness: 0, envMapIntensity: 0.3 }),
  wood: mat(0xffffff, { roughness: 0.88, metalness: 0, envMapIntensity: 0.2 }),
  gold: mat(0xffffff, { roughness: 0.3, metalness: 0.9, envMapIntensity: 1.3 }),
  glow: new THREE.MeshStandardMaterial({ color: 0xffce6f, emissive: 0xffa903, emissiveIntensity: 1.4, roughness: 0.3, metalness: 0.2, flatShading: true }),
  ice: mat(0xffffff, { roughness: 0.15, metalness: 0.1, envMapIntensity: 1.4, transparent: true, opacity: 0.9 }),
  flame: new THREE.MeshBasicMaterial({ color: 0xffffff }),
};
loadSurface('assets/art/ruin-stone.jpg').then(texture => {
  BMAT.stone.map = BMAT.stone.bumpMap = texture;
  BMAT.stone.bumpScale = .09;
  BMAT.stone.needsUpdate = true;
});
const BATCH = {};
const _bo = new THREE.Object3D(), _bc = new THREE.Color();
function addB(g, m, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0, col = 0xffffff){
  const k = g + '|' + m; (BATCH[k] = BATCH[k] || []).push([x, y, z, sx, sy, sz, rx, ry, rz, col]);
}
const OVER = [], UNDER = [];
function flushBatches(list){
  for (const k in BATCH){
    const [g, m] = k.split('|'), L = BATCH[k];
    const im = new THREE.InstancedMesh(BGEO[g], BMAT[m], L.length);
    L.forEach((b, i) => { _bo.position.set(b[0], b[1], b[2]); _bo.rotation.set(b[6], b[7], b[8]); _bo.scale.set(b[3], b[4], b[5]); _bo.updateMatrix(); im.setMatrixAt(i, _bo.matrix); im.setColorAt(i, _bc.setHex(b[9])); });
    im.castShadow = m !== 'glow' && m !== 'ice'; im.receiveShadow = true; im.frustumCulled = false; im.instanceColor.needsUpdate = true;
    scene.add(im); list.push(im);
  }
  for (const k in BATCH) delete BATCH[k];
}
const tint = (hex, v) => { _bc.setHex(hex); const f = 1 + (v || (rnd() - 0.5) * 0.14); return _bc.setRGB(clamp(_bc.r * f, 0, 1), clamp(_bc.g * f, 0, 1), clamp(_bc.b * f, 0, 1)).getHex(); };
function pillar(x, z, h, r = 0.65, col = 0x7c9f97, m = 'stone'){
  const y = H(x, z);
  addB('cyl', m, x, y + h / 2 - 0.2, z, r * 2, h, r * 2, 0, rr(0, 3), 0, tint(col));
  addB('box', 'stone', x, y + 0.1, z, r * 2.6, 0.5, r * 2.6, 0, 0, 0, tint(col, -0.2));
  addCol(x, z, r + 0.25); zone(x, z, r + 2);
}
function wallSeg(x, z, len, h, yaw, col = 0x7c9f97, th = 1.1, y0 = null){
  const y = y0 === null ? H(x, z) : y0;
  addB('box', 'stone', x, y + h / 2 - 0.4, z, len, h + 0.4, th, 0, yaw, 0, tint(col));
  const n = Math.max(1, Math.round(len / 1.4));
  for (let i = 0; i <= n; i++){ const t = (i / n - 0.5) * len; addCol(x + Math.cos(yaw) * t, z - Math.sin(yaw) * t, Math.max(0.8, th * 0.6)); }
  zone(x, z, len / 2 + 1.5);
}
// rectangular building: four walls, a doorway on the side facing `doorYaw`, optional roof
function building(cx, cz, w, d, h, yaw, col, roof, mk = 'stone'){
  const y = Math.min(H(cx - w / 2, cz), H(cx + w / 2, cz), H(cx, cz - d / 2), H(cx, cz + d / 2), H(cx, cz));
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const P2 = (lx, lz) => [cx + lx * c + lz * s, cz - lx * s + lz * c];
  const ruined = rnd() < 0.4;
  const seg = (lx, lz, len, ry, hh) => { const [px, pz] = P2(lx, lz); wallSeg(px, pz, len, hh, yaw + ry, col, 0.8, y); };
  seg(0, -d / 2, w, 0, ruined ? h * rr(0.4, 0.8) : h);
  seg(-w / 2, 0, d, Math.PI / 2, h * (ruined ? rr(0.5, 1) : 1)); seg(w / 2, 0, d, Math.PI / 2, h);
  const dw = 2.6, side = (w - dw) / 2;
  seg(-(dw / 2 + side / 2), d / 2, side, 0, h); seg(dw / 2 + side / 2, d / 2, side, 0, h * (ruined ? rr(0.3, 0.8) : 1));
  const [lx, lz] = P2(0, d / 2); addB('box', 'stone', lx, y + h - 0.5, lz, dw + 0.4, 0.8, 0.9, 0, yaw, 0, tint(col, -0.1));
  if (roof === 'flat' && !ruined) addB('box', 'stone', cx, y + h, cz, w + 0.6, 0.5, d + 0.6, 0, yaw, 0, tint(col, -0.15));
  else if (roof === 'peak' && !ruined) addB('cone4', mk === 'wood' ? 'wood' : 'stone', cx, y + h + 1.6, cz, w * 1.05, 3.2, d * 1.05, 0, yaw, 0, tint(mk === 'wood' ? 0x255920 : 0x6b4a4e));
  zone(cx, cz, Math.max(w, d) * 0.75 + 2);
}

// ---------- the Hollow Reach: ruins and roadside pillars ----------
const ruinCenters = [];
function ruin(z, side, seed){
  const cx = pathX(z) + side;
  ruinCenters.push({ x: cx, z });
  for (let i = 0; i < 5; i++){ const a = i / 5 * TAU + seed; pillar(cx + Math.cos(a) * 6.5, z + Math.sin(a) * 6.5, rnd() < 0.4 ? rr(1.2, 2.5) : rr(4.5, 7)); }
  wallSeg(cx + rr(-3, 3), z - 7.5, rr(5, 8), rr(1.4, 2.6), rr(-.3, .3));
  addB('cyl', 'stone', cx + 3, H(cx + 3, z + 2) + 0.4, z + 2, 1.15, 5, 1.15, 0, rr(0, 3), Math.PI / 2, 0x617c76);
  zone(cx, z, 9);
}
ruin(42, 11, 0.3); ruin(-30, -12, 1.2); ruin(-72, 0, 0.8); ruin(-100, 13, 2.2);
for (let z = 90; z > -140; z -= 26){ pillar(pathX(z) + ((z % 52 === 0) ? 3.6 : -3.6), z, rr(1.2, 1.8), 0.32); }
// waystones at the forks
[[...RW(-120, 4.5)], [...RE(120, -4.5)], [...RM(160, 4.5)]].forEach(([x, z]) => pillar(x, z, 2.4, 0.4, 0x6f8e86));

const WOOD_T = 0x2a6b25;
// ---------- Emberhold: the town of the Reach ----------
const TOWN = { z0: 170, z1: 232 };
zone(pathX(196) + 7, 196, 4); zone(pathX(204) - 8, 204, 4);
{
  const col = [0xb19766, 0x5c9f56, 0xc0a368];
  for (let z = TOWN.z0 + 6; z < TOWN.z1 - 4; z += 15) for (const side of [-1, 1]) for (let k = 0; k < 2; k++){
    const cx = pathX(z) + side * (17 + k * 15), cz = z + rr(-2, 2);
    if (zoneHit(cx, cz, 4)) continue;
    building(cx, cz, rr(8, 11), rr(7, 9), rr(3.8, 5), side > 0 ? -Math.PI / 2 : Math.PI / 2, pick(col), 'peak', 'wood');
  }
  // palisade with gates on the road
  for (const zz of [TOWN.z0, TOWN.z1]){ const px = pathX(zz); [-1, 1].forEach(sd => { for (let o = 6; o < 48; o += 3) addB('cyl', 'wood', px + sd * o, H(px + sd * o, zz) + 1.6, zz, 0.55, 3.6, 0.55, 0, 0, 0, tint(WOOD_T)); }); [-5.5, 5.5].forEach(o => pillar(px + o, zz, 5, 0.6, 0x4b8e46)); }
  // well and market stalls
  const wx = pathX(200), wz = 200, wy = H(wx + 6, wz);
  addB('cyl', 'stone', wx + 6, wy + 0.5, wz, 2.4, 1, 2.4, 0, 0, 0, 0x6f8e86); addB('cone4', 'wood', wx + 6, wy + 3, wz, 3, 1.2, 3, 0, 0, 0, 0x255920); addCol(wx + 6, wz, 1.4);
  [[7, 196], [-8, 204]].forEach(([o, z]) => { const x = pathX(z) + o, y = H(x, z); addB('box', 'wood', x, y + 0.5, z, 2.6, 1, 1.2, 0, 0, 0, 0x2a6b25); addB('box', 'wood', x, y + 2.6, z, 3.2, 0.15, 2.4, 0.15, 0, 0, 0x8e0213); addCol(x, z - 1.2, 1.2); });
}
// ---------- Mirewater Fen ----------
const WOOD = 0x2a6b25, WOOD_D = 0x1f471b;
function stiltHut(x, z, yaw){
  const y = Math.max(H(x, z), WATER_Y), py = y + 2.2;
  [[-2, -2], [2, -2], [-2, 2], [2, 2]].forEach(([a, b]) => addB('cyl', 'wood', x + a, y + 0.6, z + b, 0.3, 3.2, 0.3, 0, 0, 0, tint(WOOD_D)));
  addB('box', 'wood', x, py, z, 5.4, 0.3, 5.4, 0, yaw, 0, tint(WOOD));
  [[0, -2.5, 0], [0, 2.5, 0], [-2.5, 0, Math.PI / 2], [2.5, 0, Math.PI / 2]].forEach(([a, b, r], i) => {
    if (i === 1 && rnd() < 0.5) return;
    const c = Math.cos(yaw), s = Math.sin(yaw);
    addB('box', 'wood', x + a * c + b * s, py + 1.3, z - a * s + b * c, 5, 2.4, 0.2, 0, yaw + r, 0, tint(WOOD));
  });
  if (rnd() < 0.8) addB('cone4', 'wood', x, py + 3.6, z, 7.4, 2.4, 7.4, rr(-0.06, 0.06), yaw, rr(-0.06, 0.06), tint(0x336b2e));
  addCol(x, z, 3.2); zone(x, z, 5);
}
for (let i = 0; i < 9; i++){ const x = -505 + i * 8.5 + rr(-2, 2), side = i % 2 ? 1 : -1; const [hx, hz] = RW(x, side * rr(13, 20)); stiltHut(hx, hz, rr(-0.3, 0.3)); }
[[-330, -22], [-395, 24], [-560, 22], [-640, -20]].forEach(([x, o]) => { const [hx, hz] = RW(x, o); stiltHut(hx, hz, rr(-0.4, 0.4)); });
// the Drowned Chapel
{
  const { x: cx, z: cz } = CHAPEL, col = 0x5a736d, y = Math.max(H(cx, cz), WATER_Y - 0.2);
  [[-9, 0, 34, Math.PI / 2], [9, 0, 34, Math.PI / 2], [0, -17, 18, 0]].forEach(([a, b, len, r]) => wallSeg(cx + a, cz + b, len, rr(6, 9), r, col, 1.4, y));
  wallSeg(cx - 6, cz + 17, 6, 8, 0, col, 1.4, y); wallSeg(cx + 6, cz + 17, 6, 5.5, 0, col, 1.4, y);
  for (let i = 0; i < 4; i++){ [-5, 5].forEach(a => { const h = rnd() < 0.3 ? rr(2, 4) : rr(7, 10); addB('cyl', 'stone', cx + a, y + h / 2, cz - 12 + i * 8, 1.3, h, 1.3, 0, 0, 0, tint(col)); addCol(cx + a, cz - 12 + i * 8, 0.9); }); }
  addB('box', 'stone', cx, y + 9.5, cz - 14, 18, 1, 6, 0.05, 0, 0.08, tint(col, -0.1));
  addB('cone4', 'stone', cx, y + 13, cz - 15, 4, 6, 4, 0, 0, 0.12, tint(col, -0.2));
}

// ---------- Frostmantle Heights ----------
const ICESTONE = 0x93bcb2;
function tower(x, z, h, r, col, roofCol){
  const y = H(x, z);
  addB('cyl', 'stone', x, y + h / 2 - 0.5, z, r * 2, h, r * 2, 0, 0, 0, tint(col));
  for (let i = 0; i < 8; i++){ const a = i / 8 * TAU; addB('box', 'stone', x + Math.cos(a) * r * 0.92, y + h + 0.1, z + Math.sin(a) * r * 0.92, 0.9, 1.4, 0.9, 0, -a, 0, tint(col, 0.05)); }
  if (roofCol) addB('cone', 'stone', x, y + h + 2.6, z, r * 2.4, 4.4, r * 2.4, 0, 0, 0, tint(roofCol));
  addCol(x, z, r + 0.4); zone(x, z, r + 3);
}
tower(...RE(330, -14), 15, 3, ICESTONE, 0xdde4ee); tower(...RE(452, 16), 18, 3.2, ICESTONE, 0xdde4ee); tower(...RE(392, -20), 10, 2.6, ICESTONE);
{ // the White Vigil: a wall across the pass, with a gate on the road, and the keep beyond
  const wx = 560, rz = roadEZ(wx), col = 0xbcf1e4;
  for (let z = rz - 70; z < rz + 70; z += 7){ if (Math.abs(z + 3.5 - rz) < 6) continue; const y = H(wx, z + 3.5); addB('box', 'stone', wx, y + 4.2, z + 3.5, 2.8, 10, 7.2, 0, 0, 0, tint(col)); for (let k = 0; k < 3; k++) addCol(wx, z + 1.2 + k * 2.3, 1.6); }
  tower(wx, rz - 7.5, 16, 3.4, col, 0xe8eef6); tower(wx, rz + 7.5, 16, 3.4, col, 0xe8eef6); tower(wx, rz - 72, 13, 3, col); tower(wx, rz + 72, 13, 3, col);
  addB('box', 'stone', wx, H(wx, rz) + 9.5, rz, 3, 2, 12, 0, 0, 0, tint(col));
  const kx = 650, kz = roadEZ(kx);
  [[0, -15, 30, 0], [0, 15, 30, 0], [15, 0, 30, Math.PI / 2]].forEach(([a, b, len, r]) => wallSeg(kx + a, kz + b, len, 12, r, col, 2));
  wallSeg(kx - 15, kz - 10, 10, 12, Math.PI / 2, col, 2); wallSeg(kx - 15, kz + 10, 10, 12, Math.PI / 2, col, 2);
  tower(kx + 15, kz - 15, 20, 3.4, col, 0xe8eef6); tower(kx + 15, kz + 15, 20, 3.4, col, 0xe8eef6); tower(kx - 15, kz - 15, 16, 3, col); tower(kx - 15, kz + 15, 16, 3, col);
}

// ---------- Orl, the Hollow City ----------
const CITYSTONE = 0xa0cec3;
{
  const az = 254; [-8, 8].forEach(o => pillar(pathX(az) + o, az, 13, 1.4, CITYSTONE)); addB('box', 'stone', pathX(az), H(pathX(az), az) + 13, az, 19, 2.2, 3, 0, 0, 0, tint(CITYSTONE));
  for (let zz = 268; zz < 690; zz += 27){
    if (AVENUES.some(a => Math.abs(zz - a) < 12)) continue;
    for (const side of [-1, 1]) for (let k = 0; k < 7; k++){
      const off = 15 + k * 23 + rr(-3, 3), cx = pathX(zz) + side * off, cz = zz + rr(-3, 3);
      if (Math.abs(cx) > 284 || rnd() < 0.16) continue;
      if (zz > 586 && Math.abs(cx - pathX(zz)) < 50) continue;
      if (zz > 385 && zz < 425 && Math.abs(cx - pathX(zz)) < 36) continue;
      const w = rr(9, 14), d = rr(9, 13);
      if (zoneHit(cx, cz, Math.max(w, d) * 0.6)) continue;
      building(cx, cz, w, d, rr(4.5, 9.5), side > 0 ? -Math.PI / 2 : Math.PI / 2, pick([CITYSTONE, 0x96c0b6, 0xd6be8e, 0x8cb3aa]), pick(['flat', 'peak', 'none']));
    }
  }
  // market fountain
  { const fx = pathX(405) + 16, fz = 405, y = H(fx, fz); addB('cyl', 'stone', fx, y + 0.5, fz, 9, 1, 9, 0, 0, 0, tint(CITYSTONE)); addB('cyl', 'stone', fx, y + 2.5, fz, 1.6, 4, 1.6, 0, 0, 0, tint(CITYSTONE)); addB('oct', 'gold', fx, y + 5.2, fz, 0.9, 1.4, 0.9, 0, 0, 0, 0xf5b332); addCol(fx, fz, 4.6); zone(fx, fz, 7); }
  // palace: colonnade and throne hall
  for (let z = 595; z < 640; z += 9) [-13, 13].forEach(o => pillar(pathX(z) + o, z, 11, 0.9, 0xbff5e8));
  const hx = pathX(660), col = 0xb2e4d8;
  wallSeg(hx - 24, 662, 48, 14, Math.PI / 2, col, 2); wallSeg(hx + 24, 662, 48, 14, Math.PI / 2, col, 2); wallSeg(hx, 686, 48, 14, 0, col, 2);
  wallSeg(hx - 15, 638, 18, 14, 0, col, 2); wallSeg(hx + 15, 638, 18, 14, 0, col, 2);
  for (let z = 646; z < 684; z += 9) [-14, 14].forEach(o => { addB('cyl', 'stone', hx + o, H(hx + o, z) + 7, z, 1.6, 14, 1.6, 0, 0, 0, tint(0xbff5e8)); addCol(hx + o, z, 1); });
  addB('box', 'gold', hx, H(hx, 682) + 1.4, 682, 4, 2.8, 2.4, 0, 0, 0, 0xe4a222); addB('box', 'gold', hx, H(hx, 683) + 3.5, 683.2, 4, 4, 0.6, 0, 0, 0, 0xe4a222);
}

// ---------- the Crownlands ----------
for (let z = -258; z > -590; z -= 30) [-1, 1].forEach(s => { const broken = rnd() < 0.35; pillar(pathX(z) + s * 9, z, broken ? rr(2, 5) : rr(9, 13), 0.8, 0xe4a222, 'gold'); });
const crystals = [];
for (let i = 0; i < 70; i++){
  const x = rr(-210, 210), z = rr(-690, -250); if (!walkable(x, z) || roadNear(x, z).d < 8 || zoneHit(x, z, 3)) continue;
  const n = 2 + (rnd() * 4 | 0);
  for (let k = 0; k < n; k++){ const px = x + rr(-2.5, 2.5), pz = z + rr(-2.5, 2.5), s = rr(0.6, 2.2); addB('oct', 'glow', px, H(px, pz) + s * 0.8, pz, s * 0.45, s * 1.5, s * 0.45, rr(-0.4, 0.4), rr(0, 3), rr(-0.4, 0.4), 0xffffff); }
  addCol(x, z, 2.2); zone(x, z, 4); crystals.push({ x, z });
}
// fallen fragments of the Crown, half buried
[[-95, -330, 24, 0.3], [120, -420, 30, 1.2], [-70, -520, 20, 2.2], [150, -600, 26, 0.7]].forEach(([x, z, R, yaw]) => {
  const m = mesh(new THREE.TorusGeometry(R, 2.2, 10, 64, Math.PI * 0.9), BMAT.gold); m.material = m.material.clone(); m.material.color.setHex(0xf5b332);
  m.position.set(x, H(x, z) - R * 0.35, z); m.rotation.set(0, yaw, rr(-0.3, 0.3)); scene.add(m);
  [-1, 1].forEach(s => { const fx = x + Math.cos(yaw) * s * R * 0.94, fz = z - Math.sin(yaw) * s * R * 0.94; addCol(fx, fz, 3); zone(fx, fz, 6); });
});
// Orvek's court: a ring of golden pillars around the road
for (let i = 0; i < 12; i++){ const a = i / 12 * TAU; if (Math.abs(Math.sin(a)) > 0.94) continue; pillar(pathX(-486) + Math.cos(a) * 20, -486 + Math.sin(a) * 20, rnd() < 0.3 ? rr(3, 6) : rr(10, 14), 1, 0xe4a222, 'gold'); }

// =====================================================================
//  Frontier landmarks
// =====================================================================
{
  const [salt, star, glass, moon, dune] = FRONTIERS;
  const [sx, sz] = salt.site, [tx, tz] = star.site, [gx, gz] = glass.site;
  const tidal = new THREE.Mesh(new THREE.PlaneGeometry(399, 432), water.material);
  tidal.rotation.x = -Math.PI / 2; tidal.position.set(-494, WATER_Y, 426);
  tidal.receiveShadow = true; scene.add(tidal); OVER.push(tidal);
  for (const side of [-1, 1]){
    pillar(sx + side * 8, sz - 12, 15, 1.2, salt.tint);
    pillar(sx + side * 15, sz - 16, 7, .85, salt.tint);
    pillar(tx + side * 14, tz, 7, 1, star.tint);
    pillar(gx + side * 9, gz + 13, 13, 1.5, glass.tint);
  }
  const sy = H(sx, sz - 12);
  addB('box', 'stone', sx, sy + 13, sz - 12, 19, 2, 2.5, 0, 0, 0, salt.tint);
  addB('cyl', 'gold', sx, sy + 8.2, sz - 12, 6, 7, 6, 0, 0, 0, 0x4d9247);
  addB('cyl', 'gold', sx, sy + 5.2, sz - 12, 7.4, .9, 7.4, 0, 0, 0, 0xb49250);
  for (let i = 0; i < 9; i++){
    const angle = i * TAU / 9, x = tx + Math.cos(angle) * 18, z = tz + Math.sin(angle) * 18;
    const size = 1.4 + i % 3;
    addB('oct', 'ice', x, H(x, z) + size, z, size, size * 2.5, size, .28, angle, .18, 0xa091ff);
    addCol(x, z, size * .65);
  }
  const lens = mesh(new THREE.TorusGeometry(9, .72, 8, 32, Math.PI * 1.65), BMAT.gold);
  lens.position.set(tx, H(tx, tz) + 8, tz - 11); lens.rotation.z = .48; scene.add(lens); OVER.push(lens);
  const [mx, mz] = moon.site, [dx, dz] = dune.site;
  for (let i = 0; i < 10; i++){
    const angle = i * TAU / 10, x = mx + Math.cos(angle) * 17, z = mz + Math.sin(angle) * 17, y = H(x, z);
    addB('cyl', 'wood', x, y + 4.25, z, 1.3, 8.5, 1.3, .16, angle, .22, 0x7f74a4);
    addB('oct', 'ice', x + .4, y + 7.8, z, 4.2, 3.8, 4.2, .2, angle, 0, 0x8559e9);
    addB('oct', 'flame', x, y + .6, z - 2.2, .5, .8, .5, 0, angle, 0, 0x935bff);
    addCol(x, z, .9);
  }
  for (const side of [-1, 1]) for (let i = 0; i < 4; i++) pillar(dx + side * (7 + i * 2.7), dz - 13 - i * 3, 7 + i, 1.1, dune.tint);
  addB('cone4', 'stone', dx, H(dx, dz - 30) + 2.5, dz - 30, 30, 15, 32, 0, 0, 0, 0x9a5059);
  const gy = H(gx, gz + 13);
  addB('box', 'stone', gx, gy + 12, gz + 13, 20, 2.4, 2.6, 0, 0, 0, glass.tint);
  for (let i = 0; i < 7; i++){
    const x = gx - 20 + i * 6.5, z = gz - 14 + Math.sin(i * 2) * 4;
    const size = 1.5 + i % 3;
    addB('oct', 'stone', x, H(x, z) + size, z, size, size * 2.5, size, .3, i * .5, .24, 0x3c3251);
    addB('oct', 'flame', x, H(x, z) + .7, z + 2.6, .5, 1.4, .5, 0, 0, .3, 0xff1834);
    addCol(x, z, size * .6);
  }
}

// =====================================================================
//  Bloomveil settlements — the villages and cities of SETTLEMENTS.md
//  Coral Cove, Glasshollow, Moonroot Boughs, Pearlwell Oasis,
//  Starfall Spires, Saltveil Reef Port and the Orchid Crown City,
//  plus world dressing from the OBJ meshes in meshes/.
// =====================================================================
BGEO.dome = new THREE.SphereGeometry(1, 18, 10, 0, TAU, 0, Math.PI / 2);
BGEO.sph = new THREE.SphereGeometry(1, 14, 10);
BGEO.disc = new THREE.CylinderGeometry(1, 1, 1, 28);
BMAT.pearl = mat(0xffffff, { roughness: 0.32, metalness: 0.25, envMapIntensity: 1.2, flatShading: false });
BMAT.bio = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x3fe0c8, emissiveIntensity: 0.9, roughness: 0.4 });
BMAT.leaf = mat(0xffffff, { roughness: 0.85, metalness: 0 });
BMAT.cloth = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, side: THREE.DoubleSide });

const SETTLEMENTS = [];
const SHELL = [0xf3e6dc, 0xf2c7c0, 0xe9d7f0, 0xd8efe8];
const CORAL = [0xe8826e, 0xf2a08c, 0xd9667a, 0xffb59a];
const groundY = (x, z) => Math.max(H(x, z), WATER_Y);
// nearest free, walkable spot within `r` of (x, z); null if none
function freeSpot(x, z, r, pad = 3, road = 7){
  for (let k = 0; k < 40; k++){
    const a = k * 2.399, d = k === 0 ? 0 : Math.sqrt(k / 40) * r;
    const px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d;
    if (walkable(px, pz) && !zoneHit(px, pz, pad) && roadNear(px, pz).d > road) return [px, pz];
  }
  return null;
}
function settlement(id, name, macro, x, z, R, kind){
  const S = { id, name, macro, x, z, R, kind, n: 0 };
  SETTLEMENTS.push(S);
  REGIONS.push({ id, name, macro, settlement: true });
  REG[id] = REGIONS[REGIONS.length - 1];
  return S;
}

// ---------- building blocks ----------
function shellHouse(x, z, yaw, stilts){
  const y = stilts ? Math.max(H(x, z), WATER_Y) + 1.8 : H(x, z), col = pick(SHELL), roof = pick(CORAL);
  if (stilts) [[-2, -2], [2, -2], [-2, 2], [2, 2]].forEach(([a, b]) => addB('cyl', 'wood', x + a, y - 1.2, z + b, 0.3, 3.4, 0.3, 0, 0, 0, tint(WOOD_D)));
  if (stilts) addB('disc', 'wood', x, y - 0.1, z, 6.4, 0.3, 6.4, 0, 0, 0, tint(WOOD));
  addB('cyl', 'pearl', x, y + 1.6, z, 5.2, 3.2, 5.2, 0, yaw, 0, tint(col));
  addB('dome', 'pearl', x, y + 3.2, z, 2.9, 2.2, 2.9, 0, yaw, 0, tint(roof));
  addB('cone', 'pearl', x, y + 5.6, z, 0.9, 2.6, 0.9, 0.08, yaw, 0, tint(col, 0.05));
  const c = Math.cos(yaw), s = Math.sin(yaw);
  addB('box', 'wood', x + s * 2.55, y + 1.1, z + c * 2.55, 1.3, 2.2, 0.2, 0, yaw, 0, tint(WOOD_D));
  addB('sph', 'glow', x + s * 2.7 + c * 1.1, y + 2.5, z + c * 2.7 - s * 1.1, 0.22, 0.22, 0.22, 0, 0, 0, 0xffffff);
  addCol(x, z, 2.9); zone(x, z, 5);
}
function dock(x0, z0, x1, z1, w = 3){
  const len = Math.hypot(x1 - x0, z1 - z0), yaw = Math.atan2(x1 - x0, z1 - z0), n = Math.ceil(len / 4);
  for (let i = 0; i <= n; i++){
    const t = i / n, x = lerp(x0, x1, t), z = lerp(z0, z1, t), y = WATER_Y + 0.9;
    addB('box', 'wood', x, y, z, w, 0.25, 4.2, 0, yaw, 0, tint(WOOD));
    [-1, 1].forEach(sd => { const px = x + Math.cos(yaw) * sd * w / 2, pz = z - Math.sin(yaw) * sd * w / 2; addB('cyl', 'wood', px, y - 1.2, pz, 0.32, 3, 0.32, 0, 0, 0, tint(WOOD_D)); });
  }
}
function ship(x, z, yaw, L = 12){
  const y = WATER_Y + 0.5, c = Math.cos(yaw), s = Math.sin(yaw);
  addB('box', 'wood', x, y, z, L * 0.32, 1.6, L, 0, yaw, 0, tint(0x6b4a34));
  addB('cone4', 'wood', x + s * L * 0.58, y + 0.2, z + c * L * 0.58, L * 0.32, 1.6, L * 0.2, Math.PI / 2, yaw, 0, tint(0x6b4a34));
  addB('box', 'wood', x, y + 1, z, L * 0.3, 0.2, L * 0.95, 0, yaw, 0, tint(0x8a6a4a));
  [-0.2, 0.2].forEach(o => {
    const mx = x + s * L * o, mz = z + c * L * o, h = L * 0.75;
    addB('cyl', 'wood', mx, y + h / 2, mz, 0.35, h, 0.35, 0, 0, 0, tint(WOOD_D));
    addB('box', 'cloth', mx, y + h * 0.6, mz, L * 0.42, h * 0.55, 0.08, 0, yaw + Math.PI / 2, 0, tint(pick(SHELL)));
  });
  addCol(x, z, L * 0.3);
}
function crystalSpire(x, z, h, col){
  const y = H(x, z);
  addB('cyl', 'stone', x, y + h / 2, z, 3.6, h, 3.6, 0, rr(0, 3), 0, tint(0xc9c7e8));
  addB('oct', 'ice', x, y + h + 3, z, 2.2, 5.5, 2.2, 0, rr(0, 3), 0, tint(col));
  for (let i = 0; i < 3; i++){ const a = i / 3 * TAU; addB('oct', 'ice', x + Math.cos(a) * 2, y + h * 0.7, z + Math.sin(a) * 2, 0.8, 2.6, 0.8, Math.cos(a) * 0.5, a, Math.sin(a) * 0.5, tint(col)); }
  addB('sph', 'bio', x, y + h + 3, z, 0.7, 0.7, 0.7, 0, 0, 0, 0xb9a8ff);
  addCol(x, z, 2.1); zone(x, z, 5);
}
function conservatory(x, z, r){
  const y = H(x, z);
  addB('disc', 'stone', x, y + 0.4, z, r * 2 + 1, 0.8, r * 2 + 1, 0, 0, 0, tint(0xdfe8ee));
  addB('dome', 'ice', x, y + 0.8, z, r, r * 0.95, r, 0, 0, 0, tint(0xc8f0ff));
  for (let i = 0; i < 8; i++){ const a = i / 8 * TAU; addB('box', 'gold', x + Math.cos(a) * r * 0.5, y + 0.8 + r * 0.6, z + Math.sin(a) * r * 0.5, 0.18, r * 1.1, 0.18, Math.cos(a) * 0.9, -a, Math.sin(a) * 0.9, 0xd8b860); }
  for (let i = 0; i < 4; i++){ const a = rr(0, TAU), d = rr(0, r * 0.5); addB('oct', 'bio', x + Math.cos(a) * d, y + 1.6, z + Math.sin(a) * d, 0.5, 1.6, 0.5, 0, a, 0, pick([0x9fe8ff, 0xffc4e0, 0xc8ffd8])); }
  addB('sph', 'gold', x, y + 0.8 + r * 0.95, z, 0.5, 0.5, 0.5, 0, 0, 0, 0xd8b860);
  const n = Math.round(TAU * r / 2); for (let i = 0; i < n; i++){ const a = i / n * TAU; if (Math.abs(angDiff(a, Math.PI / 2)) < 0.3) continue; addCol(x + Math.cos(a) * r, z + Math.sin(a) * r, 1.1); }
  zone(x, z, r + 3);
}
function treehouse(x, z){
  const y = H(x, z), h = rr(15, 19), col = tint(0x5a4a6a);
  addB('cyl', 'wood', x, y + h / 2, z, 3.6, h, 3.6, 0, 0, 0, col);
  for (let i = 0; i < 5; i++){ const a = i / 5 * TAU + rr(0, 1); addB('cyl', 'wood', x + Math.cos(a) * 2.2, y + 0.8, z + Math.sin(a) * 2.2, 1, 3.4, 1, Math.sin(a) * 0.7, 0, -Math.cos(a) * 0.7, col); }
  const decks = [h * 0.5, h * 0.82];
  decks.forEach((dy, k) => {
    const R = k ? 4 : 5.5;
    addB('disc', 'wood', x, y + dy, z, R * 2, 0.35, R * 2, 0, 0, 0, tint(WOOD));
    addB('cyl', 'wood', x, y + dy + 0.6, z, R * 2.05, 1.0, R * 2.05, 0, 0, 0, tint(WOOD_D));
    if (!k){ const a = rr(0, TAU), hx = x + Math.cos(a) * 3, hz = z + Math.sin(a) * 3; addB('box', 'wood', hx, y + dy + 1.5, hz, 3.4, 2.8, 3.4, 0, a, 0, tint(0x6a5a7a)); addB('cone4', 'wood', hx, y + dy + 3.8, hz, 4.4, 1.8, 4.4, 0, a, 0, tint(0x4b3f78)); }
  });
  addB('sph', 'leaf', x, y + h + 3, z, 8.5, 5.5, 8.5, 0, rr(0, 3), 0, tint(pick([0x2e6a6e, 0x3a5a8a, 0x2a7a5e])));
  addB('sph', 'bio', x + 3, y + decks[0] - 0.8, z - 2, 0.45, 0.45, 0.45, 0, 0, 0, 0x9ad8ff);
  addB('sph', 'bio', x - 3, y + decks[1] - 0.8, z + 2, 0.45, 0.45, 0.45, 0, 0, 0, 0xd0a8ff);
  addCol(x, z, 2.2); zone(x, z, 7);
  return { x, z, y: y + decks[0] };
}
function ropeBridge(a, b){
  const len = Math.hypot(b.x - a.x, b.z - a.z) - 9, yaw = Math.atan2(b.x - a.x, b.z - a.z);
  if (len < 4) return;
  const n = Math.ceil(len / 1.2), ux = Math.sin(yaw), uz = Math.cos(yaw);
  for (let i = 0; i <= n; i++){
    const t = i / n, sag = Math.sin(t * Math.PI) * 1.2, x = a.x + ux * (4.5 + t * len), z = a.z + uz * (4.5 + t * len), y = lerp(a.y, b.y, t) - sag;
    addB('box', 'wood', x, y, z, 1.8, 0.15, 0.9, 0, yaw, 0, tint(WOOD));
  }
}
function glowShroom(x, z, s){
  const y = H(x, z);
  addB('cyl', 'pearl', x, y + s * 0.6, z, s * 0.3, s * 1.2, s * 0.3, 0, 0, 0, 0xe8e0f0);
  addB('dome', 'bio', x, y + s * 1.15, z, s * 0.8, s * 0.45, s * 0.8, 0, 0, 0, pick([0x7fe8ff, 0xb59aff, 0x8affc8]));
}
function coralPalm(x, z, h){
  const y = H(x, z), lean = rr(-0.25, 0.25), yaw = rr(0, TAU);
  let px = x, py = y, pz = z;
  for (let i = 0; i < 5; i++){
    const seg = h / 5, t = lean * (i + 1) / 5;
    addB('cyl', 'wood', px + Math.sin(yaw) * Math.sin(t) * seg / 2, py + seg / 2, pz + Math.cos(yaw) * Math.sin(t) * seg / 2, 0.55 - i * 0.05, seg + 0.1, 0.55 - i * 0.05, Math.cos(yaw) * t, 0, -Math.sin(yaw) * t, tint(0xb89a78));
    px += Math.sin(yaw) * Math.sin(t) * seg; pz += Math.cos(yaw) * Math.sin(t) * seg; py += seg * 0.98;
  }
  for (let i = 0; i < 7; i++){ const a = i / 7 * TAU; addB('box', 'leaf', px + Math.cos(a) * 1.6, py - 0.2, pz + Math.sin(a) * 1.6, 3.6, 0.15, 0.9, 0, -a, -0.35, tint(i % 2 ? 0xf2a08c : 0x2e9a8a)); }
  addCol(x, z, 0.6);
}
function tent(x, z, yaw, col){
  const y = H(x, z);
  addB('cone4', 'cloth', x, y + 1.4, z, 4.2, 2.8, 4.2, 0, yaw, 0, tint(col));
  addB('cyl', 'wood', x, y + 1.6, z, 0.12, 3.2, 0.12, 0, 0, 0, tint(WOOD_D));
  addCol(x, z, 1.8); zone(x, z, 3.5);
}
function pond(x, z, r){
  const p = new THREE.Mesh(new THREE.CircleGeometry(r, 40), water.material);
  p.rotation.x = -Math.PI / 2; p.position.set(x, H(x, z) + 0.15, z); p.receiveShadow = true; scene.add(p); OVER.push(p);
  const n = Math.round(TAU * r / 1.8);
  for (let i = 0; i < n; i++){ const a = i / n * TAU; addB('box', 'stone', x + Math.cos(a) * r, H(x, z) + 0.2, z + Math.sin(a) * r, 2.1, 0.6, 1, 0, -a + Math.PI / 2, 0, tint(0xe8dcc4)); }
  zone(x, z, r + 2);
}

// mesh dressing list, filled in by the settlements and scatter below
const DRESS = {};
function dress(name, x, z, s = 1, yaw = rr(0, TAU), col = 0xffffff, y = null){
  (DRESS[name] = DRESS[name] || []).push([x, y === null ? H(x, z) : y, z, s, yaw, col]);
}

// ---------- 1. Coral Cove — fishing village on the Saltveil coast ----------
{
  const S = settlement('coralcove', 'Coral Cove', 'fen', -585, 300, 60, 'village');
  for (let i = 0; i < 12; i++){
    const a = i / 12 * TAU + rr(-0.2, 0.2), d = rr(16, 44), x = S.x + Math.cos(a) * d, z = S.z + Math.sin(a) * d;
    if (zoneHit(x, z, 3) || roadNear(x, z).d < 7) continue;
    shellHouse(x, z, Math.atan2(S.x - x, S.z - z), H(x, z) < WATER_Y + 0.6); S.n++;
  }
  dock(S.x - 8, S.z + 6, S.x - 46, S.z + 30); dock(S.x + 10, S.z - 10, S.x + 10, S.z - 48, 2.6);
  ship(S.x - 52, S.z + 40, 0.9, 10); ship(S.x + 18, S.z - 54, 0.1, 8); ship(S.x - 30, S.z + 50, 2.2, 7);
  for (let i = 0; i < 8; i++){ const x = S.x + rr(-50, 50), z = S.z + rr(-50, 50); if (zoneHit(x, z, 2)) continue; addB('disc', 'ice', x, groundY(x, z) + 0.05, z, rr(2, 4.5), 0.2, rr(2, 4.5), 0, 0, 0, 0x4fd6c8); for (let k = 0; k < 4; k++) addB('oct', 'pearl', x + rr(-2, 2), groundY(x, z) + 0.3, z + rr(-2, 2), 0.35, 0.6, 0.35, 0, rr(0, 3), 0, pick(CORAL)); }
}
// ---------- 2. Saltveil Reef Port — the coral city around the Drowned Bell ----------
{
  const salt = FRONTIERS[0], [sx, sz] = salt.site;
  const S = settlement('reefport', 'Saltveil Reef Port', 'fen', sx - 70, sz - 10, 80, 'city');
  // harbour wall of coral-stone, docks and ships
  for (let i = 0; i < 9; i++){ const a = Math.PI * 0.55 + i / 8 * Math.PI * 0.9, x = S.x + Math.cos(a) * 62, z = S.z + Math.sin(a) * 62; addB('box', 'pearl', x, WATER_Y + 1.5, z, 13, 3.6, 2.6, 0, -a + Math.PI / 2, 0, tint(0xe9b8a8)); addCol(x, z, 2); if (i % 2 === 0) tower(x, z, 9, 2.2, 0xf2c7c0, 0xe8826e); }
  for (let i = 0; i < 4; i++){ const z = S.z - 30 + i * 18; dock(S.x + 18, z, S.x - 26, z, 3.4); ship(S.x - 34, z + 6, Math.PI / 2 + rr(-0.15, 0.15), rr(11, 16)); }
  for (let i = 0; i < 14; i++){
    const x = S.x + rr(10, 60), z = S.z + rr(-55, 55);
    if (zoneHit(x, z, 3)) continue;
    shellHouse(x, z, Math.atan2(S.x - x, S.z - z), true); S.n++;
  }
  // the Drowned Bell: a gold bell in a coral frame, half in the tide
  const bx = sx - 26, bz = sz + 18, by = WATER_Y;
  [-1, 1].forEach(sd => addB('cyl', 'pearl', bx + sd * 6, by + 6, bz, 1.6, 14, 1.6, 0, 0, sd * 0.06, tint(0xe8826e)));
  addB('box', 'pearl', bx, by + 13, bz, 15, 1.4, 1.8, 0, 0, 0, tint(0xe8826e));
  addB('dome', 'gold', bx, by + 3.2, bz, 4.2, 7.5, 4.2, Math.PI, 0, 0.15, 0xd8b860);
  addB('disc', 'gold', bx + 0.4, by + 3, bz, 9, 0.6, 9, 0, 0, 0.15, 0xb89a50);
  addCol(bx, bz, 4.5); zone(bx, bz, 9);
}
// ---------- 3. Glasshollow — conservatory village in Frostmantle Heights ----------
{
  const S = settlement('glasshollow', 'Glasshollow', 'heights', 480, -112, 55, 'village');
  const big = freeSpot(S.x, S.z, 20, 10); if (big){ conservatory(big[0], big[1], 11); S.n++; }
  for (let i = 0; i < 14; i++){
    const a = i / 14 * TAU, sp = freeSpot(S.x + Math.cos(a) * rr(22, 42), S.z + Math.sin(a) * rr(22, 42), 10, 5); if (!sp) continue;
    if (i % 3 === 0) conservatory(sp[0], sp[1], rr(4.5, 6.5));
    else building(sp[0], sp[1], rr(7, 9), rr(6, 8), rr(3.5, 4.5), Math.atan2(S.x - sp[0], S.z - sp[1]), pick([0xdfe8ee, 0xc8dce6, 0xe9e2f4]), 'peak');
    S.n++;
  }
  for (let i = 0; i < 26; i++){ const x = S.x + rr(-50, 50), z = S.z + rr(-50, 50); if (!walkable(x, z) || zoneHit(x, z, 1) || roadNear(x, z).d < 6) continue; addB('oct', 'ice', x, H(x, z) + 0.8, z, rr(0.4, 0.9), rr(1.2, 2.6), rr(0.4, 0.9), rr(-0.3, 0.3), rr(0, 3), rr(-0.3, 0.3), pick([0xbff0ff, 0xd8c8ff, 0xffd8f0])); }
  for (let i = 0; i < 18; i++){ const sp = freeSpot(S.x + rr(-60, 60), S.z + rr(-60, 60), 12, 2, 6); if (sp) dress('frostbloom_pine', sp[0], sp[1], rr(0.9, 1.5), undefined, 0xdff4f8); }
}
// ---------- 4. Moonroot Boughs — treehouse village in the weald ----------
{
  const S = settlement('moonboughs', 'Moonroot Boughs', 'heights', 318, -505, 50, 'village');
  const trees = [];
  for (let i = 0; i < 9; i++){
    const a = i / 9 * TAU + rr(-0.2, 0.2), sp = freeSpot(S.x + Math.cos(a) * rr(14, 36), S.z + Math.sin(a) * rr(14, 36), 10, 6, 8);
    if (sp){ trees.push(treehouse(sp[0], sp[1])); S.n++; }
  }
  trees.forEach((t, i) => { const nx = trees.slice(i + 1).sort((p, q) => Math.hypot(p.x - t.x, p.z - t.z) - Math.hypot(q.x - t.x, q.z - t.z))[0]; if (nx && Math.hypot(nx.x - t.x, nx.z - t.z) < 30) ropeBridge(t, nx); });
  for (let i = 0; i < 60; i++){ const x = S.x + rr(-55, 55), z = S.z + rr(-55, 55); if (!walkable(x, z) || zoneHit(x, z, 1)) continue; if (i % 3) glowShroom(x, z, rr(0.5, 1.6)); else dress('glow_mushroom', x, z, rr(0.8, 1.8), undefined, pick([0x9ad8ff, 0xc8a8ff, 0xa8ffd8])); }
  const st = freeSpot(S.x, S.z, 14, 4, 6); if (st){ addB('box', 'stone', st[0], H(...st) + 0.6, st[1], 4, 1.2, 2.4, 0, 0, 0, 0xd8d8e8); dress('pearl_stag', st[0], st[1], 1.1, 0.4, 0xf4f0ff, H(...st) + 1.2); addCol(st[0], st[1], 2.2); zone(st[0], st[1], 4); }
}
// ---------- 5. Pearlwell Oasis — in the Sable Dunes ----------
{
  const S = settlement('pearlwell', 'Pearlwell Oasis', 'heights', 655, -478, 45, 'village');
  pond(S.x, S.z, 11);
  // well shrine
  const wx = S.x + 18, wz = S.z - 4, wy = H(wx, wz);
  addB('cyl', 'stone', wx, wy + 0.6, wz, 3, 1.2, 3, 0, 0, 0, 0xe8dcc4);
  [[-1.8, -1.8], [1.8, -1.8], [-1.8, 1.8], [1.8, 1.8]].forEach(([a, b]) => addB('cyl', 'pearl', wx + a, wy + 2.2, wz + b, 0.5, 4.4, 0.5, 0, 0, 0, 0xf3e6dc));
  addB('dome', 'gold', wx, wy + 4.4, wz, 2.8, 2, 2.8, 0, 0, 0, 0xd8b860); addCol(wx, wz, 2.4); zone(wx, wz, 4);
  for (let i = 0; i < 14; i++){ const a = i / 14 * TAU, x = S.x + Math.cos(a) * rr(13, 16), z = S.z + Math.sin(a) * rr(13, 16); if (!zoneHit(x, z, 1.5) && walkable(x, z)) coralPalm(x, z, rr(7, 11)); }
  for (let i = 0; i < 10; i++){ const a = i / 10 * TAU + 0.3, sp = freeSpot(S.x + Math.cos(a) * rr(22, 38), S.z + Math.sin(a) * rr(22, 38), 8, 2, 5); if (!sp) continue; if (i % 3 === 2) dress('marble_house', sp[0], sp[1], 0.9, Math.atan2(S.x - sp[0], S.z - sp[1]), 0xf3e6dc); else tent(sp[0], sp[1], rr(0, TAU), pick([0x2e8a7e, 0xf3e6dc, 0xe8826e, 0x6a5aa8])); if (i % 3 === 2){ addCol(sp[0], sp[1], 3.6); zone(sp[0], sp[1], 5); } S.n++; }
}
// ---------- 6. Starfall Spires — the crystal city of the basin ----------
{
  const S = settlement('starspires', 'Starfall Spires', 'heights', 610, 380, 70, 'city');
  for (let i = 0; i < 7; i++){ const a = i / 7 * TAU, sp = freeSpot(S.x + Math.cos(a) * 34, S.z + Math.sin(a) * 34, 12, 4); if (sp) crystalSpire(sp[0], sp[1], rr(14, 24), pick([0xa091ff, 0xc8b8ff, 0x9fd8ff])); }
  const c = freeSpot(S.x, S.z, 12, 8); if (c) crystalSpire(c[0], c[1], 34, 0xd8c8ff);
  for (let i = 0; i < 30; i++){
    const sp = freeSpot(S.x + rr(-60, 60), S.z + rr(-60, 60), 8, 4); if (!sp) continue;
    building(sp[0], sp[1], rr(8, 12), rr(8, 11), rr(5, 9), Math.atan2(S.x - sp[0], S.z - sp[1]), pick([0xc9c7e8, 0xd8d4f0, 0xb8b4dc]), pick(['flat', 'flat', 'peak'])); S.n++;
  }
  // the fallen observatory dome near the basin's lantern
  const [tx, tz] = FRONTIERS[1].site, ox = tx + 26, oz = tz - 20, oy = H(ox, oz);
  addB('dome', 'pearl', ox, oy - 1, oz, 9, 7, 9, 0.5, 0.3, 0.2, tint(0xe9e2f4)); addB('disc', 'stone', ox, oy, oz, 20, 0.8, 20, 0, 0, 0, tint(0xc9c7e8)); addCol(ox, oz, 8); zone(ox, oz, 12);
  for (let i = 0; i < 24; i++){ const sp = freeSpot(S.x + rr(-80, 80), S.z + rr(-80, 80), 10, 2, 6); if (sp) dress('crystal_cluster', sp[0], sp[1], rr(0.8, 2), undefined, pick([0xb9a8ff, 0x9fd8ff])); }
}
// ---------- 7. Orchid Crown City — palace and pollen fields of the Crownlands ----------
{
  const S = settlement('orchidcity', 'Orchid Crown City', 'crown', -140, -575, 70, 'city');
  const px = S.x, pz = S.z, py = H(px, pz);
  // palace: walled court, keep and orchid towers
  [[0, -26, 52, 0], [0, 26, 52, 0], [-26, 0, 52, Math.PI / 2]].forEach(([a, b, len, r]) => wallSeg(px + a, pz + b, len, 9, r, 0xe8d8b0, 1.6));
  wallSeg(px + 26, pz - 16, 20, 9, Math.PI / 2, 0xe8d8b0, 1.6); wallSeg(px + 26, pz + 16, 20, 9, Math.PI / 2, 0xe8d8b0, 1.6);
  [[-26, -26], [-26, 26], [26, -26], [26, 26]].forEach(([a, b]) => tower(px + a, pz + b, 18, 3.2, 0xe8d8b0, 0xd986c4));
  building(px - 8, pz, 22, 26, 14, -Math.PI / 2, 0xf0e4c4, 'flat');
  tower(px - 8, pz, 30, 4.2, 0xf0e4c4, 0xe89ad0);
  addB('sph', 'bio', px - 8, py + 36, pz, 1.4, 1.4, 1.4, 0, 0, 0, 0xffc8f0);
  dress('orchid_warden', px + 14, pz - 8, 1.6, -Math.PI / 2, 0xf2c0e4, py + 1.4); dress('orchid_warden', px + 14, pz + 8, 1.6, -Math.PI / 2, 0xf2c0e4, py + 1.4);
  [-8, 8].forEach(o => { addB('box', 'gold', px + 14, py + 0.7, pz + o, 3.4, 1.4, 3.4, 0, 0, 0, 0xd8b860); addCol(px + 14, pz + o, 2); });
  // golden avenue from the palace gate toward the great road
  for (let i = 1; i < 9; i++){ const x = px + 26 + i * 12; [-7, 7].forEach(o => { if (!zoneHit(x, pz + o, 0)) { dress('marble_pillar', x, pz + o, 1.1, 0, 0xe8c870); addCol(x, pz + o, 1); } }); }
  for (let i = 0; i < 16; i++){ const sp = freeSpot(S.x + rr(-70, 70), S.z + rr(-70, 70), 10, 4); if (!sp) continue; building(sp[0], sp[1], rr(8, 11), rr(7, 10), rr(4.5, 7), rr(0, TAU), pick([0xf0e4c4, 0xe8d8b0, 0xf2d4e4]), 'peak'); S.n++; }
  S.n += 5;
  // pollen fields east of the palace
  for (let i = 0; i < 160; i++){ const x = rr(-110, -30), z = rr(-520, -400); if (!walkable(x, z) || zoneHit(x, z, 1) || roadNear(x, z).d < 6) continue; dress('giant_flower', x, z, rr(0.6, 1.4), undefined, pick([0xf2c860, 0xf0a8d0, 0xffe0a0, 0xd98ad0])); }
}

// ---------- world-wide dressing with the OBJ meshes ----------
{
  // bloom lanterns along the great road and the east/west roads
  for (let z = 640; z > -640; z -= 64){ const x = pathX(z) + 6.5 * (z % 128 ? 1 : -1); if (!zoneHit(x, z, 0)) { dress('bloom_lantern', x, z, 0.8, 0, 0xffffff); addCol(x, z, 0.5); } }
  for (let x = -640; x < 640; x += 70){ if (Math.abs(x) < 40) continue; const r = x < 0 ? RW(x, 6) : RE(x, 6); if (!zoneHit(r[0], r[1], 0) && walkable(...r)) { dress('bloom_lantern', r[0], r[1], 0.8, 0, 0xffffff); addCol(r[0], r[1], 0.5); } }
  // thorn gates at the settlement roads, statues at Emberhold
  SETTLEMENTS.forEach(S => { const g = freeSpot(S.x + S.R * 0.8, S.z, 14, 2, 4); if (g) { dress('thorn_gate', g[0], g[1], 0.9, Math.PI / 2, 0x7a9a6a); addCol(g[0], g[1] - 3.2, 0.9); addCol(g[0], g[1] + 3.2, 0.9); } });
  { const x = pathX(210) + 9, z = 210; if (!zoneHit(x, z, 0)) { addB('box', 'stone', x, H(x, z) + 0.5, z, 2.4, 1, 2.4, 0, 0, 0, 0xd8d0c0); dress('gardener_knight', x, z, 1.3, Math.PI / 2, 0xe8e0cc, H(x, z) + 1); addCol(x, z, 1.4); } }
  // regional flora
  const scatter = (name, n, x0, x1, z0, z1, s0, s1, cols, col = 0) => {
    for (let i = 0; i < n; i++){ const x = rr(x0, x1), z = rr(z0, z1); if (!walkable(x, z) || zoneHit(x, z, 1.5) || roadNear(x, z).d < 7) continue; dress(name, x, z, rr(s0, s1), undefined, pick(cols)); if (col) addCol(x, z, col); }
  };
  scatter('giant_flower', 140, -220, 220, -100, 240, 0.8, 1.8, [0xf2a8c8, 0x9fe8ff, 0xffe0a0, 0xf2c860]);
  scatter('bloom_tree', 60, -220, 220, -100, 240, 0.8, 1.3, [0xf2c0d8, 0xffd8e8, 0xc8f0e0], 0.7);
  scatter('glow_mushroom', 120, -700, -240, -240, 200, 0.7, 1.8, [0x7fe8ff, 0xb59aff, 0x8affc8]);
  scatter('glow_mushroom', 80, 278, 506, -688, -400, 0.8, 2.2, [0x7fe8ff, 0xb59aff]);
  scatter('frostbloom_pine', 90, 240, 700, -240, 200, 0.9, 1.6, [0xdff4f8, 0xc8e8f0], 1.2);
  scatter('crystal_cluster', 60, 286, 704, 206, 660, 0.8, 2.2, [0xb9a8ff, 0x9fd8ff, 0xd8c8ff]);
  scatter('moss_rock', 160, -700, 700, -700, 700, 0.8, 2.6, [0x6a8a6e, 0x7a9a86, 0x8aa898], 1.4);
}

// lanterns of the new settlements (appended, so saved lantern indices stay valid)
SETTLEMENTS.forEach(S => {
  const sp = freeSpot(S.x, S.z + 8, 30, 3, 0) || freeSpot(S.x + S.R * 0.6, S.z, S.R * 0.6, 2, 0); if (!sp) return;
  const s = { name: 'Lantern of ' + S.name, x: sp[0], z: sp[1], settlement: S.id };
  s.macro = rectAt(s.x, s.z).id; s.mapX = s.x; s.mapZ = s.z; zone(s.x, s.z, 6);
  SHRINES.push(s); S.lantern = s;
});

// settlements name the ground they stand on (area banner, music, saves)
{
  const baseRegionAt = regionAt;
  regionAt = function(x, z){
    if (x < DUN_X0) for (const S of SETTLEMENTS) if (Math.hypot(x - S.x, z - S.z) < S.R) return REG[S.id];
    return baseRegionAt(x, z);
  };
}

// load the OBJ meshes and draw every dressing placement as one instanced mesh per model
const MESH_GLOW = { glow_mushroom: 0.9, crystal_cluster: 0.7, bloom_lantern: 1.2, giant_flower: 0.25 };
function parseOBJ(text){
  const v = [], pos = [];
  for (const line of text.split('\n')){
    if (line.startsWith('v ')){ const p = line.split(/\s+/); v.push([+p[1], +p[2], +p[3]]); }
    else if (line.startsWith('f ')){
      const ix = line.trim().split(/\s+/).slice(1).map(t => { const i = parseInt(t, 10); return i < 0 ? v.length + i : i - 1; });
      for (let k = 1; k < ix.length - 1; k++) for (const j of [ix[0], ix[k], ix[k + 1]]) pos.push(...v[j]);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}
window.__bloomMeshes = {};
Object.entries(DRESS).forEach(([name, L]) => {
  fetch(new URL('meshes/' + name + '.obj', location.href).href)
    .then(r => r.ok ? r.text() : Promise.reject(r.status))
    .then(text => {
      const geo = parseOBJ(text), e = MESH_GLOW[name] || 0;
      const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7, metalness: name === 'marble_pillar' ? 0.5 : 0.05, flatShading: true, side: THREE.DoubleSide, emissive: e ? 0xffffff : 0x000000, emissiveIntensity: e });
      if (e) m.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('vec3 totalEmissiveRadiance = emissive;', 'vec3 totalEmissiveRadiance = emissive * diffuseColor.rgb;'); };
      const im = new THREE.InstancedMesh(geo, m, L.length);
      L.forEach((d, i) => { _bo.position.set(d[0], d[1], d[2]); _bo.rotation.set(0, d[4], 0); _bo.scale.setScalar(d[3]); _bo.updateMatrix(); im.setMatrixAt(i, _bo.matrix); im.setColorAt(i, _bc.setHex(d[5])); });
      im.castShadow = !e; im.receiveShadow = true; im.frustumCulled = false; im.instanceColor.needsUpdate = true;
      scene.add(im); OVER.push(im); window.__bloomMeshes[name] = L.length;
    }).catch(() => { window.__bloomMeshes[name] = 0; });
});

// =====================================================================
//  Bloomveil landscape pass — every zone gets its own ground features:
//  rivers + bridges, lakes, waterfalls off cliffs, caves, rock formations,
//  and one signature landmark per region and frontier.
// =====================================================================
const ICE_M = new THREE.MeshStandardMaterial({ color: 0xd8f4ff, roughness: 0.12, metalness: 0.25, transparent: true, opacity: 0.9, envMapIntensity: 1.5 });
const GLASS_M = new THREE.MeshStandardMaterial({ color: 0xff8a3a, emissive: 0xff5a14, emissiveIntensity: 1.5, roughness: 0.25, metalness: 0.1 });
BMAT.rock = mat(0xffffff, { roughness: 0.95, metalness: 0, envMapIntensity: 0.25 });
BMAT.obsid = mat(0xffffff, { roughness: 0.12, metalness: 0.6, envMapIntensity: 1.6 });
BMAT.lava = GLASS_M;
const POIS = [];
const poi = (id, name, macro, x, z, R) => { POIS.push({ id, name, macro, x, z, R }); REGIONS.push({ id, name, macro, landmark: true }); REG[id] = REGIONS[REGIONS.length - 1]; };
const ROCK = { core: 0x8a9a8c, fen: 0x5e7268, heights: 0xb8c8d0, city: 0xd8d4c8, crown: 0xc8a870, salt: 0x9a8a84, star: 0x8a84b0, glass: 0x2a2430, moon: 0x5a5478, sable: 0xd8b48a };
function boulder(x, z, s, col, y = null){
  const by = y === null ? H(x, z) : y;
  addB('oct', 'rock', x, by + s * 0.35, z, s * rr(0.9, 1.3), s * rr(0.6, 0.9), s * rr(0.9, 1.3), rr(-0.3, 0.3), rr(0, 3), rr(-0.3, 0.3), tint(col));
  addCol(x, z, s * 0.8);
}
function spire(x, z, h, r, col, m = 'rock'){
  const y = H(x, z);
  addB('cone', m, x, y + h / 2 - 1, z, r * 2, h, r * 2, rr(-0.05, 0.05), rr(0, 3), rr(-0.05, 0.05), tint(col));
  addB('oct', m, x + r * 0.6, y + 1, z - r * 0.4, r * 1.2, r * 1.4, r * 1.2, 0, rr(0, 3), 0, tint(col, -0.1));
  addCol(x, z, r * 0.9); zone(x, z, r + 2);
}
function arch(x, z, yaw, span, h, col, m = 'rock'){
  const c = Math.cos(yaw), s = Math.sin(yaw), y = H(x, z);
  [-1, 1].forEach(sd => { const px = x + c * sd * span / 2, pz = z - s * sd * span / 2; addB('box', m, px, H(px, pz) + h / 2 - 1, pz, span * 0.22, h + 2, span * 0.3, 0, yaw, sd * 0.05, tint(col)); addCol(px, pz, span * 0.16); });
  addB('box', m, x, y + h + 0.6, z, span * 1.25, span * 0.22, span * 0.3, 0, yaw, 0, tint(col, -0.05));
  zone(x, z, span * 0.7);
}

// ---------- water surfaces ----------
{
  LAKES.forEach(L => {
    const m = new THREE.Mesh(new THREE.CircleGeometry(L.R + 1.5, 48), L.ice ? ICE_M : water.material);
    m.rotation.x = -Math.PI / 2; m.position.set(L.x, L.level, L.z); m.receiveShadow = true; scene.add(m); OVER.push(m);
    for (let i = 0; i < 10; i++){ const a = rr(0, TAU), d = L.R + rr(2, 7), x = L.x + Math.cos(a) * d, z = L.z + Math.sin(a) * d; if (walkable(x, z) && roadNear(x, z).d > 8) boulder(x, z, rr(1, 2.4), L.ice ? ROCK.heights : ROCK.core); }
    poi(L.id, L.name, L.macro, L.x, L.z, L.R + 12);
  });
  RIVERS.forEach(R => {
    const pos = [], idx = [], S = R.S;
    let run = [];
    const flush = () => {
      if (run.length > 1){
        const b = pos.length / 3;
        run.forEach(q => { pos.push(q.x + q.nx * (R.w + 0.8), q.lvl, q.z + q.nz * (R.w + 0.8), q.x - q.nx * (R.w + 0.8), q.lvl, q.z - q.nz * (R.w + 0.8)); });
        for (let i = 0; i < run.length - 1; i++){ const a = b + i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
      }
      run = [];
    };
    S.forEach(q => { if (roadNear(q.x, q.z).d < 5.6) flush(); else run.push(q); });
    flush();
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, R.glow ? GLASS_M : R.ice ? ICE_M : water.material);
    m.material.side = THREE.DoubleSide; m.receiveShadow = true; scene.add(m); OVER.push(m);
    // causeway bridges wherever a road crosses: deck, parapets, lamp posts and arched side walls
    R.bridges.forEach(B => {
      const bx = B.x, bz = B.z, r2 = roadNear(bx, bz - 0.01), q = R.S.reduce((a, b) => Math.hypot(b.x - bx, b.z - bz) < Math.hypot(a.x - bx, a.z - bz) ? b : a);
      const r3 = roadNear(bx + q.nx * 14, bz + q.nz * 14), yaw = Math.atan2(r3.x - bx, r3.z - bz), y = H(bx, bz), c = Math.cos(yaw), s = Math.sin(yaw);
      const L = (R.w + 14) * 2, low = q.lvl - 2, wallH = y - low + 1;
      addB('box', 'stone', bx, y + 0.1, bz, 9.6, 0.6, L, 0, yaw, 0, tint(0xd8d0c0));
      [-1, 1].forEach(sd => {
        const wx = bx + c * sd * 4.9, wz = bz - s * sd * 4.9;
        addB('box', 'stone', wx, y + 0.8, wz, 0.6, 1.2, L, 0, yaw, 0, tint(0xc8c0b0));
        addB('box', 'stone', wx, low + wallH / 2, wz, 1.2, wallH, L * 0.9, 0, yaw, 0, tint(0xb8b0a0));
        [-1, 1].forEach(e => { const px = wx + s * e * L / 2, pz = wz + c * e * L / 2; addB('cyl', 'stone', px, y + 1.6, pz, 0.7, 2.8, 0.7, 0, 0, 0, 0xe8e0d0); addB('sph', 'glow', px, y + 3.2, pz, 0.3, 0.3, 0.3, 0, 0, 0, 0xffffff); });
        for (let k = -1; k <= 1; k++){ const ax = wx + s * k * R.w * 0.9 + c * sd * 0.7, az = wz + c * k * R.w * 0.9 - s * sd * 0.7; addB('box', 'rock', ax, q.lvl + 0.2, az, 0.2, 3.2, 3.4, 0, yaw, 0, 0x101614); }
      });
    });
    poi(R.id, R.name, rectAt(S[S.length >> 1].x, S[S.length >> 1].z).id, S[S.length >> 1].x, S[S.length >> 1].z, 18);
  });
}

// ---------- waterfalls: a cliff with water pouring into the pool ----------
const FALL_MESH = [];
{
  const fallMat = ice => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { t: { value: 0 }, ice: { value: ice ? 1 : 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'varying vec2 vUv; uniform float t, ice; float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }\n' +
      'void main(){ float x = floor(vUv.x*26.); float sp = mix(1.4, 0., ice); float s = h(vec2(x, 1.)); float v = fract(vUv.y*3. + t*sp*(0.6+s*0.8) + s);\n' +
      ' float streak = smoothstep(0.2, 0.9, v) * (0.55 + 0.45*h(vec2(x, 3.)));\n' +
      ' vec3 c = mix(vec3(0.62,0.92,0.95), vec3(0.95,1.,1.), streak); c = mix(c, vec3(0.86,0.96,1.), ice);\n' +
      ' float edge = smoothstep(0., 0.12, vUv.x)*smoothstep(1., 0.88, vUv.x);\n' +
      ' gl_FragColor = vec4(c, (0.55 + streak*0.4) * edge * mix(1., 0.85, ice)); }',
  });
  FALLS.forEach(F => {
    const c = Math.cos(F.yaw), s = Math.sin(F.yaw), gy = H(F.x, F.z), top = F.base + F.h, col = F.ice ? ROCK.heights : rectAt(F.x, F.z).id === 'city' ? ROCK.city : ROCK.core;
    // the cliff: stacked rock slabs behind the fall
    for (let k = 0; k < 4; k++){
      const bx = F.x - s * (3 + k * 2.2), bz = F.z - c * (3 + k * 2.2), hh = top - gy + 2 - k * 1.5;
      addB('box', 'rock', bx, gy + hh / 2 - 1, bz, F.w * 3.2 + k * 2, hh, 6, rr(-0.04, 0.04), F.yaw, rr(-0.04, 0.04), tint(col));
      addCol(bx, bz, F.w * 1.3);
    }
    [-1, 1].forEach(sd => { const px = F.x + c * sd * F.w * 1.4, pz = F.z - s * sd * F.w * 1.4; addB('oct', 'rock', px, gy + F.h * 0.4, pz, F.w * 0.9, F.h * 0.75, F.w * 0.9, 0, rr(0, 3), 0, tint(col, -0.1)); addCol(px, pz, F.w * 0.8); });
    // the falling water and the lip it pours from
    const fm = new THREE.Mesh(new THREE.PlaneGeometry(F.w * 2, F.h + 1.5), fallMat(F.ice));
    fm.position.set(F.x + s * 0.6, F.base + F.h / 2, F.z + c * 0.6); fm.rotation.y = F.yaw; scene.add(fm); OVER.push(fm);
    addB('box', 'rock', F.x - s * 1.2, top + 0.3, F.z - c * 1.2, F.w * 2.4, 1, 3.2, 0, F.yaw, 0, tint(col));
    FALL_MESH.push({ m: fm, x: F.x + s * 2, z: F.z + c * 2, y: F.base, ice: F.ice, w: F.w });
  });
}

// ---------- caves: rock mounds with a dark mouth and something inside ----------
const CAVES = [
  { id: 'cave_reach', name: 'Mossmouth Hollow', x: -170, z: -72, col: ROCK.core, loot: ['moss', 4] },
  { id: 'cave_fen', name: 'Sporewell Grotto', x: -380, z: -252, col: ROCK.fen, loot: ['rot_pot', 3] },
  { id: 'cave_heights', name: 'Rimefang Cave', x: 640, z: -250, col: ROCK.heights, loot: ['rime_pot', 3] },
  { id: 'cave_city', name: 'Undercroft of Orl', x: -205, z: 640, col: ROCK.city, loot: ['forge2', 2] },
  { id: 'cave_crown', name: 'Gilded Burrow', x: 182, z: -520, col: ROCK.crown, loot: ['gold_resin', 3] },
  { id: 'cave_star', name: 'Starglass Hollow', x: 660, z: 600, col: ROCK.star, loot: ['shard', 3] },
  { id: 'cave_glass', name: 'Kiln of Shards', x: -420, z: -640, col: ROCK.glass, loot: ['knight_ember', 1] },
  { id: 'cave_moon', name: 'Mooncap Den', x: 482, z: -452, col: ROCK.moon, loot: ['draught', 3] },
  { id: 'cave_sable', name: 'Tomb of the Dune-King', x: 680, z: -640, col: ROCK.sable, loot: ['forge3', 1] },
];
CAVES.forEach(C => {
  const sp = freeSpot(C.x, C.z, 40, 9, 10); if (!sp){ C.skip = true; return; }
  [C.x, C.z] = sp;
  const y = H(C.x, C.z), yaw = Math.atan2(pathX(0) - C.x, 0 - C.z), c = Math.cos(yaw), s = Math.sin(yaw);
  for (let i = 0; i < 9; i++){ const a = yaw + Math.PI + rr(-1.6, 1.6), d = rr(2, 7); addB('oct', 'rock', C.x + Math.sin(a) * d, y + rr(2, 5), C.z + Math.cos(a) * d, rr(4, 7), rr(4, 7), rr(4, 7), rr(-0.5, 0.5), rr(0, 3), rr(-0.5, 0.5), tint(C.col)); }
  addB('oct', 'rock', C.x - s * 3, y + 7, C.z - c * 3, 8, 5, 8, 0, yaw, 0, tint(C.col, -0.08));
  addB('box', 'rock', C.x + s * 2.2, y + 1.7, C.z + c * 2.2, 4, 3.6, 0.5, 0, yaw, 0, 0x050807);
  addB('sph', 'bio', C.x + s * 2.6, y + 0.4, C.z + c * 2.6, 0.35, 0.35, 0.35, 0, 0, 0, 0x7fe8ff);
  for (let i = -2; i <= 2; i++) if (i) addCol(C.x + c * i * 2.4 - s * 1.5, C.z - s * i * 2.4 - c * 1.5, 2.2);
  addCol(C.x - s * 4, C.z - c * 4, 4.5); zone(C.x, C.z, 10);
  PICKDEF.push(['ls_' + C.id, C.loot[0], C.loot[1], C.x + s * 4, C.z + c * 4]);
  poi(C.id, C.name, rectAt(C.x, C.z).id, C.x, C.z, 14);
});

// ---------- signature landmarks, one or more per region ----------
{
  // Hollow Reach: the Standing Stones and the Arch of the Old Road
  { const x = -120, z = 200; for (let i = 0; i < 11; i++){ const a = i / 11 * TAU, px = x + Math.cos(a) * 15, pz = z + Math.sin(a) * 15; addB('box', 'stone', px, H(px, pz) + 2.6, pz, 1.8, rnd() < 0.2 ? 2.5 : 5.6, 1.1, rr(-0.06, 0.06), -a, rr(-0.06, 0.06), tint(0xd8d0c0)); addCol(px, pz, 1.1); }
    addB('box', 'stone', x, H(x, z) + 0.4, z, 4, 0.8, 2.6, 0, 0.3, 0, 0xe8e0d0); zone(x, z, 18); poi('stones', 'The Standing Stones', 'core', x, z, 22); PICKDEF.push(['ls_stones', 'salve', 2, x, z + 1.8]); }
  arch(120, -110, 0.6, 14, 11, ROCK.core); poi('oldarch', 'Arch of the Old Road', 'core', 120, -110, 14);
  for (let i = 0; i < 30; i++){ const x = rr(-220, 220), z = rr(-190, 230); if (walkable(x, z) && !zoneHit(x, z, 3) && roadNear(x, z).d > 9) boulder(x, z, rr(1.2, 3.4), ROCK.core); }
  // Mirewater Fen: sunken arches, a drowned giant tree, lily pads and reeds
  [[-420, -200, 0.4], [-450, -170, 1.4], [-395, -230, 2.2]].forEach(([x, z, yaw]) => arch(x, z, yaw, 10, 7, ROCK.fen, 'stone'));
  poi('sunkenarches', 'The Sunken Arches', 'fen', -420, -200, 30);
  { const x = -330, z = -300, y = Math.max(H(x, z), WATER_Y); addB('cyl', 'wood', x, y + 9, z, 7, 20, 7, 0.05, 0, 0.12, 0x4a4038); for (let i = 0; i < 6; i++){ const a = i / 6 * TAU; addB('cyl', 'wood', x + Math.cos(a) * 6, y + 12 + rr(0, 6), z + Math.sin(a) * 6, 1.2, 12, 1.2, Math.cos(a) * 0.9, 0, -Math.sin(a) * 0.9, 0x3a3430); addB('cyl', 'wood', x + Math.cos(a) * 4.5, y + 0.6, z + Math.sin(a) * 4.5, 1.8, 4, 1.8, Math.sin(a) * 0.8, 0, -Math.cos(a) * 0.8, 0x4a4038); } addCol(x, z, 4); zone(x, z, 9); poi('drownedtree', 'The Drowned Elder', 'fen', x, z, 20); }
  for (let i = 0; i < 420; i++){ const x = rr(-700, -240), z = rr(-380, 640); const y = H(x, z); if (y > WATER_Y - 0.05 || zoneHit(x, z, 0)) continue; if (i % 3) addB('disc', 'leaf', x, WATER_Y + 0.04, z, rr(1, 2.2), 0.05, rr(1, 2.2), 0, 0, 0, tint(0x3a9a5e)); else for (let k = 0; k < 5; k++) addB('cone', 'leaf', x + rr(-0.8, 0.8), WATER_Y + 0.9, z + rr(-0.8, 0.8), 0.12, rr(1.4, 2.4), 0.12, rr(-0.15, 0.15), 0, rr(-0.15, 0.15), tint(0x5a8a48)); if (i % 11 === 0) addB('sph', 'bio', x, WATER_Y + 0.25, z, 0.2, 0.2, 0.2, 0, 0, 0, 0xffb8e0); }
  // Frostmantle Heights: ice spires and a frozen ridge of crags
  [[300, -300], [330, -330], [650, 150], [620, 170], [560, -360]].forEach(([x, z]) => { const sp = freeSpot(x, z, 25, 6, 9); if (sp) spire(sp[0], sp[1], rr(18, 30), rr(3, 5), ROCK.heights); });
  poi('icespires', 'The Rime Spires', 'heights', 315, -315, 35);
  for (let i = 0; i < 40; i++){ const x = rr(250, 690), z = rr(-410, 210); if (walkable(x, z) && !zoneHit(x, z, 3) && roadNear(x, z).d > 9) boulder(x, z, rr(1.5, 4), ROCK.heights); }
  // Orl: hanging gardens on the city wall near the falls
  [-1, 1].forEach(sd => { for (let i = 0; i < 8; i++){ const x = sd * rr(262, 284), z = rr(420, 520); if (zoneHit(x, z, -2)) continue; addB('sph', 'leaf', x, H(x, z) + rr(4, 12), z, rr(2, 3.5), rr(1.5, 2.5), rr(2, 3.5), 0, 0, 0, tint(pick([0x3a8a5a, 0xe8a0b8, 0x5aa86a]))); } });
  // Crownlands: floating isles under the broken moon
  for (let i = 0; i < 9; i++){
    const x = rr(-180, 180), z = rr(-560, -300), y = H(x, z) + rr(22, 48), s = rr(4, 11);
    addB('cone', 'rock', x, y - s * 0.6, z, s * 2, s * 1.6, s * 2, Math.PI, rr(0, 3), 0, tint(ROCK.crown));
    addB('disc', 'leaf', x, y + 0.2, z, s * 2.05, 0.6, s * 2.05, 0, 0, 0, tint(0xd8b860));
    addB('sph', 'bio', x, y - s * 1.5, z, 0.8, 0.8, 0.8, 0, 0, 0, 0xffd890);
    if (i % 2) addB('cyl', 'gold', x + s * 0.4, y + 3, z, 0.9, 6, 0.9, 0, 0, 0, 0xe4a222);
  }
  poi('floatisles', 'Isles of the Broken Moon', 'crown', 0, -430, 60);
  // Saltveil: sea stacks, coral reefs and a shipwreck
  [[-660, 250], [-640, 500], [-420, 640], [-690, 600], [-360, 600]].forEach(([x, z]) => spire(x, z, rr(16, 26), rr(3.5, 6), ROCK.salt));
  for (let i = 0; i < 70; i++){ const x = rr(-700, -290), z = rr(210, 650); if (H(x, z) > WATER_Y - 0.2 || zoneHit(x, z, 1)) continue; for (let k = 0; k < 4; k++) addB('oct', 'pearl', x + rr(-2, 2), H(x, z) + rr(0.4, 1.4), z + rr(-2, 2), rr(0.3, 0.7), rr(1, 2.6), rr(0.3, 0.7), rr(-0.4, 0.4), rr(0, 3), rr(-0.4, 0.4), pick(CORAL)); }
  { const x = -600, z = 625, y = WATER_Y; addB('box', 'wood', x, y + 0.6, z, 5, 3, 18, 0.35, 0.8, 0.25, 0x5a4434); addB('cyl', 'wood', x + 1, y + 5, z, 0.4, 11, 0.4, 0.5, 0, 0.6, 0x4a3828); addCol(x, z, 5); zone(x, z, 10); PICKDEF.push(['ls_wreck', 'gold_resin', 2, x + 4, z - 6]); poi('wreck', 'Wreck of the Pearl Gull', 'fen', x, z, 18); }
  // Starfall: the crater and its fallen star
  { const x = 390, z = 600, y = H(x, z); for (let i = 0; i < 18; i++){ const a = i / 18 * TAU, px = x + Math.cos(a) * 24, pz = z + Math.sin(a) * 24; addB('oct', 'rock', px, H(px, pz) + 1.5, pz, rr(3, 5), rr(2, 4), rr(3, 5), rr(-0.4, 0.4), a, rr(-0.4, 0.4), tint(ROCK.star)); }
    addB('oct', 'ice', x, y + 4, z, 3, 6, 3, 0.4, 0.3, 0.2, 0xc8b8ff); addB('sph', 'bio', x, y + 4, z, 1.6, 1.6, 1.6, 0, 0, 0, 0xb9a8ff); addCol(x, z, 3); zone(x, z, 28); PICKDEF.push(['ls_star', 'shard', 2, x + 4, z]); poi('crater', 'The Fallen Star', 'heights', x, z, 34); }
  // Glassfire Barrens: obsidian spires and glowing fissures
  for (let i = 0; i < 22; i++){ const sp = freeSpot(rr(-680, -260), rr(-680, -380), 20, 4, 9); if (sp) spire(sp[0], sp[1], rr(8, 20), rr(1.2, 2.6), ROCK.glass, 'obsid'); }
  for (let i = 0; i < 26; i++){ const x = rr(-680, -260), z = rr(-680, -380); if (!walkable(x, z) || zoneHit(x, z, 2)) continue; addB('box', 'lava', x, H(x, z) + 0.05, z, rr(0.5, 1.1), 0.15, rr(6, 14), 0, rr(0, 3), 0, 0xffffff); }
  poi('obsidian', 'The Obsidian Field', 'crown', -470, -470, 60);
  // Moonroot Weald: giant mushrooms
  for (let i = 0; i < 26; i++){ const sp = freeSpot(rr(285, 500), rr(-680, -405), 20, 5, 9); if (!sp) continue; const [x, z] = sp, s = rr(4, 10), y = H(x, z); addB('cyl', 'pearl', x, y + s * 0.8, z, s * 0.28, s * 1.6, s * 0.28, rr(-0.08, 0.08), 0, rr(-0.08, 0.08), 0xe8e0f0); addB('dome', 'bio', x, y + s * 1.55, z, s * 0.95, s * 0.5, s * 0.95, 0, 0, 0, pick([0x7fe8ff, 0xb59aff, 0x8affc8])); addCol(x, z, s * 0.2); zone(x, z, s * 0.4 + 1); }
  poi('shroomwood', 'The Capwood', 'heights', 420, -520, 50);
  // Sable Dunes: sandstone arches, mesas and the buried colossus
  arch(560, -650, 0.3, 16, 13, ROCK.sable); arch(690, -430, 1.6, 12, 10, ROCK.sable);
  [[640, -420], [540, -560]].forEach(([x, z]) => { const sp = freeSpot(x, z, 30, 12, 10); if (!sp) return; addB('cyl', 'rock', sp[0], H(...sp) + 5, sp[1], 18, 14, 14, 0, rr(0, 3), 0, tint(ROCK.sable)); addCol(sp[0], sp[1], 8); zone(sp[0], sp[1], 12); });
  { const sp = freeSpot(600, -520, 30, 8, 10); if (sp){ const [x, z] = sp, y = H(x, z); addB('sph', 'stone', x, y + 2, z, 5, 6, 5, 0.3, 0.5, 0.1, 0xe8cfa0); addB('box', 'stone', x + 3, y + 4, z + 2.5, 1.2, 1.2, 0.3, 0, 0.5, 0, 0x2a2420); addB('box', 'stone', x - 1, y + 4.5, z + 4, 1.2, 1.2, 0.3, 0, 0.5, 0, 0x2a2420); addB('box', 'stone', x + 6, y + 0.8, z + 4, 6, 1.6, 2.2, 0, 0.5, 0.2, 0xe8cfa0); addCol(x, z, 5); zone(x, z, 8); poi('colossus', 'The Buried Colossus', 'heights', x, z, 18); } }
}

// landmarks name the ground near them (checked after settlements)
{
  const baseRegionAt2 = regionAt;
  regionAt = function(x, z){
    const r = baseRegionAt2(x, z);
    if (r.settlement || x > DUN_X0) return r;
    for (const p of POIS) if (Math.hypot(x - p.x, z - p.z) < p.R) return REG[p.id];
    return r;
  };
}

// =====================================================================
//  Arenas
// =====================================================================
function fogShader(){ return new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
  uniforms: { t: { value: 0 }, op: { value: 1 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: 'varying vec2 vUv; uniform float t,op; void main(){ float a = sin(vUv.x*11.+t*1.3+sin(vUv.y*7.+t))*sin(vUv.y*8.-t*1.7)*.5+.5; float e = smoothstep(0.,.18,vUv.x)*smoothstep(1.,.82,vUv.x)*smoothstep(0.,.08,vUv.y)*smoothstep(1.,.55,vUv.y); gl_FragColor = vec4(vec3(1.,.82,.5)*(.35+.65*a), e*(.32+.38*a)*op); }' }); }
const GATE_HALF = 0.13;
ARENAS.forEach(A => {
  const floor = mesh(new THREE.CylinderGeometry(A.R - 1, A.R + 1, 0.6, 72), mat(A.id === 'crown' ? 0x4b7c47 : 0x556d67, { roughness: 0.9, metalness: A.id === 'crown' ? 0.2 : 0, flatShading: false }), false);
  floor.position.set(A.x, A.h - 0.2, A.z); scene.add(floor);
  [10, 20].forEach(r => { const ring = mesh(new THREE.TorusGeometry(r, 0.18, 6, 96), A.id === 'crown' ? BMAT.gold : STONE_D, false); ring.rotation.x = Math.PI / 2; ring.position.set(A.x, A.h + 0.1, A.z); scene.add(ring); });
  const segs = 30, isGate = am => A.gates.some(g => Math.abs(angDiff(am, g)) < GATE_HALF + 0.04);
  for (let i = 0; i < segs; i++){
    const am = (i + 0.5) / segs * TAU; if (isGate(am)) continue;
    const x = A.x + Math.sin(am) * A.R, z = A.z + Math.cos(am) * A.R;
    const len = 2 * A.R * Math.sin(Math.PI / segs) + 0.4, h = rnd() < 0.3 ? rr(2.2, 3) : rr(3.5, 6.5);
    addB('box', 'stone', x, A.h + h / 2 - 0.3, z, len, h, 1.4, 0, am + Math.PI / 2, 0, tint(A.wall));
    if (i % 3 === 0){ const ph = rr(9, 15); addB('cyl', A.id === 'crown' ? 'gold' : 'stone', x, A.h + ph / 2 - 0.3, z, 1.9, ph, 1.9, 0, 0, 0, tint(A.trim)); }
  }
  const n = Math.round(TAU * A.R / 1.4);
  for (let i = 0; i < n; i++){ const a = i / n * TAU; addCol(A.x + Math.sin(a) * (A.R + 0.2), A.z + Math.cos(a) * (A.R + 0.2), 1.0, isGate(a) ? A : null); }
  A.fogs = [];
  A.gates.forEach(g => {
    [-1, 1].forEach(s => { const a = g + s * (GATE_HALF + 0.03); const x = A.x + Math.sin(a) * A.R, z = A.z + Math.cos(a) * A.R; addB('cyl', 'stone', x, A.h + 5.7, z, 2.4, 12, 2.4, 0, 0, 0, tint(A.trim)); addCol(x, z, 1.4); });
    const gx = A.x + Math.sin(g) * (A.R - 0.2), gz = A.z + Math.cos(g) * (A.R - 0.2);
    addB('box', A.id === 'crown' ? 'gold' : 'stone', gx, A.h + 11.2, gz, 11.5, 1.4, 1.8, 0, g, 0, tint(A.trim));
    const fm = fogShader(), fg = new THREE.Mesh(new THREE.PlaneGeometry(9, 10), fm);
    fg.position.set(A.x + Math.sin(g) * A.R, A.h + 4.8, A.z + Math.cos(g) * A.R); fg.rotation.y = g; scene.add(fg);
    A.fogs.push(fg);
  });
});

// =====================================================================
//  Lanterns
// =====================================================================
const IRON = mat(0x223720, { metalness: 0.7, roughness: 0.45 });
const FLAME_M = new THREE.MeshBasicMaterial({ color: 0xffa903 }), EMBER_M = new THREE.MeshBasicMaterial({ color: 0x8e0011 });
SHRINES.forEach(s => {
  s.y = H(s.x, s.z);
  const g = new THREE.Group(); g.position.set(s.x, s.y, s.z);
  const base = mesh(new THREE.CylinderGeometry(0.9, 1.1, 0.5, 12), STONE_D); base.position.y = 0.2; g.add(base);
  const post = mesh(new THREE.CylinderGeometry(0.12, 0.14, 2.4, 8), IRON); post.position.y = 1.4; g.add(post);
  const cage = new THREE.Group(); cage.position.y = 2.85; g.add(cage);
  for (let i = 0; i < 4; i++){ const b = box(0.05, 0.7, 0.05, IRON); const a = i / 4 * TAU + Math.PI / 4; b.position.set(Math.cos(a) * 0.3, 0, Math.sin(a) * 0.3); cage.add(b); }
  const capT = mesh(new THREE.ConeGeometry(0.45, 0.35, 4), IRON); capT.position.y = 0.52; capT.rotation.y = Math.PI / 4; cage.add(capT);
  s.flame = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 8), FLAME_M); s.flame.visible = false; cage.add(s.flame);
  s.ember = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), EMBER_M); cage.add(s.ember);
  s.lit = false; s.group = g;
  scene.add(g);
  addCol(s.x, s.z, 1.1);
});
// a small pool of point lights follows the nearest lanterns
const lampPool = [0, 1, 2, 3].map(() => { const l = new THREE.PointLight(0xffa800, 0, 18, 2); scene.add(l); return l; });
let lampT = 0;
const lampCol = new THREE.Color(0xffa800);
function updateLamps(dt, ts, c){
  lampT -= dt;
  if (lampT <= 0){
    lampT = 0.5;
    const cand = [];
    SHRINES.forEach(s => { const d = Math.hypot(s.x - c.x, s.z - c.z); if (d < 120) cand.push([d, s, 0]); });
    TORCHES.forEach(t => { const d = Math.hypot(t.x - c.x, t.z - c.z); if (d < 40) cand.push([d * 1.2, t, 1]); });
    cand.sort((a, b) => a[0] - b[0]);
    lampPool.forEach((l, i) => {
      const q = cand[i]; l.userData.s = q ? q[1] : null; l.userData.torch = q ? q[2] : 0;
      if (!q) return;
      const o = q[1];
      if (q[2]){ l.position.set(o.x, o.y, o.z); l.color.setHex(o.col); l.distance = 16; }
      else { l.position.set(o.x, o.y + 2.9, o.z); l.color.copy(lampCol); l.distance = 18; }
    });
    SHRINES.forEach(s => s.group.visible = Math.hypot(s.x - c.x, s.z - c.z) < drawDist());
  }
  lampPool.forEach((l, i) => {
    const s = l.userData.s; const fl = Math.sin(ts * 0.009 + i) * 0.25 + Math.sin(ts * 0.023 + i * 2) * 0.15;
    l.intensity = !s ? 0 : l.userData.torch ? 1.7 + fl : s.lit ? 2.2 + fl : 0.35;
  });
}
// the bearer's own lantern, lit underground
const carryLight = new THREE.PointLight(0xffba33, 0, 24, 1.6); scene.add(carryLight);

// =====================================================================
//  Foes and pickups
// =====================================================================
SPAWNS.forEach(([t, x, z]) => new Enemy(t, x, z, t === 'elite' ? 0 : rr(0, TAU)));
ARENAS.forEach(A => { A.boss = new Enemy(A.bossType, A.x, A.z - 4, 0); });
const boss = ARENAS[0].boss;
const pickGeo = new THREE.SphereGeometry(0.13, 12, 10), pickMat = new THREE.MeshBasicMaterial({ color: 0xffdc97 });
const PICKS = PICKDEF.map(([id, item, qty, x, z]) => {
  const m = new THREE.Mesh(pickGeo, pickMat); m.position.set(x, Math.max(H(x, z), WATER_Y) + 0.6, z); scene.add(m);
  return { id, item, qty, x, z, mesh: m, saved: true };
});
const drops = [];
function spawnDrop(item, qty, x, z){
  const m = new THREE.Mesh(pickGeo, pickMat); m.position.set(x, H(x, z) + 0.6, z); scene.add(m);
  drops.push({ id: 'd' + Math.random(), item, qty, x, z, mesh: m, saved: false });
}
function allPicks(){ return PICKS.filter(p => !taken.has(p.id)).concat(drops); }
function nearPick(){ let b = null, bd = 2.0; for (const p of allPicks()){ const d = Math.hypot(p.x - P.pos.x, p.z - P.pos.z); if (d < bd){ bd = d; b = p; } } return b; }
function takePick(p){
  obtain(p.item, p.qty);
  if (p.saved) taken.add(p.id); else drops.splice(drops.indexOf(p), 1);
  if (p.saved) p.mesh.visible = false; else scene.remove(p.mesh);
  burst(p.mesh.position, 16, 2, C_GOLD, 0.8, -1, 1);
}
function syncPicks(){
  PICKS.forEach(p => p.mesh.visible = !taken.has(p.id));
  drops.splice(0).forEach(d => scene.remove(d.mesh));
}

// =====================================================================
//  Vegetation and rocks
// =====================================================================
{
  const TN = 3200;
  const trunkG = new THREE.CylinderGeometry(0.16, 0.3, 1, 7); trunkG.translate(0, 0.5, 0);
  const trunks = new THREE.InstancedMesh(trunkG, mat(0xffffff, { metalness: 0, roughness: 0.95 }), TN);
  const leafG = new THREE.IcosahedronGeometry(1, 1);
  const leaves = new THREE.InstancedMesh(leafG, mat(0xffffff, { metalness: 0, roughness: 0.85, flatShading: true }), TN * 2);
  const pineG = new THREE.ConeGeometry(1, 1, 8); pineG.translate(0, 0.5, 0);
  const pines = new THREE.InstancedMesh(pineG, mat(0xffffff, { metalness: 0, roughness: 0.9 }), TN * 3);
  const branchG = new THREE.CylinderGeometry(0.05, 0.1, 1, 5); branchG.translate(0, 0.5, 0);
  const branches = new THREE.InstancedMesh(branchG, mat(0xffffff, { metalness: 0, roughness: 0.95 }), TN * 3);
  const PAL = {
    core: [0x2e8a5a, 0x3aa86a, 0xe8a0b8, 0x7ac8a8, 0xf0c860, 0x2a7a6e],
    fen: [0x2a7a5e, 0x3a9a72, 0xe88ab0, 0x2e6a6e],
    city: [0x3a8a5a, 0x5aa86a, 0xf0b8c8, 0x2e7a5e],
    pine: [0x1e5a4e, 0x2a6a5a, 0xd8f0f4],
  };
  const DENS = [1, 0.85, 1.3, 0.25, 0.3];
  const c = new THREE.Color(), d0 = new THREE.Object3D();
  let ti = 0, li = 0, pi = 0, bi = 0, tries = 0;
  const put = (im, i, x, y, z, rx, ry, rz, sx, sy, sz, col) => { d0.position.set(x, y, z); d0.rotation.set(rx, ry, rz); d0.scale.set(sx, sy, sz); d0.updateMatrix(); im.setMatrixAt(i, d0.matrix); im.setColorAt(i, c.setHex(col)); };
  while (ti < TN && tries < 40000){
    tries++;
    const x = rr(-700, 700), z = rr(-700, 700);
    const b = biomeAt(x, z), rd = roadNear(x, z).d;
    if (rnd() > DENS[b] / 1.3 || rd < 9 || zoneHit(x, z, 2)) continue;
    const y = H(x, z); if (y > 62 || (b === 1 && y < WATER_Y - 0.5 && rnd() < 0.6)) continue;
    const walk = walkable(x, z); if (!walk && rnd() < 0.55) continue;
    if (b === 2 || (b === 0 && y > 26 && rnd() < 0.5)){ // pines
      const h = rr(6, 12), r0 = rr(1.6, 2.4);
      put(trunks, ti++, x, y - 0.3, z, 0, rr(0, 3), 0, 1.2, h * 0.35, 1.2, 0x1c4718);
      for (let k = 0; k < 3 && pi < TN * 3; k++){ const r = r0 * (1 - k * 0.25), yy = y + h * (0.22 + k * 0.24); put(pines, pi++, x, yy, z, 0, rr(0, 3), 0, r, h * 0.42, r, k === 2 && b === 2 ? 0xdde4ec : pick(PAL.pine)); }
    } else if (b === 4 || (b === 1 && rnd() < 0.45)){ // dead / charred trees
      const h = rr(5, 10);
      put(trunks, ti++, x, y - 0.2, z, rr(-.08, .08), rr(0, 3), rr(-.08, .08), 0.9 + h * 0.03, h, 0.9 + h * 0.03, b === 4 ? 0x152914 : 0x274725);
      for (let k = 0; k < 3 && bi < TN * 3; k++){ const a = rr(0, TAU); put(branches, bi++, x, y + h * rr(0.5, 0.85), z, Math.cos(a) * 0.9, 0, Math.sin(a) * 0.9, 1, rr(2, 3.5), 1, b === 4 ? 0x152914 : 0x274725); }
      if (b === 1 && li < TN * 2 && rnd() < 0.6){ const s = rr(2, 3); put(leaves, li++, x, y + h * 0.85, z, 0, rr(0, 3), 0, s, s * 0.6, s, pick(PAL.fen)); }
    } else { // broadleaf
      const h = b === 3 ? rr(5, 8) : rr(4, 8), dead = rnd() < 0.08;
      put(trunks, ti++, x, y - 0.2, z, rr(-.06, .06), rr(0, 3), rr(-.06, .06), 1 + h * .05, h, 1 + h * .05, 0x1f591a);
      if (!dead && li < TN * 2 - 1){
        const pal = b === 0 ? PAL.core : b === 1 ? PAL.fen : PAL.city, s = b === 3 ? rr(1.2, 1.8) : rr(1.7, 2.8);
        put(leaves, li++, x, y + h * 0.9, z, rr(0, 3), rr(0, 3), 0, s, s * rr(b === 3 ? 1.4 : 0.8, b === 3 ? 2 : 1.1), s, pick(pal));
        put(leaves, li++, x + rr(-1, 1), y + h * 0.9 + s * 0.7, z + rr(-1, 1), rr(0, 3), rr(0, 3), 0, s * 0.6, s * 0.6, s * 0.6, pick(pal));
      }
    }
    if (walk) addCol(x, z, 0.55);
  }
  [[trunks, ti], [leaves, li], [pines, pi], [branches, bi]].forEach(([im, n]) => { OVER.push(im); im.count = n; im.castShadow = im.receiveShadow = true; im.frustumCulled = false; if (im.instanceColor) im.instanceColor.needsUpdate = true; scene.add(im); });
}
{ // rocks
  const N = 900, rocks = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 1), mat(0xffffff, { roughness: 1, metalness: 0 }), N);
  rocks.castShadow = rocks.receiveShadow = true; rocks.frustumCulled = false;
  const RC = [0x9ab8ae, 0x5e8a7e, 0xc8dce8, 0xd8d4c4, 0xe0b090];
  const c = new THREE.Color(), d0 = new THREE.Object3D();
  let i = 0, tries = 0;
  while (i < N && tries < 20000){
    tries++;
    const x = rr(-700, 700), z = rr(-700, 700);
    if (roadNear(x, z).d < 6 || zoneHit(x, z, 1)) continue;
    const b = biomeAt(x, z), s = rr(0.5, b === 2 ? 3.6 : 2.6), walk = walkable(x, z);
    if (!walk && rnd() < 0.5) continue;
    d0.position.set(x, H(x, z) + s * 0.15, z); d0.rotation.set(rr(0, 3), rr(0, 3), rr(0, 3)); d0.scale.set(s * rr(.8, 1.4), s * rr(.5, .9), s); d0.updateMatrix();
    rocks.setMatrixAt(i, d0.matrix); rocks.setColorAt(i++, c.setHex(RC[b]).multiplyScalar(rr(0.85, 1.12)));
    if (s > 0.9 && walk) addCol(x, z, s * 0.95);
  }
  rocks.count = i; rocks.instanceColor.needsUpdate = true; scene.add(rocks); OVER.push(rocks);
}
// dungeon doorways in the overworld
const doorMat = new THREE.MeshBasicMaterial({ color: 0x050403 });
DUNGEONS.forEach(D => {
  const { x, z } = D.ent, rc = roadNear(x, z), yaw = Math.atan2(rc.x - x, rc.z - z), y = H(x, z) - 0.3;
  const c = Math.cos(yaw), sn = Math.sin(yaw), col = D.theme.wall;
  [-1, 1].forEach(sd => { const px = x + c * sd * 2.4, pz = z - sn * sd * 2.4; addB('box', 'stone', px, y + 2.6, pz, 1.3, 5.6, 1.3, 0, yaw, 0, tint(col)); addCol(px, pz, 0.9); });
  addB('box', 'stone', x, y + 5.6, z, 6.4, 1.1, 1.6, 0, yaw, 0, tint(col, -0.1));
  addB('box', 'stone', x - sn * 2.2, y + 0.9, z - c * 2.2, 6.2, 2.4, 3.6, 0, yaw, 0, tint(col, -0.2));
  addB('cone4', 'stone', x - sn * 2.4, y + 7.0, z - c * 2.4, 4.4, 2.6, 4.4, 0, yaw, 0, tint(col, -0.15));
  const hole = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 4.8), doorMat); hole.position.set(x + sn * 0.05, y + 2.5, z + c * 0.05); hole.rotation.y = yaw; scene.add(hole); OVER.push(hole);
  D.torchOver = [];
  [-1, 1].forEach(sd => { const tx = x + c * sd * 3.3 + sn * 0.6, tz = z - sn * sd * 3.3 + c * 0.6; addB('oct', 'flame', tx, y + 3.6, tz, 0.16, 0.32, 0.16, 0, 0, 0, D.theme.torch); D.torchOver.push([tx, y + 3.6, tz]); });
  addCol(x - sn * 2.2, z - c * 2.2, 2.2);
});
flushBatches([]);

// ---------- dungeon interiors ----------
const TORCHES = [];
DUNGEONS.forEach(D => {
  const t = D.theme, z0 = D.arenaZ - D.R - 6, z1 = 12;
  const fm = new THREE.MeshStandardMaterial({ color: t.floor, roughness: 0.85, metalness: 0.05, bumpMap: detailTex, bumpScale: 0.08, envMapIntensity: 0.2 });
  fm.map = detailTex.clone(); fm.map.repeat.set((D.x1 - D.x0) / 6, (z1 - z0) / 6); fm.map.needsUpdate = true;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(D.x1 - D.x0, z1 - z0), fm);
  floor.rotation.x = -Math.PI / 2; floor.position.set(D.ox, DUN_Y, (z0 + z1) / 2); floor.receiveShadow = true; scene.add(floor); UNDER.push(floor);
  const S = 2, walk = (x, z) => dunWalk(x, z);
  let n = 0;
  for (let x = D.x0 + 1; x < D.x1; x += S) for (let z = z0; z < z1; z += S){
    if (walk(x, z) || Math.hypot(x - D.ox, z - D.arenaZ) < D.R + 2.5) continue;
    let edge = false;
    for (let a = -1; a <= 1 && !edge; a++) for (let b = -1; b <= 1; b++) if ((a || b) && walk(x + a * S, z + b * S)){ edge = true; break; }
    if (!edge) continue;
    const h = 6 + hash(x, z) * 3;
    addB('box', 'stone', x, DUN_Y + h / 2 - 0.2, z, S + 0.05, h, S + 0.05, 0, 0, 0, tint(t.wall, (hash(z, x) - 0.5) * 0.25));
    if (D.id === 'grotto' && hash(x * 2, z) < 0.18){ const sc = rr(0.5, 1.4); addB('oct', 'ice', x + rr(-.5, .5), DUN_Y + sc, z + rr(-.5, .5), sc * 0.5, sc * 1.6, sc * 0.5, rr(-.4, .4), rr(0, 3), rr(-.4, .4), 0xa2d8ff); }
    if (++n % 11 === 0){ TORCHES.push({ x, y: DUN_Y + 3.2, z, col: t.torch }); addB('box', 'wood', x, DUN_Y + 2.7, z, 0.25, 0.7, 0.25, 0, 0, 0, 0x14470f); addB('oct', 'flame', x, DUN_Y + 3.2, z, 0.18, 0.36, 0.18, 0, 0, 0, t.torch); }
  }
  D.rooms.forEach(([rx, rz, w, d], i) => {
    if (i === 0) return;
    const cx = D.ox + rx;
    if (w >= 14 && d >= 14) [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { const px = cx + a * (w / 2 - 3), pz = rz + b * (d / 2 - 3); addB('cyl', 'stone', px, DUN_Y + 4, pz, 1.4, 8, 1.4, 0, 0, 0, tint(t.trim)); addCol(px, pz, 0.9); });
    for (let k = 0; k < 3; k++){
      const px = cx + rr(-w / 2 + 2, w / 2 - 2), pz = rz + rr(-d / 2 + 2, d / 2 - 2);
      if (zoneHit(px, pz, 1)) continue;
      if (D.id === 'catacomb') addB('box', 'stone', px, DUN_Y + 0.45, pz, 1.1, 0.9, 2.3, 0, rr(0, 3), 0, tint(t.trim, -0.2));
      else if (D.id === 'gaol') addB('cyl', 'wood', px, DUN_Y + 0.6, pz, 1.2, 1.2, 1.2, 0, 0, 0, 0x255920);
      else addB('oct', D.id === 'grotto' ? 'ice' : 'stone', px, DUN_Y + 0.5, pz, 0.9, 0.8, 0.9, rr(0, 3), rr(0, 3), 0, D.id === 'grotto' ? 0xa2d8ff : tint(t.wall));
      addCol(px, pz, 0.8);
    }
  });
  const e = D.exit;
  addB('box', 'stone', e.x, DUN_Y + 0.3, e.z + 1.5, 4, 0.6, 2, 0, 0, 0, tint(t.trim)); addB('box', 'stone', e.x, DUN_Y + 0.9, e.z + 2.6, 4, 1.8, 1.6, 0, 0, 0, tint(t.trim));
  [-2.4, 2.4].forEach(o => addB('box', 'stone', e.x + o, DUN_Y + 3, e.z + 1.5, 0.9, 6, 0.9, 0, 0, 0, tint(t.trim)));
  addB('box', 'stone', e.x, DUN_Y + 6.2, e.z + 1.5, 5.8, 0.8, 1.2, 0, 0, 0, tint(t.trim));
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 2.4, 12, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xffd583, transparent: true, opacity: 0.08, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
  shaft.position.set(e.x, DUN_Y + 6, e.z + 1.5); scene.add(shaft); UNDER.push(shaft);
  addCol(e.x, e.z + 2.4, 1.6);
});
DUNGEONS.forEach(D => D.torchOver.forEach(([x, y, z]) => TORCHES.push({ x, y, z, col: D.theme.torch })));

flushBatches(UNDER);

// ---------- grass that follows the player ----------
const GN = 9000;
const grassG = new THREE.ConeGeometry(0.07, 0.6, 3); grassG.translate(0, 0.3, 0);
const grass = new THREE.InstancedMesh(grassG, mat(0xffffff, { metalness: 0, roughness: 1, flatShading: false }), GN);
grass.frustumCulled = false; grass.receiveShadow = true; scene.add(grass);
const GC = [[0x3a9a5e, 0x2e8a6e, 0xe8a0b8, 0x7ac86a], [0x2a8a62, 0x3aa87a, 0xe88ab0, 0x5ab88a], [0xb8d8d0, 0x8ab8c8, 0xe8f4f8, 0xa8c8b8], [0x5aa86a, 0x7ab86a, 0xf0c8d8, 0x3a9a72], [0xd8a860, 0xe88a72, 0xf0c860, 0xc87a9a]];
let grassAt = null;
function regrowGrass(cx, cz){
  grassAt = { x: cx, z: cz };
  const d0 = new THREE.Object3D(), c = new THREE.Color(), R = 70, S = 1.45;
  let i = 0;
  for (let gx = Math.floor((cx - R) / S); gx <= Math.floor((cx + R) / S) && i < GN; gx++) for (let gz = Math.floor((cz - R) / S); gz <= Math.floor((cz + R) / S) && i < GN; gz++){
    const x = (gx + hash(gx, gz)) * S, z = (gz + hash(gz + 7, gx - 3)) * S;
    const dx = x - cx, dz = z - cz; if (dx * dx + dz * dz > R * R) continue;
    const b = biomeAt(x, z), keep = [0.75, 0.9, 0.35, 0.45, 0.35][b];
    if (hash(gx * 1.3, gz * 2.1) > keep) continue;
    const rd = roadNear(x, z).d; if (rd < 2.6) continue;
    if (ARENAS.some(A => Math.hypot(x - A.x, z - A.z) < A.R + 2)) continue;
    const y = H(x, z), s = 0.7 + hash(gx * 3.7, gz) * 0.9;
    if (b === 2 && y > 30) continue;
    const tall = b === 1 ? 1.9 : 1;
    d0.position.set(x, Math.max(y, b === 1 ? WATER_Y - 0.3 : y) - 0.05, z); d0.rotation.set((hash(gx, gz * 3) - 0.5) * 0.6, hash(gz, gx) * 3, (hash(gx * 5, gz) - 0.5) * 0.6); d0.scale.set(s, s * tall * (0.7 + hash(gz * 2, gx) * 0.6), s); d0.updateMatrix();
    grass.setMatrixAt(i, d0.matrix); grass.setColorAt(i++, c.setHex(GC[b][(hash(gx * 9, gz * 4) * 4) | 0]));
  }
  grass.count = i; grass.instanceMatrix.needsUpdate = true; if (grass.instanceColor) grass.instanceColor.needsUpdate = true;
}
function updateGrass(x, z){ if (inDun) return; if (!grassAt || Math.hypot(x - grassAt.x, z - grassAt.z) > 22) regrowGrass(x, z); }

// =====================================================================
//  Regional atmosphere
// =====================================================================
const ATMO = [
  { fog: 0x65c0b4, d: 0.0052, top: 0x044352, low: 0x125950, hs: 0xc7fff2, hg: 0x256b48, hi: 1.25, sun: 0xffd583, si: 1.7, sc: 0xffc553, cloud: 0xc7fff2 },
  { fog: 0x54b172, d: 0.0082, top: 0x125940, low: 0x204e2d, hs: 0xd0ffb7, hg: 0x255928, hi: 1.0, sun: 0xebffac, si: 1.1, sc: 0xdbff88, cloud: 0xc7fff2 },
  { fog: 0x9ee5ff, d: 0.0058, top: 0x145d8e, low: 0x3c879f, hs: 0xc7fff2, hg: 0x447885, hi: 1.1, sun: 0xc7fff2, si: 1.65, sc: 0xffe2ab, cloud: 0xffffff },
  { fog: 0xa975c0, d: 0.0054, top: 0x262068, low: 0x522e68, hs: 0xc7fff2, hg: 0x423160, hi: 1.0, sun: 0xffabb5, si: 1.45, sc: 0xff86b2, cloud: 0xc7fff2 },
  { fog: 0xf5bc4c, d: 0.0052, top: 0x252b59, low: 0x6b373d, hs: 0xffdc97, hg: 0x6b2e36, hi: 1.0, sun: 0xffc75b, si: 1.65, sc: 0xffba33, cloud: 0xffe1a6 },
].map(a => ({ fog: new THREE.Color(a.fog), d: a.d, top: new THREE.Color(a.top), low: new THREE.Color(a.low), hs: new THREE.Color(a.hs), hg: new THREE.Color(a.hg), hi: a.hi, sun: new THREE.Color(a.sun), si: a.si, sc: new THREE.Color(a.sc).multiplyScalar(0.55), cloud: new THREE.Color(a.cloud) }));
const atmo = { fog: new THREE.Color(), d: 0, top: new THREE.Color(), low: new THREE.Color(), hs: new THREE.Color(), hg: new THREE.Color(), hi: 0, sun: new THREE.Color(), si: 0, sc: new THREE.Color(), cloud: new THREE.Color() };
const _at = { fog: new THREE.Color(), top: new THREE.Color(), low: new THREE.Color(), hs: new THREE.Color(), hg: new THREE.Color(), sun: new THREE.Color(), sc: new THREE.Color(), cloud: new THREE.Color() };
let envBake = 0, envBiome = -1;
const DATMO = Object.fromEntries(DUNGEONS.map(D => { const f = new THREE.Color(D.theme.fog); return [D.id, { fog: f, d: 0.042, top: f.clone(), low: f.clone(), hs: new THREE.Color(0x6e9f6a), hg: new THREE.Color(0x142413), hi: 0.5, sun: new THREE.Color(D.theme.torch), si: 0.12, sc: f.clone(), cloud: f.clone() }]; }));
let inDun = null;
function setUnderground(D){
  if (inDun === D) return;
  inDun = D;
  OVER.forEach(m => m.visible = !D); water.visible = !D; grass.visible = !D; crown.visible = !D;
  if (D) chunks.forEach(c => c.mesh.visible = false);
}
function updateAtmosphere(dt, x, z, snap){
  const D = dunAt(x); setUnderground(D);
  const w = D ? null : biomeW(x, z);
  for (const k in _at) _at[k].setRGB(0, 0, 0);
  let d = 0, hi = 0, si = 0;
  (D ? [1] : w).forEach((wt, i) => { if (wt <= 0) return; const A = D ? DATMO[D.id] || DATMO[EXPEDITION_THEMES[D.macro][3]] : ATMO[i]; for (const k in _at){ _at[k].r += A[k].r * wt; _at[k].g += A[k].g * wt; _at[k].b += A[k].b * wt; } d += A.d * wt; hi += A.hi * wt; si += A.si * wt; });
  const frontier = D ? null : frontierAt(x, z);
  if (frontier?.fog){ _at.fog.lerp(_t2.setHex(frontier.fog), frontierBlend(frontier, x, z) * .72); d += .002; }
  const t = snap ? 1 : 1 - Math.exp(-dt * 0.9);
  for (const k in _at) atmo[k].lerp(_at[k], t);
  atmo.d = lerp(atmo.d, d, t); atmo.hi = lerp(atmo.hi, hi, t); atmo.si = lerp(atmo.si, si, t);
  scene.fog.color.copy(atmo.fog); scene.background.copy(atmo.fog); scene.fog.density = atmo.d * [1.25, 1, 0.82][SET.draw];
  const u = sky.material.uniforms; u.hor.value.copy(atmo.fog); u.top.value.copy(atmo.top); u.low.value.copy(atmo.low); u.sunCol.value.copy(atmo.sc); u.cloud.value.copy(atmo.cloud);
  hemi.color.copy(atmo.hs); hemi.groundColor.copy(atmo.hg); hemi.intensity = atmo.hi; sun.color.copy(atmo.sun); sun.intensity = atmo.si;
  carryLight.intensity = lerp(carryLight.intensity, D ? 1.6 : 0, t); carryLight.position.set(P.pos.x, P.pos.y + 2.4, P.pos.z);
  const b = D ? 10 + DUNGEONS.indexOf(D) : biomeAt(x, z);
  envBake -= dt;
  if (snap || (b !== envBiome && envBake <= 0) || envBake < -12){ envBiome = b; envBake = 3; bakeEnv(); }
}
function ambientParticles(c, b){
  const y0 = H(c.x, c.z);
  if (inDun){ if (rnd() < 0.4) spawnP(c.x + rr(-14, 14), y0 + rr(0.5, 5), c.z + rr(-14, 14), rr(-0.1, 0.1), rr(-0.05, 0.1), rr(-0.1, 0.1), rr(4, 7), inDun.id === 'grotto' ? [0.7, 0.85, 1] : [0.45, 0.42, 0.38], 0, 0.2); return; }
  if (b === 2){ for (let i = 0; i < 3; i++) spawnP(c.x + rr(-30, 30), y0 + rr(6, 14), c.z + rr(-30, 30), rr(-0.4, 0.4), rr(-1.6, -0.8), rr(-0.4, 0.4), 8, [0.85, 0.88, 0.95], 0, 0.1); return; }
  if (rnd() > 0.6) return;
  const col = b === 1 ? [0.5, 0.65, 0.3] : b === 3 ? [0.55, 0.5, 0.48] : b === 4 ? (rnd() < 0.5 ? C_GOLD : C_EMBER) : C_EMBER;
  spawnP(c.x + rr(-28, 28), y0 + rr(0, 4), c.z + rr(-28, 28), rr(-0.3, 0.6), b === 1 ? rr(0.05, 0.25) : rr(0.3, 0.9), rr(-0.3, 0.3), rr(3, 6), col, b === 3 ? 0.03 : -0.05, 0.1);
}

// ---------- Bloomveil asset art in the world ----------
// The generated asset images live inside the 3D world: region murals at
// landmarks, monster banners at boss arenas, dungeon art at entrances,
// and the cover mural in town. (Scales with the x8 world transform.)
{
  const artTex = path => {
    const t = new THREE.TextureLoader().load(cinderveilHost.asset(path), undefined, undefined, () => {});
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const artPlane = (path, x, z, w, h, ry, lift = 0) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: artTex(path), transparent: true, opacity: 0.96, side: THREE.DoubleSide, fog: true })
    );
    m.position.set(x, H(x, z) + h / 2 + lift, z);
    m.rotation.y = ry; m.frustumCulled = false;
    scene.add(m); OVER.push(m); return m;
  };
  // Region murals (region-1..6: reach, fen, heights, city, crown, coast)
  artPlane('assets/art/region-1.jpg', 26, 96, 34, 20, -0.5);
  artPlane('assets/art/region-2.jpg', -430, -60, 34, 20, 0.9);
  artPlane('assets/art/region-3.jpg', 430, -80, 34, 20, -0.9);
  artPlane('assets/art/region-4.jpg', 30, 430, 38, 22, Math.PI);
  artPlane('assets/art/region-5.jpg', 28, -430, 38, 22, 0.4);
  artPlane('assets/art/region-6.jpg', -480, 470, 34, 20, 0.8);
  // Monster banners at boss arenas / gates
  artPlane('assets/art/monster-1.jpg', -16, -160, 12, 12, 0.3);
  artPlane('assets/art/monster-9.jpg', 18, -610, 16, 16, -0.3);
  artPlane('assets/art/monster-5.jpg', -455, 540, 12, 12, 0.6);
  artPlane('assets/art/monster-7.jpg', 480, 530, 12, 12, -0.6);
  // Dungeon art at dungeon entrances
  DUNGEONS.forEach((D, i) => artPlane(`assets/art/dungeon-${(i % 6) + 1}.jpg`, D.ent.x + 7, D.ent.z + 4, 13, 9, 0.7));
  // Cover mural in town + world map at the first lantern
  artPlane('assets/cinderveil-cover.jpg', -24, 150, 30, 18, 0.5);
  artPlane('assets/art/bloomveil-openworld-map.jpg', 14, 118, 16, 10, -0.4);
  // Mount / field-creature art along the road
  artPlane('assets/art/creature-1.jpg', 20, 40, 12, 9, -0.6);
  artPlane('assets/art/creature-3.jpg', -22, -260, 14, 10, 0.6);
}

// ---------- Asset gallery at spawn (images clearly in-game) ----------
{
  const artTex2 = path => { const t = new THREE.TextureLoader().load(cinderveilHost.asset(path), undefined, undefined, () => {}); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const mural = (path, x, z, w, h, ry) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: artTex2(path), side: THREE.DoubleSide, fog: true }));
    m.position.set(x, H(x, z) + h / 2 + 1, z); m.rotation.y = ry; m.frustumCulled = false;
    scene.add(m); OVER.push(m);
  };
  // A shrine gallery flanking the starting road: cover, map, monsters, regions
  mural('assets/cinderveil-cover.jpg', -14, 132, 22, 14, 0.65);
  mural('assets/art/bloomveil-openworld-map.jpg', 14, 132, 22, 14, -0.65);
  mural('assets/art/bloomveil-monsters-world.jpg', -16, 108, 20, 14, 0.75);
  mural('assets/art/bloomveil-openworld-regions.jpg', 16, 108, 20, 14, -0.75);
  mural('assets/art/bloomveil-architecture.jpg', -18, 84, 20, 14, 0.8);
  mural('assets/art/bloomveil-flora.jpg', 18, 84, 20, 14, -0.8);
  mural('assets/art/bloomveil-rpg-classes.jpg', -18, 60, 20, 14, 0.8);
  mural('assets/art/bloomveil-legacy-dungeons.jpg', 18, 60, 20, 14, -0.8);
}

// ---------- World objects placed in-game (seeded scatter) ----------
// Stalls, carts, barrels, crates, signposts, fences, fountains, statues,
// banners, campfires, tents, boats, shrines, chests, forges — placed
// along roads and in settlements using the world seed.
{
  const propMats = {
    wood: new THREE.MeshStandardMaterial({ color: 0x8a6a4a, roughness: 0.9 }),
    marble: new THREE.MeshStandardMaterial({ color: 0xe8e2d4, roughness: 0.7 }),
    coral: new THREE.MeshStandardMaterial({ color: 0xe88a72, roughness: 0.8 }),
    teal: new THREE.MeshStandardMaterial({ color: 0x2e8a7e, roughness: 0.8 }),
    gold: new THREE.MeshStandardMaterial({ color: 0xd8b860, roughness: 0.35, metalness: 0.8 }),
    glow: new THREE.MeshStandardMaterial({ color: 0xffd9a0, emissive: 0xff9e5e, emissiveIntensity: 1.6 }),
  };
  const box = (mat, x, y, z, sx, sy, sz, ry = 0) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), mat);
    m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = m.receiveShadow = true;
    scene.add(m); OVER.push(m); return m;
  };
  const cyl = (mat, x, y, z, r, h, ry = 0) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 10), mat);
    m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = m.receiveShadow = true;
    scene.add(m); OVER.push(m); return m;
  };
  const place = (kind, x, z, ry = 0) => {
    const y = H(x, z);
    if (kind === 'stall'){ box(propMats.wood, x, y + 1, z, 3, 2, 2, ry); box(propMats.coral, x, y + 2.5, z, 3.6, 0.25, 2.6, ry); }
    else if (kind === 'cart'){ box(propMats.wood, x, y + 0.9, z, 2.6, 1, 1.6, ry); cyl(propMats.wood, x - 0.9, y + 0.5, z + 0.85, 0.5, 0.18); cyl(propMats.wood, x + 0.9, y + 0.5, z + 0.85, 0.5, 0.18); }
    else if (kind === 'barrel'){ cyl(propMats.wood, x, y + 0.55, z, 0.45, 1.1); }
    else if (kind === 'crate'){ box(propMats.wood, x, y + 0.5, z, 1, 1, 1, ry); }
    else if (kind === 'signpost'){ cyl(propMats.wood, x, y + 1.4, z, 0.09, 2.8); box(propMats.teal, x, y + 2.4, z, 1.5, 0.4, 0.1, ry); }
    else if (kind === 'fence'){ for (let i = -2; i <= 2; i++) box(propMats.wood, x + i * 1.1 * Math.cos(ry), y + 0.6, z - i * 1.1 * Math.sin(ry), 0.16, 1.2, 0.16, ry); box(propMats.wood, x, y + 0.85, z, 5.4, 0.16, 0.12, ry); }
    else if (kind === 'fountain'){ cyl(propMats.marble, x, y + 0.5, z, 2.2, 1); cyl(propMats.teal, x, y + 1.05, z, 1.9, 0.15); cyl(propMats.marble, x, y + 1.6, z, 0.35, 2.2); }
    else if (kind === 'statue'){ box(propMats.marble, x, y + 0.6, z, 1.6, 1.2, 1.6); box(propMats.marble, x, y + 2.6, z, 0.9, 2.9, 0.6, ry); }
    else if (kind === 'banner'){ cyl(propMats.wood, x, y + 2.4, z, 0.08, 4.8); box(propMats.coral, x + 0.55, y + 3.6, z, 1.1, 2.2, 0.08, ry); }
    else if (kind === 'campfire'){ cyl(propMats.coral, x, y + 0.25, z, 0.9, 0.5); const f = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.3, 8), propMats.glow); f.position.set(x, y + 1, z); scene.add(f); OVER.push(f); }
    else if (kind === 'tent'){ const t = new THREE.Mesh(new THREE.ConeGeometry(2.1, 2.4, 4), propMats.teal); t.position.set(x, y + 1.2, z); t.rotation.y = ry + Math.PI / 4; t.castShadow = true; scene.add(t); OVER.push(t); }
    else if (kind === 'boat'){ box(propMats.wood, x, y + 0.6, z, 4.4, 1.1, 1.7, ry); cyl(propMats.wood, x, y + 2.4, z, 0.09, 3.6); box(propMats.marble, x + 0.7, y + 2.6, z, 1.5, 2.2, 0.08, ry); }
    else if (kind === 'shrine'){ box(propMats.marble, x, y + 0.5, z, 1.3, 1, 0.7, ry); box(propMats.gold, x, y + 1.25, z, 0.5, 0.5, 0.5, ry); }
    else if (kind === 'chest'){ box(propMats.wood, x, y + 0.45, z, 1.3, 0.9, 0.9, ry); box(propMats.gold, x, y + 0.95, z, 1.35, 0.22, 0.95, ry); }
    else if (kind === 'forge'){ box(propMats.marble, x, y + 0.8, z, 2.2, 1.6, 1.6, ry); box(propMats.glow, x, y + 1.0, z + 0.85, 1.2, 0.9, 0.15, ry); box(propMats.gold, x + 1.7, y + 0.6, z, 1.1, 0.7, 0.6, ry); }
  };
  // Settlement clusters
  const clusters = [
    [0, 150], [-430, -60], [430, -80], [0, 430], [0, -430], [-480, 470], [500, 470], [-470, -500], [400, -500], [580, -500],
  ];
  const kinds = ['stall', 'cart', 'barrel', 'crate', 'signpost', 'fence', 'fountain', 'statue', 'banner', 'campfire', 'tent', 'shrine', 'chest', 'forge'];
  for (const [cx, cz] of clusters)
    for (let i = 0; i < 16; i++)
      place(kinds[(rnd() * kinds.length) | 0], cx + rr(-34, 34), cz + rr(-34, 34), rr(0, TAU));
  // Roadside scatter along the great road
  for (let z = 640; z > -640; z -= 42){
    const x = pathX(z) + (rnd() < 0.5 ? -1 : 1) * rr(7, 15);
    place(kinds[(rnd() * kinds.length) | 0], x, z + rr(-8, 8), rr(0, TAU));
  }
  place('boat', -505, 520, 0.6); place('boat', -460, 600, -0.4); place('boat', -452, -30, 1.1);
}

// =====================================================================
//  Day / night, weather, waterfalls and stars (Bloomveil landscape pass)
//  Cycle length comes from SYSTEMS.dayNight (24 min by default).
// =====================================================================
const SKYTIME = { t: 0.32, weather: 'clear', wT: 120, wAmt: 0, saveT: 0 };
try { const v = parseFloat(localStorage.getItem('bloomveil.time')); if (v >= 0 && v < 1) SKYTIME.t = v; } catch {}
const WEATHER_BY = { core: ['petal rain'], city: ['petal rain'], fen: ['spore fog'], heights: ['frostbloom snow'], crown: ['pollen storm'] };
const stars = (() => {
  const n = 1400, p = new Float32Array(n * 3);
  for (let i = 0; i < n; i++){ const u = rnd() * 2 - 1, a = rnd() * TAU, r = Math.sqrt(1 - u * u); p[i * 3] = Math.cos(a) * r * 1800; p[i * 3 + 1] = Math.abs(u) * 1800; p[i * 3 + 2] = Math.sin(a) * r * 1800; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const m = new THREE.Points(g, new THREE.PointsMaterial({ size: 2.2, sizeAttenuation: false, color: 0xe8f4ff, transparent: true, opacity: 0, depthWrite: false, fog: false }));
  m.frustumCulled = false; m.renderOrder = -9; scene.add(m); OVER.push(m); return m;
})();
const _night = new THREE.Color(0x0b1830), _dusk = new THREE.Color(0xff9a6a), _moon = new THREE.Color(0x9ab8ff), _wfog = new THREE.Color();
const DAY_SUN = SUN_DIR.clone(), BASE_EXPOSURE = renderer.toneMappingExposure;
function skyState(){
  const t = SKYTIME.t, el = Math.sin((t - 0.25) * TAU);            // sun elevation: noon at t=.5
  const day = sstep(-0.12, 0.18, el), dusk = Math.max(0, 1 - Math.abs(el) / 0.22) * 0.8;
  return { el, day, dusk, night: 1 - day };
}
const baseUpdateAtmosphere = updateAtmosphere;
updateAtmosphere = function(dt, x, z, snap){
  baseUpdateAtmosphere(dt, x, z, snap);
  const cyc = (typeof SYSTEMS !== 'undefined' && SYSTEMS.world?.dayNight?.cycleMinutes) || 24;
  if (mode === 'play') SKYTIME.t = (SKYTIME.t + dt / (cyc * 60)) % 1;
  SKYTIME.saveT -= dt; if (SKYTIME.saveT < 0){ SKYTIME.saveT = 10; try { localStorage.setItem('bloomveil.time', SKYTIME.t.toFixed(4)); } catch {} }
  const D = dunAt(x), S = skyState();
  // sun (or moon) direction sweeps the sky; the sky shader and shadows follow SUN_DIR
  const az = SKYTIME.t * TAU, el = S.el >= -0.05 ? Math.max(S.el, 0.12) : Math.max(-S.el, 0.25);
  SUN_DIR.set(Math.cos(az) * 0.85, el, Math.sin(az) * 0.6 + DAY_SUN.z * 0.3).normalize();
  // weather: rolls every few minutes, shows only in regions that have that kind
  SKYTIME.wT -= dt;
  if (SKYTIME.wT <= 0){ SKYTIME.wT = rr(150, 330); SKYTIME.weather = rnd() < 0.55 ? 'clear' : 'active'; }
  const macro = D ? null : rectAt(x, z).id, kind = SKYTIME.weather === 'active' && macro ? WEATHER_BY[macro]?.[0] || 'clear' : 'clear';
  SKYTIME.kind = kind;
  SKYTIME.wAmt = lerp(SKYTIME.wAmt, kind === 'clear' ? 0 : 1, 1 - Math.exp(-dt * 0.25));
  renderer.toneMappingExposure = BASE_EXPOSURE * (D ? 1 : lerp(0.42, 1, S.day));
  scene.environmentIntensity = D ? 1 : lerp(0.18, 1, S.day);
  if (D) return;
  const lit = lerp(0.28, 1, S.day), w = SKYTIME.wAmt;
  sun.intensity *= lerp(0.22, 1, S.day) * (1 - w * 0.35);
  sun.color.lerp(_moon, S.night * 0.85).lerp(_dusk, S.dusk * 0.45);
  hemi.intensity *= lerp(0.4, 1, S.day);
  const fogC = scene.fog.color;
  fogC.lerp(_night, S.night * 0.85).lerp(_dusk, S.dusk * 0.25);
  if (kind === 'pollen storm') fogC.lerp(_wfog.setHex(0xe8b850), w * 0.45);
  if (kind === 'spore fog') fogC.lerp(_wfog.setHex(0x6ad0a8), w * 0.35);
  scene.background.copy(fogC);
  scene.fog.density *= 1 + w * (kind === 'spore fog' ? 1.3 : kind === 'pollen storm' ? 1.0 : 0.45);
  const u = sky.material.uniforms;
  u.hor.value.copy(fogC); u.sunCol.value.lerp(_moon, S.night * 0.9).multiplyScalar(lerp(0.45, 1, S.day)); u.top.value.lerp(_night, S.night * 0.85); u.low.value.multiplyScalar(lit); u.cloud.value.multiplyScalar(lerp(0.35, 1, S.day)).lerp(_dusk, S.dusk * 0.4);
  stars.material.opacity = S.night * (1 - w * 0.8); stars.position.copy(camera.position);
  // waterfalls: animate, and throw mist when close
  for (const f of FALL_MESH){
    f.m.material.uniforms.t.value += dt;
    if (!f.ice && Math.hypot(f.x - x, f.z - z) < 90 && rnd() < 0.7) spawnP(f.x + rr(-f.w, f.w), f.y + rr(0, 1), f.z + rr(-1.5, 1.5), rr(-0.6, 0.6), rr(0.4, 1.6), rr(-0.6, 0.6), rr(1.2, 2.4), [0.85, 0.95, 1], -0.2, 0.6);
  }
};
const baseAmbientParticles = ambientParticles;
ambientParticles = function(c, b){
  baseAmbientParticles(c, b);
  if (inDun || SKYTIME.wAmt < 0.05) return;
  const w = SKYTIME.wAmt, y0 = H(c.x, c.z), n = Math.round(w * 6);
  for (let i = 0; i < n; i++){
    const x = c.x + rr(-26, 26), z = c.z + rr(-26, 26);
    if (SKYTIME.kind === 'petal rain') spawnP(x, y0 + rr(10, 18), z, rr(-0.6, 0.6), rr(-5, -3.5), rr(-0.6, 0.6), 4, rnd() < 0.5 ? C_PETAL : [0.75, 0.9, 1], 0, 0);
    else if (SKYTIME.kind === 'spore fog') spawnP(x, y0 + rr(0.3, 5), z, rr(-0.2, 0.2), rr(0.05, 0.3), rr(-0.2, 0.2), rr(5, 8), C_SPORE, -0.02, 0.1);
    else if (SKYTIME.kind === 'pollen storm') spawnP(x - 14, y0 + rr(0.5, 9), z, rr(7, 12), rr(-0.3, 0.5), rr(1, 3), rr(2.5, 4), C_POLLEN, 0, 0);
    else if (SKYTIME.kind === 'frostbloom snow') spawnP(x, y0 + rr(8, 16), z, rr(-0.8, 0.8), rr(-2.2, -1.2), rr(-0.8, 0.8), 7, [0.92, 0.95, 1], 0, 0.1);
  }
};
