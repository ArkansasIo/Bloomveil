export const SAVE_SLOTS_KEY = 'cinderveil.slots.v1';
export const SAVE_SLOT_COUNT = 5;
export const LEVEL_CAP = 100;
export const ATTRIBUTE_CAP = 60;

export function levelCost(level) {
  if (level >= LEVEL_CAP) return Infinity;
  const early = Math.min(level, 20), later = Math.max(0, level - 20);
  return Math.round(140 * 1.11 ** (early - 1) + later * 145 + later ** 2 * 12);
}

export function createSaveBook(storage, stored, legacy) {
  const slots = Array.from({ length: SAVE_SLOT_COUNT }, (_, index) =>
    stored?.slots?.[index] ?? (stored == null && index === 0 ? legacy ?? null : null));
  let state = {
    active: slots[stored?.active] ? stored.active : slots.findIndex(Boolean),
    slots,
  };
  let pending = Promise.resolve();

  function enqueue(update) {
    const result = pending.then(async () => {
      if (!storage) return false;
      const next = update(state);
      if (!next) return false;
      await storage.set(SAVE_SLOTS_KEY, next);
      state = next;
      return true;
    });
    pending = result.catch(() => {});
    return result;
  }

  return {
    get active() { return state.active; },
    list: () => state.slots.slice(),
    read: index => state.slots[index] ?? null,
    put(index, value) {
      if (!Number.isInteger(index) || index < 0 || index >= SAVE_SLOT_COUNT) return Promise.resolve(false);
      const snapshot = JSON.parse(JSON.stringify(value));
      return enqueue(current => {
        const next = current.slots.slice();
        next[index] = snapshot;
        return { active: index, slots: next };
      });
    },
    select(index) {
      return enqueue(current => current.slots[index] ? { ...current, active: index } : null);
    },
  };
}

export const TALENT_BRANCHES = [
  { id: 'bulwark', name: 'Bulwark', talents: [
    ['ironheart', 'Ironheart', '+8% maximum health per rank', 'health', .08],
    ['steadyguard', 'Steady Guard', '+10% guard stability per rank', 'guard', .10],
    ['stoneblood', 'Stoneblood', '+5 percentage points of absorption per rank', 'absorb', .05],
  ] },
  { id: 'vanguard', name: 'Vanguard', talents: [
    ['armsmaster', 'Armsmaster', '+6% physical attack per rank', 'attack', .06],
    ['breaker', 'Breaker', '+12% impact on heavy attacks per rank', 'heavyPoise', .12],
    ['deepstrikes', 'Deep Strikes', '+10% heavy attack damage per rank', 'heavyAttack', .10],
  ] },
  { id: 'blade', name: 'Blade Dancer', talents: [
    ['secondwind', 'Second Wind', '+10% stamina recovery per rank', 'stamina', .10],
    ['lightstep', 'Light Step', 'Rolls cost 10% less stamina per rank', 'roll', .10],
    ['keenedge', 'Keen Edge', 'Critical hits require one less on the d20 per rank', 'critical', 1],
  ] },
  { id: 'huntsman', name: 'Wayfarer', talents: [
    ['treasureeye', 'Treasure Eye', '+12 item discovery per rank', 'discovery', 12],
    ['sureflight', 'Sure Flight', '+8% projectile damage per rank', 'projectile', .08],
    ['embersense', 'Embersense', '+8% embers from enemies per rank', 'embers', .08],
  ] },
  { id: 'arcanist', name: 'Arcanist', talents: [
    ['kindle', 'Kindle', '+10% elemental attack per rank', 'elemental', .10],
    ['clearcasting', 'Clear Casting', 'Ranged attacks spend 8% less stamina per rank', 'casting', .08],
    ['spellstrike', 'Spellstrike', '+12% elemental attack per rank', 'elemental', .12],
  ] },
  { id: 'warden', name: 'Warden', talents: [
    ['healinghand', 'Healing Hand', '+10% flask healing per rank', 'healing', .10],
    ['cleanse', 'Cleanse', '+8% rot and frost resistance per rank', 'resistance', .08],
    ['lastinglight', 'Lasting Light', 'Regenerate 2 HP per second per rank', 'regeneration', 2],
  ] },
];

export const KEYSTONES = {
  bulwark: { id: 'iron_oath', name: 'Iron Oath', description: '+12% absorption. Physical attack −10%.', bonuses: { absorb: .12, attack: -.10 } },
  vanguard: { id: 'unbroken_force', name: 'Unbroken Force', description: '+25% heavy damage. Heavy attacks cost 20% more stamina.', bonuses: { heavyAttack: .25, heavyCost: .20 } },
  blade: { id: 'knife_edge', name: 'Knife Edge', description: 'Critical threshold −2. Maximum health −10%.', bonuses: { critical: 2, health: -.10 } },
  huntsman: { id: 'far_horizon', name: 'Far Horizon', description: '+25% ranged damage. −10 poise.', bonuses: { projectile: .25, poise: -10 } },
  arcanist: { id: 'living_ember', name: 'Living Ember', description: '+25% elemental power. Physical attack −12%.', bonuses: { elemental: .25, attack: -.12 } },
  warden: { id: 'vow_of_mercy', name: 'Vow of Mercy', description: '+7 HP regenerated per second. Take 8% more damage.', bonuses: { regeneration: 7, damageTaken: .08 } },
};
export const talentNodes = branch => [...branch.talents, [KEYSTONES[branch.id].id, KEYSTONES[branch.id].name, KEYSTONES[branch.id].description]];
export const talentRankCap = index => index === 3 ? 1 : 3;

