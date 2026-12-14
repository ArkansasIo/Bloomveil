export const AILMENTS = {
  poison: { name: 'Poison', color: '#91bf62', duration: 24, dot: .006, desc: 'Slowly drains health.' },
  rot: { name: 'Rot', color: '#d48b56', duration: 12, dot: .016, desc: 'Rapidly drains health.' },
  bleed: { name: 'Hemorrhage', color: '#ed6778', duration: 0, burst: .15, desc: 'Immediately takes a portion of maximum health.' },
  frost: { name: 'Frostbite', color: '#9fd0f0', duration: 12, burst: .10, desc: 'Deals burst damage, increases damage taken, and slows stamina recovery.' },
  sleep: { name: 'Sleep', color: '#b6a5ee', duration: 3, desc: 'Prevents actions until the timer expires or a hit wakes you.' },
  madness: { name: 'Madness', color: '#ffcb66', duration: 2, burst: .08, desc: 'Deals burst damage, drains stamina, and interrupts actions.' },
  blight: { name: 'Death Blight', color: '#c990cc', duration: 0, burst: 1, desc: 'Fatal when buildup fills. Major foes are immune.' },
};

export const BUFFS = {
  vow: { name: 'Lantern Vow', group: 'aura', seconds: 45, icon: 'talisman', color: '#f5cf86', desc: '+12% damage dealt and 8% less damage taken.' },
  guard: { name: 'Iron Ward', group: 'body', seconds: 40, icon: 'shield', color: '#bcc9db', desc: '20% less incoming damage.' },
  vigor: { name: 'Green Resolve', group: 'body', seconds: 40, icon: 'moss', color: '#92c78c', desc: '+35% stamina recovery.' },
  mend: { name: 'Ember Renewal', group: 'renewal', seconds: 25, icon: 'flask', color: '#f0a86c', desc: 'Restores 1% maximum health each second.' },
  warmth: { name: 'Warmth', group: 'ward', seconds: 60, icon: 'vial', color: '#e98651', desc: 'Prevents frost buildup.' },
};

export const EFFECT_TOOLS = {
  lantern_vow: { buff: 'vow' },
  iron_ward: { buff: 'guard' },
  green_resolve: { buff: 'vigor' },
  ember_renewal: { buff: 'mend' },
  draught: { buff: 'warmth', cure: ['frost'] },
  salve: { cure: ['rot', 'poison'] },
  blood_salt: { cure: ['bleed'] },
  clearwake: { cure: ['sleep', 'madness'] },
  grave_salt: { cure: ['blight'] },
  blood_oil: { coat: 'bleed' },
  venom_oil: { coat: 'poison' },
  dusk_oil: { coat: 'sleep' },
  frenzy_oil: { coat: 'madness' },
};

export function createConditions() {
  return { ailments: {}, buffs: {} };
}

export function applyBuff(state, id) {
  const buff = BUFFS[id];
  for (const key of Object.keys(state.buffs)) {
    if (BUFFS[key]?.group === buff.group) delete state.buffs[key];
  }
  state.buffs[id] = buff.seconds;
}

export function clearAilments(state, ids = Object.keys(AILMENTS)) {
  for (const id of ids) delete state.ailments[id];
}

export function addBuildup(state, id, amount, durationScale = 1) {
  const def = AILMENTS[id];
  if (!def || amount <= 0 || (id === 'frost' && state.buffs.warmth > 0)) return false;
  const entry = state.ailments[id] ||= { buildup: 0, duration: 0, delay: 0 };
  if (entry.duration > 0 || entry.delay > 2) return false;
  entry.delay = 2;
  entry.buildup = Math.min(100, entry.buildup + amount);
  if (entry.buildup < 100) return false;
  entry.buildup = 0;
  entry.duration = def.duration * durationScale;
  entry.delay = 2.8;
  return true;
}

export function tickConditions(state, dt) {
  let dot = 0;
  for (const [id, entry] of Object.entries(state.ailments)) {
    dot += (AILMENTS[id]?.dot || 0) * Math.min(entry.duration, dt);
    entry.duration = Math.max(0, entry.duration - dt);
    if (entry.delay > 0) entry.delay = Math.max(0, entry.delay - dt);
    else entry.buildup = Math.max(0, entry.buildup - 7 * dt);
    if (!entry.duration && !entry.buildup && !entry.delay) delete state.ailments[id];
  }
  for (const id of Object.keys(state.buffs)) {
    state.buffs[id] -= dt;
    if (state.buffs[id] <= 0) delete state.buffs[id];
  }
  return dot;
}
