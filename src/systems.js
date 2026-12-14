'use strict';
// =====================================================================
//  Bloomveil — missing feature systems (added on top of the exact base)
//  Mount, crafting, spirit summons, Bloom Arts, map markers/fragments,
//  day-night + weather, NG+, photo mode, accessibility.
// =====================================================================
const SYSTEMS = {
  mount: {
    name: 'Spectral Pearl Stag', summonItem: 'stag_whistle',
    speed: 22, sprintSpeed: 34, stamina: 100, doubleJump: true,
    controls: { keyboard: 'H', ps5: 'Triangle (hold) / L3 sprint', xbox: 'Y (hold) / LS sprint', touch: 'STAG button' },
    rules: ['Cannot summon in dungeons/arenas', 'Dismount on heavy hit', 'Mounted light/heavy attacks', 'Fall damage reduced while mounted'],
  },
  crafting: {
    stations: ['Bloom Lantern', 'Field kit'],
    recipes: [
      ['spore_flask_plus', 'Spore Flask+', { crystal_seed: 1, pollen_pouch: 2 }],
      ['petal_bomb', 'Petal Bomb', { moonpetal: 2, spore_vial: 1 }],
      ['coral_arrow', 'Coral Arrow x10', { coral_shard: 1, thorn_bundle: 1 }],
      ['frostbloom_pot', 'Frostbloom Pot', { frostbloom_crystal: 1, lily_essence: 1 }],
      ['golden_resin_coat', 'Golden Resin Coat', { golden_resin: 1, pollen_pouch: 1 }],
      ['orchid_elixir', 'Orchid Elixir', { orchid_heart: 1, pearl_orb: 1 }],
    ],
  },
  spiritSummons: [
    ['moss_sentinel_ashes', 'Moss Sentinel Ashes', 40],
    ['coral_stag_ashes', 'Coral Stag Ashes', 55],
    ['spore_sprite_ashes', 'Spore Sprite Ashes', 25],
    ['reef_crab_ashes', 'Reef-Crab Ashes', 60],
    ['orchid_warden_ashes', 'Orchid Warden Ashes', 90],
  ], // [id, name, FP cost]; summon near rebirth monuments / boss arenas
  bloomArts: [ // weapon skills, infusable at lanterns
    ['petal_dance', 'Petal Dance', 14], ['spore_nova', 'Spore Nova', 22],
    ['moonpetal_arc', 'Moonpetal Arc', 12], ['coral_slam', 'Coral Slam', 18],
    ['frostbloom_bloom', 'Frostbloom Bloom', 20], ['pollen_dash', 'Pollen Dash', 8],
    ['thorn_lash', 'Thorn Lash', 10], ['pearl_guard', 'Pearl Guard', 6],
  ],
  map: {
    fragments: ['reach', 'fen', 'heights', 'city', 'crown', 'saltveil', 'starfall', 'glassfire', 'moonroot', 'sable'],
    markers: ['lantern', 'boss', 'dungeon', 'merchant', 'treasure', 'custom'],
    guidance: 'Lantern wisps point toward the next main objective',
  },
  world: {
    dayNight: { cycleMinutes: 24, nightFoes: 'Spore cultists and moonpetal wraiths roam at night', passTimeAtLantern: true },
    weather: ['clear', 'petal rain', 'spore fog', 'frostbloom snow', 'pollen storm'],
  },
  progression: {
    newGamePlus: { tiers: 'NG+ to NG+7', scaling: '+18% enemy HP/damage per tier', keep: 'level, gear, talents, map' },
    greatBlooms: ['Bloom of the Reach', 'Bloom of the Fen', 'Bloom of the Heights', 'Bloom of the City', 'Bloom of the Crown'],
    endings: ['Bloom Restored', 'Moonpetal Eclipse', 'Eternal Garden'],
  },
  modes: {
    photo: { pauseWorld: true, controls: 'orbit / zoom / tilt, hide UI, filters' },
    accessibility: ['FX intensity', 'camera shake slider', 'hold/toggle sprint & guard', 'colorblind ailment icons', 'subtitle size', 'auto lock-on assist'],
  },
  online: { // design stubs; single-player first
    cooperatorSummons: 'Bloom signs at lanterns', invasions: 'Thorn invaders in open world', messages: 'Petal messages left by other gardeners',
  },
};
window.BLOOMVEIL_SYSTEMS = SYSTEMS;