export function talentEffects(ranks = {}) {
  const stats = {};
  for (const { talents } of TALENT_BRANCHES) {
    for (const [id, , , stat, amount] of talents) {
      const rank = Math.min(3, Math.max(0, Number(ranks[id]) || 0));
      stats[stat] = (stats[stat] || 0) + rank * amount;
    }
  }
  for (const key of Object.values(KEYSTONES)) {
    if (!ranks[key.id]) continue;
    for (const [stat, amount] of Object.entries(key.bonuses)) stats[stat] = (stats[stat] || 0) + amount;
  }
  return stats;
}

export function talentPoints(level, startingLevel, ranks = {}) {
  const spent = TALENT_BRANCHES.flatMap(branch => branch.talents)
    .reduce((sum, [id]) => sum + Math.min(3, Math.max(0, Number(ranks[id]) || 0)), 0);
  const keystones = Object.values(KEYSTONES).filter(key => ranks[key.id] > 0).length;
  const earned = 1 + Math.floor(Math.max(0, level - startingLevel) / 2);
  return Math.max(0, earned - spent - keystones);
}

export function talentLock(branch, index, specialization, level, startingLevel, ranks) {
  const nodes = talentNodes(branch), [id] = nodes[index];
  if ((ranks[id] || 0) >= talentRankCap(index)) return 'Rank mastered';
  if (index === 0 && branch.id !== specialization && !ranks[id]) {
    const i = TALENT_BRANCHES.indexOf(branch), n = TALENT_BRANCHES.length;
    const neighbors = [TALENT_BRANCHES[(i - 1 + n) % n], TALENT_BRANCHES[(i + 1) % n]];
    if (!neighbors.some(adjacent => ranks[adjacent.talents[0][0]] > 0)) {
      return 'Connect from ' + neighbors.map(adjacent => adjacent.name).join(' or ');
    }
  }
  if (index > 0 && (ranks[nodes[index - 1][0]] || 0) < index) {
    return `Requires ${nodes[index - 1][1]} rank ${index}`;
  }
  if (index === 3 && level < 30) return 'Requires level 30';
  if (!talentPoints(level, startingLevel, ranks)) return level >= LEVEL_CAP ? 'No points available' : 'Earn a point every two levels';
  return '';
}

const regions = {
  core: ['The Reach', ['Pilgrim Crypt', 'Broken Reliquary', 'Scorched Cloister', 'Wayfarer Vault', 'Cold Lantern Cellar', 'Warden’s Ossuary', 'Ashbound Chapel', 'Cinder Mine']],
  fen: ['Mirewater', ['Bogroot Burrow', 'Rotwater Shrine', 'Moonkennel', 'Reed King’s Tomb', 'Hag’s Weir', 'Drowned Bellhouse', 'Stillwater Passage']],
  heights: ['Frostmantle', ['Icebell Cavern', 'Hailstone Keep', 'Shivering Halls', 'Glassroot Hollow', 'Last Watch Tomb', 'Frostvein Mine', 'Wolfwind Sanctuary']],
  city: ['Orl', ['Copper Court', 'Ivory Archive', 'Midnight Aqueduct', 'Weeping Gallery', 'Mourner’s Theater', 'Hollow Mint', 'Broken Tribunal']],
  crown: ['Crownlands', ['Sundered Hold', 'Emberglass Foundry', 'Crownroot Tomb', 'Ashen Observatory', 'Furnace of Vows', 'Gilded Sepulcher', 'Cinder Throne Vault']],
};
const modes = {
  raid: ['Conclave of Embers', 'Court of the Drowned', 'Siege of the White Vigil', 'The Broken Crown'],
  tower: ['Belltower of Ash', 'Frostspire', 'Orlish Watchtower', 'Crownfire Spire'],
  trial: ['Pilgrim’s Gauntlet', 'The Fen Hunt', 'Trial of the White Flame', 'The Last Ember'],
};
const abilityRooms = ['core', 'fen', 'heights', 'crown'];
export const EXPEDITION_TYPES = ['dungeon', 'raid', 'tower', 'trial'];
export const EXPEDITIONS = [
  ...Object.entries(regions).flatMap(([macro, [, names]], tier) => names.map((name, index) => ({
    id: `depth-${macro}-${index + 1}`, name, type: 'dungeon', macro, tier, variant: index,
    stages: 2 + (index % 3), level: 1 + tier * 5 + index * 2,
  }))),
  ...Object.entries(modes).flatMap(([type, names], mode) => names.map((name, index) => ({
    id: `${type}-${index + 1}`, name, type, macro: abilityRooms[index], tier: index + 1, variant: index + mode,
    stages: type === 'raid' ? 3 + index % 2 : type === 'tower' ? 4 + index : 2 + index % 2,
    level: 7 + index * 7, time: type === 'trial' ? 105 + index * 25 : 0,
  }))),
];

export const EXPEDITION_RULES = {
  dungeon: 'Clear the chambers to reach the guardian.',
  raid: 'Survive multi-enemy waves with up to three ember spirits.',
  tower: 'Clear each floor before ascending to the next.',
  trial: 'Clear all waves before the timer runs out.',
};