// ---------- Professions (WoW-style) ----------
SYSTEMS.professions = {
  maxPrimary: 2, skillCap: 300, ranks: ['Apprentice','Journeyman','Expert','Artisan','Master','Grand Master'],
  gathering: [
    ['herbalism','Herbalism','Gather orchids, moonpetals, lily essence'],
    ['mining','Mining','Mine crystal, pearl ore, frostbloom veins'],
    ['skinning','Skinning','Skin coral hides, shells, thorn leather'],
  ],
  crafting: [
    ['blacksmithing','Blacksmithing','Forge leaf-blades, plate, shields'],
    ['alchemy','Alchemy','Brew flasks, elixirs, coats, bombs'],
    ['enchanting','Enchanting','Enchant gear with spore/pollen runes'],
    ['tailoring','Tailoring','Weave moss cloaks, robes, bags'],
    ['leatherworking','Leatherworking','Craft shell armor, thorn gear'],
    ['engineering','Engineering','Crystal gadgets, stag upgrades, bombs'],
    ['jewelcrafting','Jewelcrafting','Cut pearls, rings, talismans'],
  ],
  secondary: [
    ['cooking','Cooking','Meals with stat buffs'],
    ['fishing','Fishing','Reef fish, pearl clams, rare catches'],
    ['first_aid','First Aid','Petal bandages, antidotes'],
  ],
  rules: ['Trainers in Emberhold/cities teach ranks','Skill-ups from gathering/crafting (orange/yellow/green/grey recipes)',
          'Profession perks at Master rank','Daily cooldown crafts','Profession quests + titles'],
};

// ---------- Online / Offline modes ----------
SYSTEMS.modes.onlineOffline = {
  offline: 'Full single-player: world, story, professions, seed worlds. Saves local. Works with no connection (service worker cache).',
  online: 'Co-op bloom signs at lanterns, thorn invasions, petal messages, shared seeds, leaderboards. Falls back to offline automatically if connection drops.',
  select: 'Title screen: Play Offline / Play Online toggle; remembered between sessions.',
};
if ('serviceWorker' in navigator) {
  addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
window.BLOOMVEIL_ONLINE = () => navigator.onLine && localStorage.getItem('bloomveil.mode') !== 'offline';

// ---------- Remaining content pack ----------
SYSTEMS.remainingContent = {
  legacyDungeons: ['Catacombs of the Unlit','Sunken Cistern','Hollowfrost Grotto','Gaol of Orl','Orchid Crown Spires','Rootheart Depths'],
  greatEnemies: ['Orchid Bloom Warden','Saltveil Warden','Starfall Warden','Glassfire Warden','Thornmother','Pearl Moon Knight','Sable Dune Serpent','Frostbloom Elk King'],
  npcs: ['Lantern Keeper','Petal Merchant','Root Smith','Spore Alchemist','Moon Cartographer','Thorn Exile','Bloom Oracle','Stag Keeper'],
  spells: ['Petal Barrage','Spore Cloud','Root Snare','Moonlight Spear','Coral Ward','Bloom Heal','Thorn Lash','Pollen Nova','Frostbloom Shards','Pearl Beam'],
  endings: ['Bloom Restored','Thorn Ascendant','Pearl Moon Eternal'],
  sideQuests: ['Lost Lanterns (10)','Profession mastery quests','Map fragment hunt','Spirit ash collection','Great Bloom collection','Settlement rebuilding'],
  newGamePlus: 'NG+ to NG+7 scaling, remixed foes, +1 talisman pouch at NG+2',
};
