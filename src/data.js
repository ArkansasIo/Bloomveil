'use strict';
// =====================================================================
//  Cinderveil — static game data: items, foes, lore, tutorials, settings
// =====================================================================

// ---------- SVG icons (48x48 viewBox) ----------
const ICON = {
  sword: c => `<path d="M40 8 L16 32" stroke="${c}" stroke-width="5"/><path d="M40 8 l-4 0 l4 4z" fill="${c}"/><path d="M11 27 L21 37" stroke="#c99123" stroke-width="3"/><path d="M14 34 L7 41" stroke="#2b7c24" stroke-width="3.5"/>`,
  dagger: c => `<path d="M38 10 L22 26" stroke="${c}" stroke-width="5"/><path d="M38 10 l-3 0 l3 3z" fill="${c}"/><path d="M17 21 L27 31" stroke="#c99123" stroke-width="3"/><path d="M20 28 L11 37" stroke="#2b7c24" stroke-width="3.5"/>`,
  curved: c => `<path d="M42 6 C38 20 28 28 16 32" stroke="${c}" stroke-width="5" fill="none"/><path d="M11 27 L21 37" stroke="#c99123" stroke-width="3"/><path d="M14 34 L7 41" stroke="#2b7c24" stroke-width="3.5"/>`,
  greatsword: c => `<path d="M42 6 L17 31" stroke="${c}" stroke-width="8"/><path d="M9 25 L23 39" stroke="#a5761a" stroke-width="3.5"/><path d="M14 34 L6 42" stroke="#286b22" stroke-width="4"/>`,
  axe: c => `<path d="M10 42 L33 10" stroke="#268e1d" stroke-width="3.5"/><path d="M27 7 C38 4 46 14 42 24 L34 18 L30 15 Z" fill="${c}"/>`,
  greataxe: c => `<path d="M8 44 L36 8" stroke="#1b7c12" stroke-width="4"/><path d="M28 4 C42 0 48 14 42 24 L35 16 Z" fill="${c}"/><path d="M30 8 C20 6 18 18 24 22 L31 14 Z" fill="${c}" opacity=".8"/>`,
  hammer: c => `<path d="M9 43 L29 20" stroke="#286b22" stroke-width="4"/><rect x="22" y="4" width="22" height="16" transform="rotate(41 33 12)" fill="${c}"/>`,
  mace: c => `<path d="M10 42 L28 20" stroke="#286b22" stroke-width="4"/><circle cx="32" cy="15" r="9" fill="${c}"/><path d="M32 3 V7 M44 15 H40 M32 27 V23 M20 15 H24 M40 7 L37 10 M40 23 L37 20" stroke="${c}" stroke-width="3"/>`,
  spear: c => `<path d="M6 44 L38 10" stroke="#268e1d" stroke-width="3"/><path d="M44 4 L33 9 L39 15 Z" fill="${c}"/><path d="M34 14 L30 10" stroke="#c99123" stroke-width="3"/>`,
  halberd: c => `<path d="M6 44 L38 10" stroke="#1b7c12" stroke-width="3"/><path d="M44 4 L36 8 L40 12 Z" fill="${c}"/><path d="M33 13 C40 16 41 25 36 30 L30 22 Z" fill="${c}"/>`,
  shield: c => `<path d="M24 5 L40 10 L38 27 C36 35 30 40 24 43 C18 40 12 35 10 27 L8 10 Z" fill="${c}" stroke="#c99123" stroke-width="1.6"/><path d="M24 9 V39 M12 18 H36" stroke="#c99123" stroke-width="1" opacity=".6"/>`,
  buckler: c => `<circle cx="24" cy="24" r="17" fill="${c}" stroke="#c99123" stroke-width="1.6"/><circle cx="24" cy="24" r="5" fill="#c99123"/>`,
  kite: c => `<path d="M24 3 L39 12 L24 45 L9 12 Z" fill="${c}" stroke="#c99123" stroke-width="1.6"/><path d="M24 7 V40" stroke="#c99123" stroke-width="1" opacity=".6"/>`,
  tower: c => `<rect x="11" y="4" width="26" height="40" rx="3" fill="${c}" stroke="#c99123" stroke-width="1.6"/><path d="M15 12 H33 M15 24 H33 M15 36 H33" stroke="#c99123" stroke-width="1" opacity=".6"/>`,
  helm: c => `<path d="M11 32 C10 13 38 13 37 32 L37 39 L11 39 Z" fill="${c}"/><path d="M15 27 H33" stroke="#0b1b09" stroke-width="2.5"/><path d="M24 10 V4" stroke="#c99123" stroke-width="2.5"/>`,
  chest: c => `<path d="M14 8 L34 8 L42 17 L37 22 L35 41 L13 41 L11 22 L6 17 Z" fill="${c}"/><path d="M18 14 L30 14 L28 26 L20 26 Z" fill="#c99123" opacity=".7"/>`,
  arms: c => `<path d="M17 5 H31 V24 L37 30 V42 H17 Z" fill="${c}"/><path d="M17 22 H31" stroke="#c99123" stroke-width="2"/>`,
  legs: c => `<path d="M13 5 H35 L33 25 L35 43 H27 L25 24 L23 24 L21 43 H13 L15 25 Z" fill="${c}"/>`,
  talisman: c => `<circle cx="24" cy="26" r="13" fill="none" stroke="${c}" stroke-width="3"/><path d="M24 17 L31 26 L24 35 L17 26 Z" fill="${c}"/><path d="M24 4 V13" stroke="#c99123" stroke-width="1.5"/>`,
  flask: c => `<path d="M18 4h12v7l8 11v13a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6V22l8-11z" fill="#59020c" stroke="#f3b233" stroke-width="1.4"/><path d="M11 26h26v9a5 5 0 0 1-5 5H16a5 5 0 0 1-5-5z" fill="${c}"/>`,
  pot: c => `<path d="M17 9 H31 L29 15 C38 19 40 26 38 32 C36 39 30 42 24 42 C18 42 12 39 10 32 C8 26 10 19 19 15 Z" fill="${c}"/><path d="M19 9 C22 3 27 3 29 9" stroke="#ffa800" stroke-width="2" fill="none"/>`,
  grease: c => `<rect x="12" y="14" width="24" height="28" rx="4" fill="${c}"/><rect x="10" y="8" width="28" height="7" fill="#2b7c24"/><path d="M17 24 H31 M17 31 H27" stroke="#0a7c00" stroke-width="2"/>`,
  moss: c => `<circle cx="18" cy="28" r="9" fill="${c}"/><circle cx="30" cy="26" r="10" fill="${c}" opacity=".85"/><circle cx="24" cy="18" r="8" fill="${c}" opacity=".7"/>`,
  shard: c => `<path d="M24 4 L34 22 L24 44 L14 22 Z" fill="${c}"/><path d="M24 4 L28 22 L24 44" fill="#ffeca3" opacity=".45"/>`,
  ember: c => `<path d="M24 4 L42 24 L24 44 L6 24 Z" fill="${c}"/><path d="M24 4 L31 24 L24 44 L17 24 Z" fill="#ffd179" opacity=".62"/>`,
  jar: c => `<path d="M15 12 H33 V16 C38 18 39 24 38 32 C37 40 32 43 24 43 C16 43 11 40 10 32 C9 24 10 18 15 16 Z" fill="${c}"/><rect x="14" y="6" width="20" height="7" fill="#2b7c24"/>`,
  vial: c => `<path d="M20 4 H28 V16 L36 36 C37 41 33 44 29 44 H19 C15 44 11 41 12 36 L20 16 Z" fill="${c}" stroke="#f3b233" stroke-width="1.2"/><path d="M17 30 H31" stroke="#fff" stroke-width="1" opacity=".4"/>`,
  stone: c => `<path d="M10 30 L16 12 L32 8 L40 22 L34 40 L16 40 Z" fill="${c}"/><path d="M16 12 L24 24 L32 8 M24 24 L34 40 M24 24 L10 30" stroke="#fff" stroke-width="1" opacity=".35"/>`,
  seed: c => `<ellipse cx="24" cy="25" rx="11" ry="16" fill="${c}"/><path d="M24 12 C20 22 20 30 24 40" stroke="#0b8e00" stroke-width="2" fill="none"/>`,
  note: c => `<path d="M11 8 H35 V40 H11 Z" fill="${c}"/><path d="M15 15 H31 M15 21 H31 M15 27 H27 M15 33 H29" stroke="#2b7c24" stroke-width="1.6"/>`,
  frag: c => `<path d="M8 10 L22 6 L26 12 L40 8 L38 22 L42 30 L36 40 L20 42 L16 36 L6 38 L10 24 Z" fill="${c}"/><path d="M14 18 L22 22 L30 16 M18 30 L28 32" stroke="#2b7c24" stroke-width="1.6" fill="none"/>`,
  // menu tiles
  equip: c => `<path d="M38 6 L14 30" stroke="${c}" stroke-width="4"/><path d="M9 25 L19 35" stroke="${c}" stroke-width="3"/><path d="M28 22 L42 26 L40 36 C38 41 34 43 32 44 C29 43 25 41 24 36 L22 26 Z" fill="${c}" opacity=".7"/>`,
  pouch: c => `<path d="M13 17 H35 L39 41 H9 Z" fill="${c}" opacity=".8"/><path d="M16 17 C16 9 32 9 32 17" stroke="${c}" stroke-width="2.5" fill="none"/><path d="M13 22 H35" stroke="#0b1b09" stroke-width="2"/>`,
  status: c => `<circle cx="24" cy="12" r="6" fill="${c}"/><path d="M13 44 L15 24 C17 20 31 20 33 24 L35 44" fill="${c}" opacity=".8"/>`,
  map: c => `<path d="M6 12 L17 8 L31 13 L42 9 V37 L31 41 L17 36 L6 40 Z" fill="none" stroke="${c}" stroke-width="2.5"/><path d="M17 8 V36 M31 13 V41" stroke="${c}" stroke-width="1.6"/><circle cx="24" cy="24" r="2.5" fill="${c}"/>`,
  book: c => `<path d="M8 10 C16 8 21 10 24 13 C27 10 32 8 40 10 V38 C32 36 27 38 24 41 C21 38 16 36 8 38 Z" fill="none" stroke="${c}" stroke-width="2.5"/><path d="M24 13 V41" stroke="${c}" stroke-width="2"/>`,
  skull: c => `<path d="M24 6 C14 6 9 13 9 21 C9 27 12 30 15 32 V39 H33 V32 C36 30 39 27 39 21 C39 13 34 6 24 6 Z" fill="${c}"/><circle cx="18" cy="22" r="4" fill="#0b1b09"/><circle cx="30" cy="22" r="4" fill="#0b1b09"/><path d="M20 39 V34 M24 39 V34 M28 39 V34" stroke="#0b1b09" stroke-width="1.6"/>`,
  keys: c => `<rect x="5" y="14" width="38" height="22" rx="3" fill="none" stroke="${c}" stroke-width="2.5"/><path d="M11 21 h4 M19 21 h4 M27 21 h4 M35 21 h2 M14 29 H34" stroke="${c}" stroke-width="2.5"/>`,
  gear: c => `<circle cx="24" cy="24" r="12" fill="none" stroke="${c}" stroke-width="6" stroke-dasharray="4.4 3.4"/><circle cx="24" cy="24" r="6" fill="none" stroke="${c}" stroke-width="2.5"/>`,
  none: c => `<path d="M14 14 L34 34 M34 14 L14 34" stroke="${c}" stroke-width="3"/>`,
};
function icon(name, tint = '#f3b233', size = 40){
  const symbol = ICON[name] || (name === 'party' ? ICON.talisman : ICON.none);
  const fallback = `<svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true" fill="none" stroke-linecap="square">${symbol(tint)}</svg>`;
  return cinderveilHost.art.icon(name, size, tint, fallback);
}
const hexCss = n => '#' + n.toString(16).padStart(6, '0');

// ---------- weapon classes: move set per class ----------
const WCLASS = {
  dagger: { name: 'Dagger', poses: ['slashR', 'slashL', 'thrust'], icon: 'dagger' },
  sword: { name: 'Straight Sword', poses: ['slashR', 'slashL', 'thrust'], icon: 'sword' },
  curved: { name: 'Curved Sword', poses: ['slashR', 'slashL', 'slashR'], icon: 'curved' },
  greatsword: { name: 'Greatsword', poses: ['slashR', 'slashL', 'overhead'], icon: 'greatsword' },
  axe: { name: 'Axe', poses: ['slashR', 'overhead', 'slashL'], icon: 'axe' },
  greataxe: { name: 'Greataxe', poses: ['overhead', 'sweep', 'overhead'], icon: 'greataxe' },
  mace: { name: 'Mace', poses: ['slashR', 'overhead', 'slashL'], icon: 'mace' },
  hammer: { name: 'Great Hammer', poses: ['overhead', 'sweep', 'overhead'], icon: 'hammer' },
  spear: { name: 'Spear', poses: ['thrust', 'thrust', 'sweep'], icon: 'spear' },
  halberd: { name: 'Halberd', poses: ['sweep', 'thrust', 'overhead'], icon: 'halberd' },
};
const ELEM = {
  fire: { name: 'Fire', col: '#ffa800', rgb: [1, 0.45, 0.1] },
  frost: { name: 'Frost', col: '#87cfff', rgb: [0.6, 0.85, 1] },
  rot: { name: 'Rot', col: '#a8c92f', rgb: [0.55, 0.7, 0.2] },
  radiant: { name: 'Radiance', col: '#ffc75b', rgb: [1, 0.9, 0.55] },
};

const effects = cinderveilHost.effects;
for (const [id, ailment] of Object.entries(effects.AILMENTS)) {
  if (!ELEM[id]) ELEM[id] = {
    name: ailment.name, col: ailment.color,
    rgb: [1, 3, 5].map(offset => parseInt(ailment.color.slice(offset, offset + 2), 16) / 255),
  };
}

// ---------- items ----------
// cat: weapon | shield | armor | talisman | tool | mat | key
const ITEMS = {};
function W(id, cls, name, o){ ITEMS[id] = Object.assign({ cat: 'weapon', cls, name, icon: WCLASS[cls].icon, spd: 1, range: 0, st: 1, poise: 1, req: 8 }, o); }
// --- Hollow Reach / Ashbound Ruins
W('longsword', 'sword', 'Ashen Longsword', { tint: '#b8ebdf', dmg: 44, weight: 3.5, req: 8, model: { kind: 'sword', len: 1.05 }, desc: 'A plain longsword blackened by road dust. Balanced, honest, and quick enough to answer most blows.' });
W('hatchet', 'axe', 'Husk Hatchet', { tint: '#bca67b', dmg: 38, spd: 1.2, range: -0.35, st: 0.8, poise: 0.9, weight: 2.5, req: 7, model: { kind: 'axe' }, desc: 'A woodcutter’s hatchet carried north by a pilgrim who forgot the trees. Short, light and fast.' });
W('pilgrim_knife', 'dagger', 'Pilgrim’s Knife', { tint: '#a8d8cc', dmg: 30, spd: 1.45, range: -0.5, st: 0.6, poise: 0.6, weight: 1.5, req: 5, model: { kind: 'sword', len: 0.5 }, desc: 'A small knife for cutting bread and rope. In quick hands it cuts more than that.' });
W('road_spear', 'spear', 'Roadwarden’s Spear', { tint: '#aedfd3', dmg: 42, spd: 1.05, range: 0.75, st: 0.9, poise: 0.9, weight: 4.5, req: 9, model: { kind: 'spear', len: 2.0 }, desc: 'Issued to the wardens who kept the old road clear. They are gone; the road is not clear.' });
W('greatsword', 'greatsword', 'Ashbound Greatsword', { tint: '#8ab1a8', dmg: 72, spd: 0.78, range: 0.55, st: 1.35, poise: 1.7, weight: 9, req: 16, model: { kind: 'sword', len: 1.45, wide: true }, desc: 'Blade of the captain who held the stair. Each swing is slow, but it breaks the guard of anything that stands.' });
W('hammer', 'hammer', 'Warden’s Cinderhammer', { tint: '#f5d28d', dmg: 90, spd: 0.7, range: 0.6, st: 1.5, poise: 2.1, weight: 12, req: 20, elem: 'fire', ed: 14, model: { kind: 'hammer', len: 1.3, head: 0.6, col: 0xb2e5d9 }, desc: 'The hammer Vaelith carried at the Cinder Gate. Cinders still smoulder in its head, and every blow carries a little of their heat.' });
// --- Mirewater Fen
W('reed_pike', 'spear', 'Reedcutter Pike', { tint: '#9ab163', dmg: 50, spd: 1.05, range: 0.8, st: 0.9, poise: 0.9, weight: 4.5, req: 10, elem: 'rot', ed: 8, model: { kind: 'spear', len: 2.1, col: 0x8b9f52 }, desc: 'A pike cut from a fen reed that never stopped growing. Its point weeps a green sap that festers in wounds.' });
W('mire_cleaver', 'curved', 'Mire Cleaver', { tint: '#8a9f5d', dmg: 52, spd: 1.1, range: 0, st: 0.85, poise: 0.9, weight: 4, req: 9, elem: 'rot', ed: 10, model: { kind: 'curved', len: 0.95, col: 0x7a8e4d }, desc: 'A notched blade the wretches drag through the water. Its edge is dull. The rot on it is not.' });
W('witch_sickle', 'curved', 'Fenwitch Sickle', { tint: '#aac05e', dmg: 46, spd: 1.25, range: -0.2, st: 0.75, poise: 0.7, weight: 2.5, req: 8, elem: 'rot', ed: 16, model: { kind: 'curved', len: 0.75, col: 0x98b14d }, desc: 'A reaping sickle used by the fen witches to harvest what grows on the drowned.' });
W('drowned_blade', 'greatsword', 'Morrow’s Drowned Blade', { tint: '#6ea596', dmg: 88, spd: 0.8, range: 0.6, st: 1.35, poise: 1.8, weight: 10, req: 18, elem: 'rot', ed: 18, model: { kind: 'sword', len: 1.5, wide: true, col: 0x5d9384 }, desc: 'The greatsword of Morrow, who rode into the fen to save a drowning village and never rode out. Weed still clings to the crossguard.' });
// --- Frostmantle Heights
W('rime_spear', 'spear', 'Rimewarden Spear', { tint: '#b7e0ff', dmg: 56, spd: 1.05, range: 0.8, st: 0.9, poise: 1, weight: 5, req: 12, elem: 'frost', ed: 10, model: { kind: 'spear', len: 2.1, col: 0xb7e0ff }, desc: 'Its point is never warm. The sentries say the spear remembers the winter it was forged in.' });
W('icicle_dagger', 'dagger', 'Icicle Stiletto', { tint: '#c7fff2', dmg: 40, spd: 1.45, range: -0.45, st: 0.6, poise: 0.6, weight: 1.5, req: 7, elem: 'frost', ed: 12, model: { kind: 'sword', len: 0.55, col: 0xc7fff2 }, desc: 'A slim blade of blue steel. Wounds it leaves freeze shut before they bleed.' });
W('frost_axe', 'greataxe', 'Hoarfrost Greataxe', { tint: '#a5cff1', dmg: 98, spd: 0.72, range: 0.55, st: 1.45, poise: 2, weight: 13, req: 22, elem: 'frost', ed: 14, model: { kind: 'greataxe', len: 1.5, col: 0xa5cff1 }, desc: 'Templars of the Vigil swung these at the mountain itself when the snows would not stop.' });
W('vigil_sword', 'sword', 'Blade of the White Vigil', { tint: '#eef4fa', dmg: 66, spd: 1.05, range: 0.1, st: 1, poise: 1.1, weight: 4, req: 14, elem: 'frost', ed: 20, model: { kind: 'sword', len: 1.15, col: 0xeef4fa }, desc: 'Ysolde kept her vigil on the high wall for a hundred winters with this blade across her knees. It is lighter than snow and colder.' });
// --- Orl, the Hollow City
W('court_sabre', 'curved', 'Courtier’s Sabre', { tint: '#b2e5d9', dmg: 58, spd: 1.15, range: 0.05, st: 0.85, poise: 0.85, weight: 3.5, req: 10, model: { kind: 'curved', len: 1.0, col: 0xb2e5d9 }, desc: 'A dueling sabre from Orl, worn more for show than for war. It was meant to be beautiful, and still is.' });
W('revenant_axe', 'axe', 'Revenant Hand-Axe', { tint: '#b39d70', dmg: 60, spd: 1.15, range: -0.3, st: 0.8, poise: 1, weight: 3.5, req: 11, model: { kind: 'axe', col: 0x66a260 }, desc: 'Carried by the citizens of Orl who would not leave when their city emptied. They keep it sharp out of habit.' });
W('gilded_mace', 'mace', 'Gilded Sentinel Mace', { tint: '#f5b332', dmg: 76, spd: 0.9, range: -0.1, st: 1.15, poise: 1.6, weight: 7, req: 16, model: { kind: 'mace', len: 0.85, col: 0xf5b332 }, desc: 'The sentinels of the palace gilded their maces so the court would not have to look at plain iron.' });
W('orl_halberd', 'halberd', 'Orlish Halberd', { tint: '#dbc292', dmg: 74, spd: 0.88, range: 0.85, st: 1.2, poise: 1.4, weight: 8, req: 15, model: { kind: 'halberd', len: 2.1, col: 0xdbc292 }, desc: 'A palace halberd. Its long reach kept petitioners at a respectful distance.' });
W('heir_blade', 'curved', 'Cassien’s Mourning Blade', { tint: '#ffd686', dmg: 74, spd: 1.15, range: 0.1, st: 0.9, poise: 1, weight: 4, req: 14, elem: 'radiant', ed: 18, model: { kind: 'curved', len: 1.1, col: 0xffd686 }, desc: 'Cassien was crowned the morning the Crown broke. He has worn mourning ever since, and so has his blade.' });
// --- The Crownlands (expansion)
W('crownguard_gs', 'greatsword', 'Crownguard Greatsword', { tint: '#ffc24c', dmg: 98, spd: 0.8, range: 0.6, st: 1.35, poise: 1.8, weight: 11, req: 22, elem: 'radiant', ed: 14, model: { kind: 'sword', len: 1.5, wide: true, col: 0xffc24c }, desc: 'Greatswords of the knights who stood beneath the Crown. They gleam in the dark with light that is not quite fire.' });
W('wraith_censer', 'mace', 'Emberwraith Censer', { tint: '#ffa800', dmg: 70, spd: 0.95, range: 0, st: 1.1, poise: 1.4, weight: 6, req: 14, elem: 'fire', ed: 26, model: { kind: 'mace', len: 0.95, col: 0x6b131e, glow: 0xff001f }, desc: 'A censer swung on a chain of black iron. The wraiths fill it with their own embers.' });
W('seneschal_glaive', 'halberd', 'Seneschal’s Glaive', { tint: '#ffc75b', dmg: 102, spd: 0.85, range: 0.9, st: 1.25, poise: 1.6, weight: 10, req: 22, elem: 'radiant', ed: 22, model: { kind: 'halberd', len: 2.3, col: 0xffc75b }, desc: 'Thane Orvek kept the Crown’s house in order, and kept intruders out of it with this.' });
W('crown_shard', 'greatsword', 'Shard of the Broken Crown', { tint: '#ffe999', dmg: 118, spd: 0.85, range: 0.7, st: 1.3, poise: 2, weight: 12, req: 26, elem: 'radiant', ed: 34, model: { kind: 'sword', len: 1.6, wide: true, col: 0xffe999, glow: 0xffbe3f }, desc: 'A splinter of the Crown itself, shaped by Aurenne into a blade when she could no longer hold the whole. It hums when lifted.' });

function S(id, name, o){ ITEMS[id] = Object.assign({ cat: 'shield', name }, o); }
S('heater', 'Weathered Heater Shield', { icon: 'shield', tint: '#2a6b25', guard: 0.72, stab: 1, weight: 3, model: { w: 0.5, h: 0.62, col: 0x254722 }, desc: 'A wooden shield banded with iron. Its paint wore away somewhere on the road.' });
S('buckler', 'Gloam Buckler', { icon: 'buckler', tint: '#3d4e4a', guard: 0.55, stab: 0.75, weight: 1.5, model: { round: true, r: 0.27, col: 0x2f3c39 }, desc: 'A small round shield found among gloamhound bones. Light enough to forget you carry it.' });
S('kite', 'Ashbound Kite Shield', { icon: 'kite', tint: '#590a13', guard: 0.9, stab: 1.45, weight: 5.5, model: { w: 0.55, h: 0.9, col: 0x470911 }, desc: 'A tall shield bearing the cracked crown of the Ashbound. Few blows reach past it.' });
S('bog_targe', 'Bogwood Targe', { icon: 'buckler', tint: '#556b3c', guard: 0.62, stab: 0.85, weight: 2, model: { round: true, r: 0.32, col: 0x43592b }, desc: 'A round targe of black bogwood. Water does not rot it; little else does either.' });
S('rimewall', 'Rimewall Greatshield', { icon: 'tower', tint: '#c3faec', guard: 1.0, stab: 1.9, weight: 12, model: { w: 0.66, h: 1.15, col: 0xb0e1d6 }, desc: 'A greatshield cut from the wall of the White Vigil. Holding it feels like standing behind a mountain.' });
S('gilded_heater', 'Gilded Heater', { icon: 'shield', tint: '#f5b332', guard: 0.82, stab: 1.2, weight: 4.5, model: { w: 0.52, h: 0.66, col: 0xd29620 }, desc: 'A sentinel’s heater shield, gilded so thickly the gold has dented instead of the iron.' });
S('crown_kite', 'Crownguard Kite Shield', { icon: 'kite', tint: '#ffc24c', guard: 0.95, stab: 1.6, weight: 7, model: { w: 0.58, h: 0.95, col: 0xe4a222 }, desc: 'The kite shield of the Crownguard. The cracked crown on its face was painted after the Crown broke.' });

// armor: existing sets keep their exact values; new sets are split from totals
const ARMOR_SPLIT = { head: 0.22, chest: 0.42, arms: 0.15, legs: 0.21 };
const SET_NAMES = {};
function A(id, slot, set, name, o){ ITEMS[id] = Object.assign({ cat: 'armor', slot, set, name, icon: slot === 'head' ? 'helm' : slot }, o); }
function armorSet(set, label, names, o){
  SET_NAMES[set] = label;
  ['head', 'chest', 'arms', 'legs'].forEach((s, i) => {
    const k = ARMOR_SPLIT[s];
    A(set + '_' + s, s, set, names[i], { tint: hexCss(o.col), abs: +(o.abs * k).toFixed(3), poise: Math.round(o.poise * k), weight: +(o.weight * k).toFixed(1), col: o.col, cloth: s === 'chest' ? o.cloth : undefined, desc: o.descs[i] });
  });
}
SET_NAMES.wand = 'Wanderer'; SET_NAMES.husk = 'Pilgrim'; SET_NAMES.ash = 'Ashbound';
A('wand_head', 'head', 'wand', 'Wanderer’s Helm', { tint: '#84a9a0', abs: 0.04, poise: 3, weight: 2.5, col: 0x84a9a0, desc: 'A dented helm with a short crest. It has seen many roads and kept its owner’s head on every one.' });
A('wand_chest', 'chest', 'wand', 'Wanderer’s Hauberk', { tint: '#84a9a0', abs: 0.08, poise: 8, weight: 6, col: 0x84a9a0, cloth: 0x2b3850, desc: 'Mail over a blue-grey tabard. Common armor for those who travel alone.' });
A('wand_arms', 'arms', 'wand', 'Wanderer’s Gauntlets', { tint: '#84a9a0', abs: 0.03, poise: 2, weight: 2, col: 0x84a9a0, desc: 'Leather gauntlets with riveted cuffs.' });
A('wand_legs', 'legs', 'wand', 'Wanderer’s Greaves', { tint: '#84a9a0', abs: 0.04, poise: 3, weight: 3, col: 0x84a9a0, desc: 'Plain greaves. The left one has been mended twice.' });
A('husk_head', 'head', 'husk', 'Pilgrim’s Hood', { tint: '#376f32', abs: 0.02, poise: 1, weight: 0.8, col: 0x376f32, desc: 'A hood worn by the pilgrims of the old road, before they became husks.' });
A('husk_chest', 'chest', 'husk', 'Pilgrim’s Robe', { tint: '#376f32', abs: 0.04, poise: 3, weight: 2, col: 0x376f32, cloth: 0x1d471a, desc: 'Coarse robes, light and quiet. They offer little protection but let you roll like a leaf.' });
A('husk_arms', 'arms', 'husk', 'Pilgrim’s Wraps', { tint: '#376f32', abs: 0.015, poise: 0, weight: 0.6, col: 0x376f32, desc: 'Cloth wrapped around the forearms to keep off the ash.' });
A('husk_legs', 'legs', 'husk', 'Pilgrim’s Leggings', { tint: '#376f32', abs: 0.02, poise: 1, weight: 1, col: 0x376f32, desc: 'Worn leggings stiff with road dust.' });
A('ash_head', 'head', 'ash', 'Ashbound Helm', { tint: '#40524e', abs: 0.07, poise: 8, weight: 5, col: 0x40524e, desc: 'The closed helm of the Ashbound. Its visor slit glows faintly in the dark.' });
A('ash_chest', 'chest', 'ash', 'Ashbound Plate', { tint: '#40524e', abs: 0.13, poise: 22, weight: 12, col: 0x40524e, cloth: 0x6b0512, desc: 'Heavy plate over a red surcoat. The Ashbound swore oaths in this armor and kept them past death.' });
A('ash_arms', 'arms', 'ash', 'Ashbound Gauntlets', { tint: '#40524e', abs: 0.05, poise: 6, weight: 4, col: 0x40524e, desc: 'Plated gauntlets scorched black at the knuckles.' });
A('ash_legs', 'legs', 'ash', 'Ashbound Greaves', { tint: '#40524e', abs: 0.07, poise: 9, weight: 6.5, col: 0x40524e, desc: 'Plated greaves made to hold a line that no longer exists.' });
armorSet('fen', 'Fenstrider', ['Fenstrider Cowl', 'Fenstrider Oilskin', 'Fenstrider Wraps', 'Fenstrider Waders'], { abs: 0.12, poise: 8, weight: 7, col: 0x556b3c, cloth: 0x32472b,
  descs: ['A waxed cowl that keeps the fen’s drizzle out of the eyes.', 'Oilskin coat worn by the stilt-villagers. Water runs off it; so, they hoped, would the rot.', 'Strips of oilcloth bound tight around the wrists.', 'Tall boots for wading. Something in the water chewed one heel.'] });
armorSet('drown', 'Drowned Knight', ['Drowned Knight Helm', 'Drowned Knight Armor', 'Drowned Knight Gauntlets', 'Drowned Knight Greaves'], { abs: 0.3, poise: 40, weight: 25, col: 0x3f665c, cloth: 0x233c35,
  descs: ['Morrow’s helm. Water still runs from the visor long after it is lifted from the fen.', 'Plate gone green with weed and age. It was once the brightest armor in the Reach.', 'Heavy gauntlets crusted with the fen’s silt.', 'Greaves that sank to the knee and stayed there for a long time.'] });
armorSet('rime', 'Rimewarden', ['Rimewarden Helm', 'Rimewarden Coat', 'Rimewarden Mitts', 'Rimewarden Boots'], { abs: 0.2, poise: 20, weight: 15, col: 0xbaefe2, cloth: 0x324c76,
  descs: ['A furred helm with a frost-white crest.', 'Mail beneath a long fur coat, worn by the sentries of the mountain pass.', 'Fur-lined mitts. The fingers are stiff with cold that never leaves.', 'Hobnailed boots that bite into ice.'] });
armorSet('vigil', 'White Vigil', ['Helm of the White Vigil', 'Armor of the White Vigil', 'Gauntlets of the White Vigil', 'Greaves of the White Vigil'], { abs: 0.27, poise: 32, weight: 20, col: 0xc7fff2, cloth: 0x637db1,
  descs: ['Ysolde’s helm. Its plume is frozen solid.', 'White plate worn by the keeper of the Vigil. Frost forms on it even beside a fire.', 'Pale gauntlets. They never once loosened their grip on the wall.', 'Greaves polished white by a century of snow.'] });
armorSet('orl', 'Orlish Courtier', ['Courtier’s Mask', 'Courtier’s Doublet', 'Courtier’s Gloves', 'Courtier’s Hose'], { abs: 0.11, poise: 6, weight: 5.5, col: 0x7c477c, cloth: 0x592559,
  descs: ['A smiling silver mask. Its wearer stopped smiling long ago.', 'A violet doublet from the court of Orl, embroidered with crowns.', 'Fine kid gloves, stained at the fingertips.', 'Silk hose and soft shoes, unsuited to anything but dancing.'] });
armorSet('gilded', 'Gilded Sentinel', ['Gilded Sentinel Helm', 'Gilded Sentinel Plate', 'Gilded Sentinel Gauntlets', 'Gilded Sentinel Greaves'], { abs: 0.31, poise: 48, weight: 28, col: 0xd29620, cloth: 0x0a6b01,
  descs: ['A gilded helm with a narrow slit. The sentinels saw little, and needed to see less.', 'Heavy gilded plate. The gold is thicker on the front than the back.', 'Gilded gauntlets heavy enough to be weapons.', 'Gilded greaves that ring like bells when they walk.'] });
armorSet('heir', 'Hollow Heir', ['Mourning Circlet', 'Mourning Raiment', 'Mourning Bracers', 'Mourning Boots'], { abs: 0.22, poise: 18, weight: 13, col: 0x50366b, cloth: 0x449f3c,
  descs: ['A thin circlet of dark gold, all that Cassien would wear of his crown.', 'Black and gold raiment worn by the heir of Orl in his long mourning.', 'Bracers inscribed with the names of the dead of Orl, too small to read.', 'Riding boots, never worn on any road.'] });
armorSet('wraith', 'Emberwraith', ['Emberwraith Hood', 'Emberwraith Shroud', 'Emberwraith Bindings', 'Emberwraith Wrappings'], { abs: 0.14, poise: 10, weight: 6, col: 0x362628, cloth: 0x7c000f,
  descs: ['A charred hood. Embers drift up from inside it.', 'A shroud that smoulders without ever burning away.', 'Blackened bindings around the hands of those who carried the censers.', 'Wrappings scorched to the knee.'] });
armorSet('crown', 'Crownguard', ['Crownguard Helm', 'Crownguard Plate', 'Crownguard Gauntlets', 'Crownguard Greaves'], { abs: 0.36, poise: 55, weight: 30, col: 0xf5b332, cloth: 0x8e0213,
  descs: ['A golden helm crested with seven points, one for each shard of the Crown.', 'The plate of the knights who stood beneath the Crown. It shines with borrowed light.', 'Golden gauntlets. Their grip does not tire.', 'Golden greaves. The knights who wore them did not kneel, even when the Crown fell.'] });

function T(id, name, tint, effect, desc, weight = 0.6){ ITEMS[id] = { cat: 'talisman', name, icon: 'talisman', tint, effect, desc, weight }; }
T('locket', 'Ember Locket', '#ffa800', 'Raises maximum HP by 10%', 'A locket holding a single cinder. It keeps its bearer a little warmer, and a little harder to kill.');
T('charm', 'Gloam Charm', '#8e85d2', 'Stamina recovers 25% faster', 'A charm of braided hound hair. The gloamhounds never tire; neither, quite, will you.', 0.5);
T('seal', 'Warden’s Seal', '#ffc451', 'Raises attack power by 12%', 'The seal of office of the Cinder Gate’s warden. It grants the strength to keep a post that cannot be kept.', 0.8);
T('heart', 'Kindled Heart', '#f6132e', 'Cinder Flask restores 30% more HP', 'A heart-shaped stone that beats when held near a flame.', 0.7);
T('fenward', 'Fenward Amulet', '#a8c92f', 'Halves rot buildup', 'Fen-glass threaded on a cord of reed. The rot finds its bearer less appetising.');
T('hearthstone', 'Hearthstone Pendant', '#ffb72b', 'Halves frost buildup', 'A pendant that stays warm against the skin, carved from the hearth of a mountain inn.');
T('vigil_bell', 'Vigil Bell', '#dfe8f0', 'Raises absorption by 5%', 'A small silver bell. The Vigil rang it at every change of watch, and nothing came over the wall while it rang.', 0.8);
T('hare', 'Feather of the Leaping Hare', '#e4c68b', 'Rolling costs 30% less stamina', 'A feather tied with red thread. The hares of the Reach could outrun hounds.', 0.3);
T('coin', 'Gilded Coin of Orl', '#ffb72b', 'Foes yield 20% more embers', 'The last coin minted in Orl. It was never spent; there was nothing left to buy.', 0.3);
T('knot', 'Bloodied Knot', '#bb1428', 'Attack +20% while HP is below 40%', 'A knot of red cord tied by a soldier who refused to fall. It is stiff with old blood.', 0.4);
T('girdle', 'Seneschal’s Girdle', '#e4a222', 'Raises equip load by 20%', 'Thane Orvek’s belt of office. It bore the keys of a hundred doors.', 1);
T('graven', 'Graven Stone', '#7c9f97', 'Raises poise by 20', 'A heavy stone carved with a single word: STAND.', 1.5);
T('sigil', 'Ember Sigil', '#ffa800', 'Heavy attacks deal 20% more damage', 'A sigil branded into iron. It flares when its bearer commits to a blow.');
T('mossheart', 'Mossheart Seed', '#a2db27', 'Slowly restores HP', 'A seed wrapped in living moss. It feeds on the warmth of its bearer, and gives back more than it takes.');
T('keeper', 'Lanternkeeper’s Token', '#ffb526', 'Cinder Flask also restores stamina and cures ailments', 'A brass token once carried by those who tended the lanterns. They are gone; the lanterns are not.');
T('aurenne_tear', 'Tear of the Crown', '#ffe999', 'Attack +15%, damage taken +10%', 'A drop of gold that fell from Aurenne’s eye when the Crown broke. It burns those who hold it, and lends them the Crown’s wrath.', 0.5);

function U(id, name, icon, tint, effect, desc){ ITEMS[id] = { cat: 'tool', name, icon, tint, effect, desc }; }
U('flask', 'Cinder Flask', 'flask', '#ffa800', 'Restores HP', 'A flask of banked cinders. Drink to restore health. It refills whenever you rest at a lantern.');
U('pot', 'Ashen Pot', 'pot', '#b18c43', 'Thrown; bursts into flame', 'A clay pot packed with smouldering ash. Throw it and it bursts into flame where it lands, burning anything nearby.');
U('rime_pot', 'Rime Pot', 'pot', '#95d7fe', 'Thrown; bursts in frost', 'A pot packed with snow from the high passes that never melts. It shatters in a burst of killing cold.');
U('rot_pot', 'Fen Pot', 'pot', '#98b136', 'Thrown; leaves foes festering', 'A pot of fen-mud and worse. Foes caught in the splash rot slowly.');
U('grease', 'Ember Grease', 'grease', '#e59802', 'Coats armament in fire for 40s', 'Tallow rendered with ember dust. Rubbed on a blade, it catches and burns for a while.');
U('rime_grease', 'Rime Grease', 'grease', '#9ad9ff', 'Coats armament in frost for 40s', 'Grease from the mountain goats of the heights, mixed with powdered ice.');
U('gold_resin', 'Gilded Resin', 'grease', '#ffc149', 'Coats armament in radiance for 40s', 'Resin from the gilded trees of the palace garden. It glows faintly in the dark.');
U('moss', 'Gilded Moss', 'moss', '#e5bf24', 'Restores 120 HP', 'Moss that grows on old lantern posts. Chewed slowly, it restores a little health.');
U('crown_moss', 'Crowned Moss', 'moss', '#ffbd3c', 'Restores 320 HP', 'A golden moss that grows only where shards of the Crown fell.');
U('salve', 'Fenroot Salve', 'jar', '#80b136', 'Cures rot', 'A bitter paste of fen roots. The stilt-villagers swore by it, right up until the end.');
U('draught', 'Hearthfire Draught', 'vial', '#ffa800', 'Cures frost and warms for 60s', 'A spiced spirit that burns all the way down. For a while after, the cold cannot get in.');
U('shard', 'Husk Ember Shard', 'shard', '#ffa800', 'Grants 250 embers', 'A splinter of ember left behind in a fallen husk. Crush it to take the embers inside.');
U('knight_ember', 'Knight’s Ember', 'shard', '#ffb11a', 'Grants 900 embers', 'The ember of a knight who fell far from home. It burns steadier than a husk’s.');
U('crown_ember', 'Crowned Ember', 'shard', '#ffea7c', 'Grants 3,000 embers', 'An ember touched by the Crown’s light. Few have held one and lived to spend it.');

function M(id, name, tint, desc){ ITEMS[id] = { cat: 'mat', name, icon: 'stone', tint, desc }; }
M('forge1', 'Forgestone Shard', '#d2b884', 'A shard of stone that holds heat for years. Used to reinforce armaments to +1, +2 and +3.');
M('forge2', 'Deep Forgestone', '#f5a200', 'Forgestone from deep beneath the mountains, still glowing. Used to reinforce armaments to +4, +5 and +6.');
M('forge3', 'Crown Forgestone', '#ffc75b', 'Forgestone touched by the Crown’s fall. Used to reinforce armaments to +7, +8 and +9.');

function K(id, name, icon, tint, desc, o = {}){ ITEMS[id] = Object.assign({ cat: 'key', name, icon, tint, desc }, o); }
K('seed', 'Cinder Seed', 'seed', '#ffb526', 'A seed that sleeps in the ash. Offer it at a lantern to give the Cinder Flask one more use.');
K('pouch1', 'Talisman Pouch', 'pouch', '#e4b150', 'A leather pouch with room for one more talisman. Adds a third talisman slot.');
K('pouch2', 'Gilded Talisman Pouch', 'pouch', '#ffb72b', 'A pouch of gilded leather from the court of Orl. Adds a fourth talisman slot.');
const MAPFRAG = { map_fen: 'fen', map_heights: 'heights', map_city: 'city', map_crown: 'crown' };
K('map_fen', 'Map: Mirewater Fen', 'frag', '#f6d491', 'A map fragment showing the fen to the west of the Reach. Reveals the region on your map.');
K('map_heights', 'Map: Frostmantle Heights', 'frag', '#f6d491', 'A map fragment showing the mountains to the east. Reveals the region on your map.');
K('map_city', 'Map: Orl', 'frag', '#f6d491', 'A map fragment showing the hollow city to the south. Reveals the region on your map.');
K('map_crown', 'Map: The Crownlands', 'frag', '#ffd88e', 'A map fragment showing the lands beneath the Broken Crown. Reveals the region on your map.');
const NOTE = (id, name, desc, text) => K(id, name, 'note', '#f6d491', desc, { read: true, text });
NOTE('note_road', 'Note: The Old Road', 'A folded note left at the first lantern.',
  ['To whoever walks the old road after me:', 'The husks were pilgrims once. They still walk north, though they no longer remember why. Do not pity them, and do not let them surround you.', 'Rest at the lanterns. The cinders inside keep what you are.', 'The road splits beyond the pillars. West lies the fen, east the mountains, south the city of Orl. North lies the Gate, and beyond it the Crown.']);
NOTE('note_ruins', 'Note: The Ashbound', 'A page torn from a soldier’s log.',
  ['The Ashbound swore to hold these halls until the Crown was mended.', 'The Crown did not mend. They hold the halls still.', 'Their captain stands among the broken pillars. His blade is heavier than any oath. Watch for the long thrust; he lunges further than you think.']);
NOTE('note_warden', 'Note: The Warden', 'A note weighted down with a stone before the gate.',
  ['Vaelith was the last to tend the Cinder Gate. When the Crown broke she would not leave her post, and the cinders took her instead of sleep.', 'Her hammer falls slow. Wait for it before you roll.', 'When her eyes burn orange, she will call the blaze down around her. Step away from her when she raises both arms.', 'They say the Gate opens north as well as south. They say a great many things.']);
NOTE('note_crown', 'Note: The Broken Crown', 'Found on the Warden’s body.',
  ['Beyond the gate the road climbs toward the Broken Crown.', 'No one who passed has written back. Perhaps there is no one left to write to.', 'If you read this, the gate is yours. Walk on.']);
NOTE('note_fen1', 'Note: The Stilt Village', 'A page nailed to a stilt-house door.',
  ['The water rose the year the Crown broke. We built the houses higher. The water rose again.', 'Now the ones who drowned walk the reeds at night. They knock on the stilts. They want to come up.', 'Keep fen salve close. Once the rot takes hold, it eats until something stops it.']);
NOTE('note_fen2', 'Note: Sir Morrow', 'A soggy letter sealed with green wax.',
  ['Sir Morrow rode in when the village called for help, and he stayed when the water came over the walls.', 'He held the chapel door for three days so the children could be carried out on the roofs. On the fourth day he was gone beneath the water.', 'He stands in the drowned chapel still. He does not know the children got away. Someone ought to tell him, with a blade if nothing else will do.']);
NOTE('note_heights1', 'Note: The Rime Pass', 'A frost-stiff page tucked into a sentry’s glove.',
  ['Cold here is not weather. It is a thing that gets into you and piles up until you cannot move.', 'If you feel it building, get warm. A hearthfire draught will melt it. Otherwise it breaks you all at once.', 'The wolves come down at dusk. Do not fight them on the ice.']);
NOTE('note_heights2', 'Note: The White Vigil', 'An entry from the Vigil’s watch log.',
  ['Day 36,500. No relief has come. The Lady Ysolde says we hold until relieved.', 'Day 36,501. The Lady Ysolde says we hold.', 'Day 36,502. I am the last of the watch besides the Lady. When I am gone she will keep the wall alone. I think she will not notice.']);
NOTE('note_city1', 'Note: The Hollow City', 'A handbill pasted to a ruined wall.',
  ['BY ORDER OF THE HEIR: the city of Orl shall NOT be abandoned.', 'All citizens shall remain at their posts and in their homes until the Crown is restored.', 'Those who leave shall be counted as traitors to the Crown. Those who stay shall be counted.', 'Underneath, in another hand: we stayed. We are still being counted.']);
NOTE('note_city2', 'Note: The Market of Ash', 'A merchant’s ledger, most pages burnt.',
  ['Sold: one gilded coin. Bought: nothing; there is nothing.', 'The sentinels still guard the palace stair. They let no one up. They let no one down.', 'The Heir has not been seen since his coronation, which was also the day of the fall. The bells still ring for him at noon.']);
NOTE('note_city3', 'Note: The Heir', 'A letter in a fine, shaking hand.',
  ['Mother, they crowned me this morning. The Crown broke at noon.', 'Everyone says it is not my fault. Everyone says it so often.', 'I have ordered the city to stay. If we stay, perhaps it will mend. If we leave, there will be nothing left to mend it for.']);
NOTE('note_crown1', 'Note: Beneath the Crown', 'A page found on a fallen crownguard.',
  ['Nothing grows in the Crownlands but light. The shards fell here and took root.', 'The knights of the Crownguard still patrol the ashfields. They do not know there is nothing left to guard. Or they know, and guard it anyway.', 'Thane Orvek keeps the way to the dais. Beyond him, she waits.']);
NOTE('note_crown2', 'Note: The Seneschal', 'A list of names, all but one struck through.',
  ['The household of the Crown: seventy-seven names. Seventy-six are struck through in a careful hand.', 'The last name is not struck through. It reads: AURENNE, WHO HOLDS THE CROWN.', 'Beneath it, in the same careful hand: who held.']);
NOTE('note_crown3', 'Note: Aurenne', 'Words carved into the last pillar before the dais.',
  ['I held the Crown together with my hands for as long as hands can hold anything.', 'When it broke I kept the pieces. They are sharp. They are all I have.', 'Come up, then, little ember. Come and take them from me. I am so tired of holding them.']);

const CAT_LABEL = { weapon: 'Armament', shield: 'Shield', armor: 'Armor', talisman: 'Talisman', tool: 'Tool', mat: 'Material', key: 'Key Item' };
const SLOT_LABEL = { rh: 'Right Armament', lh: 'Left Armament', head: 'Head', chest: 'Chest', arms: 'Arms', legs: 'Legs', tal0: 'Talisman', tal1: 'Talisman', tal2: 'Talisman', tal3: 'Talisman', q0: 'Quick Item', q1: 'Quick Item', q2: 'Quick Item', q3: 'Quick Item', q4: 'Quick Item' };
const SLOT_ICON = { rh: 'sword', lh: 'shield', head: 'helm', chest: 'chest', arms: 'arms', legs: 'legs', tal0: 'talisman', tal1: 'talisman', tal2: 'talisman', tal3: 'talisman', q0: 'flask', q1: 'flask', q2: 'flask', q3: 'flask', q4: 'flask' };

W('wyrm_cleaver', 'greataxe', 'Wyrmbone Cleaver', { tint: '#ffcd6d', dmg: 112, spd: 0.7, range: 0.45, st: 1.45, poise: 2.0, weight: 15, req: 28, elem: 'fire', ed: 22, model: { kind: 'greataxe', col: 0xffcd6d, glow: 0x7c000f }, desc: 'Carved from the jawbone of the Ashen Wyrm. It is still warm, and it is always hungry.' });
T('wyrm_heart', 'Heart of the Wyrm', '#ffa800', 'Raises maximum HP by 10% and halves breath and fire damage taken', 'The heart of Ysgarath, the size of a fist now that the fire has gone out. Mostly gone out.', 1.0);
T('drake_scale', 'Drakescale Charm', '#e49703', 'Raises poise by 20', 'A scale from an Ash Drake, polished by a long time on the hoard.', 0.6);
NOTE('note_merchant', 'Note: Hesk’s Price List', 'Scrawled on the back of an old map.',
  ['Pots: cheap. Moss: cheaper than dying. Grease: worth it. Forgestone: worth more than you think.', 'Maud keeps a stall on the stilts in the fen. Orsolo keeps the whole market of Orl, though nobody else does.', 'If you meet anyone else trading, tell them Hesk was here first.']);
// --- Dungeon rewards
W('ossuary_gs', 'greatsword', 'Ossuary Greatblade', { tint: '#bff5e8', dmg: 84, spd: 0.78, range: 0.6, st: 1.35, poise: 1.75, weight: 10, req: 18, elem: 'frost', ed: 12, model: { kind: 'sword', len: 1.5, wide: true, col: 0xbff5e8, glow: 0x194b7c }, desc: 'A greatsword built from the thighbones of the Unlit, bound in grave-iron. It is always cold, even by the fire.' });
W('silt_fang', 'dagger', 'Silt-Mother’s Fang', { tint: '#a8c92f', dmg: 40, spd: 1.45, range: -0.45, st: 0.6, poise: 0.6, weight: 1.5, req: 8, elem: 'rot', ed: 16, model: { kind: 'sword', len: 0.55, col: 0xe4e49e, glow: 0x304700 }, desc: 'A fang the size of a knife, pulled from the jaw of the beast beneath the fen. Wounds it makes do not close.' });
W('colossus_maul', 'hammer', 'Colossus Maul', { tint: '#ace0ff', dmg: 100, spd: 0.68, range: 0.35, st: 1.5, poise: 2.1, weight: 14, req: 26, elem: 'frost', ed: 18, model: { kind: 'hammer', len: 1.6, head: 1.1, col: 0xace0ff, glow: 0x024c7c }, desc: 'A shard of the Rime Colossus, shaped by nothing but its own weight. Whatever it strikes freezes before it falls.' });
W('chain_halberd', 'halberd', 'Keeper’s Chain-Halberd', { tint: '#e49703', dmg: 82, spd: 0.85, range: 0.7, st: 1.25, poise: 1.5, weight: 9, req: 18, elem: 'fire', ed: 14, model: { kind: 'halberd', len: 2.3, col: 0x467c41, glow: 0x7c000f }, desc: 'The halberd of the Gaol’s keeper, its blade wrapped in red-hot chain. Prisoners heard it dragging long before they saw it.' });
armorSet('grave', 'Gravewarden', ['Gravewarden Hood', 'Gravewarden Robe', 'Gravewarden Wraps', 'Gravewarden Boots'], { abs: 0.17, poise: 16, weight: 9, col: 0x455954, cloth: 0x253624,
  descs: ['A hood of grey burial linen. It smells of candle smoke and old stone.', 'The robe of those who tended the catacombs, stitched with the names of the dead.', 'Linen wraps that keep the hands steady over a coffin.', 'Soft boots for walking quietly among the sleeping.'] });
armorSet('gaol', 'Gaoler', ['Gaoler’s Visor', 'Gaoler’s Hauberk', 'Gaoler’s Manacles', 'Gaoler’s Greaves'], { abs: 0.27, poise: 38, weight: 22, col: 0x486b45, cloth: 0x6b0b16,
  descs: ['An iron visor with a single slit. The gaolers of Orl did not need to see the prisoners’ faces.', 'Heavy mail hung with keys to doors that no longer exist.', 'Gauntlets made from manacles. The gaolers wore the chains they kept.', 'Iron greaves scored by years of stairs.'] });
NOTE('note_dun1', 'Note: The Unlit', 'A note pinned beside the catacomb stair.',
  ['The Unlit were buried without a lantern. Nobody remembers why. They remember.', 'Ossric kept the ossuary in the old days and keeps it still. He counts every bone that comes down the stair, and he means to count yours.', 'The bones do not mind fire, but they hate the Crown’s light.']);
NOTE('note_dun2', 'Note: The Sunken Cistern', 'A wet page stuck to the cistern door.',
  ['The fen drains into the old cistern under the stilt village, and something grew down there in the dark.', 'We call her the Silt Mother. The leeches are her children. Bring salves. Bring fire. Bring a friend you do not like.']);
NOTE('note_dun3', 'Note: Hollowfrost Grotto', 'Scratched into the ice at the grotto mouth.',
  ['The Vigil quarried ice here for its walls until the ice began to walk.', 'The shardlings are only splinters. Deeper in is the block they all broke from. Its name was carved on the wall by the last quarryman: Kaldrith.', 'Cold makes it stronger. Fire makes it crack.']);
NOTE('note_dun4', 'Note: The Gaol of Orl', 'A prisoner’s tally, ten thousand marks long, with a note at the end.',
  ['When the Crown fell the gaolers locked the doors and swallowed the keys, so no one could say they had abandoned their post.', 'Vesk keeps the lowest cells. Do not let him wrap you in his chain. Rot eats through their mail where nothing else will.']);

Object.keys(ITEMS).forEach(k => ITEMS[k].id = k);

// ---------- foes ----------
// rank: Common | Veteran | Elite | Champion | Great Enemy
const RANKS = ['Common', 'Veteran', 'Elite', 'Champion', 'Dungeon Lord', 'Great Enemy'];
const ATK = {
  husk1: { wind: 0.6, act: 0.18, rec: 0.65, dmg: 52, range: 2.4, arc: 1.9, lunge: 3.5, pose: 'slashR' },
  husk2: { wind: 0.85, act: 0.18, rec: 0.8, dmg: 68, range: 2.5, arc: 1.0, lunge: 2.5, pose: 'overhead' },
  husk3: { wind: 0.45, act: 0.18, rec: 0.6, dmg: 48, range: 2.3, arc: 1.9, lunge: 3, pose: 'slashL' },
  el1: { wind: 0.5, act: 0.17, rec: 0.35, dmg: 82, range: 3.0, arc: 2.0, lunge: 4, pose: 'slashR', next: 'el2', chain: 0.75 },
  el2: { wind: 0.3, act: 0.17, rec: 0.7, dmg: 82, range: 3.0, arc: 2.0, lunge: 4, pose: 'slashL' },
  el3: { wind: 0.7, act: 0.25, rec: 0.8, dmg: 95, range: 3.4, arc: 1.0, lunge: 11, pose: 'thrust' },
  el4: { wind: 1.05, act: 0.2, rec: 0.9, dmg: 125, range: 3.1, arc: 1.0, lunge: 3, pose: 'overhead', aoe: { r: 2.6, dist: 2.6, dmg: 50 } },
  sp1: { wind: 0.5, act: 0.16, rec: 0.45, dmg: 55, range: 3.3, arc: 0.9, lunge: 5, pose: 'thrust', next: 'sp2', chain: 0.5 },
  sp2: { wind: 0.28, act: 0.16, rec: 0.6, dmg: 55, range: 3.3, arc: 0.9, lunge: 5, pose: 'thrust' },
  sp3: { wind: 0.7, act: 0.24, rec: 0.7, dmg: 66, range: 3.4, arc: 2.6, lunge: 2, pose: 'sweep' },
  cv1: { wind: 0.36, act: 0.14, rec: 0.3, dmg: 46, range: 2.6, arc: 2.1, lunge: 5, pose: 'slashR', next: 'cv2', chain: 0.7 },
  cv2: { wind: 0.22, act: 0.14, rec: 0.3, dmg: 46, range: 2.6, arc: 2.1, lunge: 5, pose: 'slashL', next: 'cv3', chain: 0.5 },
  cv3: { wind: 0.42, act: 0.2, rec: 0.6, dmg: 60, range: 3.0, arc: 1.0, lunge: 10, pose: 'thrust' },
  gh1: { wind: 1.0, act: 0.2, rec: 0.9, dmg: 105, range: 3.2, arc: 1.1, lunge: 3, pose: 'overhead', aoe: { r: 2.8, dist: 2.8, dmg: 45 } },
  gh2: { wind: 0.8, act: 0.26, rec: 0.8, dmg: 90, range: 3.4, arc: 2.8, lunge: 3, pose: 'sweep' },
  bolt: { wind: 0.85, act: 0.2, rec: 0.7, dmg: 0, range: 0, arc: 0, lunge: 0, pose: 'throw', bolt: { n: 1, dmg: 58, spd: 17 } },
  bolt3: { wind: 1.15, act: 0.2, rec: 0.9, dmg: 0, range: 0, arc: 0, lunge: 0, pose: 'throw', bolt: { n: 3, spread: 0.22, dmg: 52, spd: 16 } },
  bite: { wind: 0.4, act: 0.15, rec: 0.55, dmg: 34, range: 2.0, arc: 1.2, lunge: 8, pose: 'bite' },
  pounce: { wind: 0.65, act: 0.3, rec: 0.75, dmg: 48, range: 2.2, arc: 1.2, lunge: 13, pose: 'bite' },
  // Vaelith
  bSweep: { wind: 1.0, act: 0.26, rec: 0.8, dmg: 118, range: 6.8, arc: 2.7, lunge: 4, pose: 'sweep', next: 'bSlam', chain: 0 },
  bSlam: { wind: 1.25, act: 0.2, rec: 1.1, dmg: 150, range: 5.6, arc: 0.9, lunge: 3, pose: 'overhead', aoe: { r: 4.8, dist: 5.2, dmg: 90 } },
  bLunge: { wind: 0.85, act: 0.38, rec: 0.95, dmg: 110, range: 5.2, arc: 1.2, lunge: 24, pose: 'thrust' },
  bNova: { wind: 1.7, act: 0.2, rec: 1.25, dmg: 0, range: 0, arc: 0, lunge: 0, pose: 'nova', aoe: { r: 8.5, dist: 0, dmg: 145 } },
  bQuick: { wind: 0.55, act: 0.22, rec: 0.6, dmg: 95, range: 6.4, arc: 2.4, lunge: 6, pose: 'slashL' },
  // Aurenne
  aSweep: { wind: 0.9, act: 0.26, rec: 0.7, dmg: 150, range: 7.4, arc: 2.8, lunge: 5, pose: 'sweep', next: 'aSlam', chain: 0 },
  aSlam: { wind: 1.1, act: 0.2, rec: 1.0, dmg: 180, range: 6.2, arc: 0.9, lunge: 4, pose: 'overhead', aoe: { r: 5.6, dist: 5.6, dmg: 115 } },
  aLunge: { wind: 0.75, act: 0.38, rec: 0.9, dmg: 140, range: 5.6, arc: 1.2, lunge: 27, pose: 'thrust' },
  aNova: { wind: 1.55, act: 0.2, rec: 1.15, dmg: 0, range: 0, arc: 0, lunge: 0, pose: 'nova', aoe: { r: 10, dist: 0, dmg: 175 } },
  aQuick: { wind: 0.48, act: 0.22, rec: 0.55, dmg: 120, range: 7, arc: 2.4, lunge: 7, pose: 'slashL', next: 'aSweep', chain: 0 },
  aVolley: { wind: 1.0, act: 0.2, rec: 0.8, dmg: 0, range: 0, arc: 0, lunge: 0, pose: 'throw', bolt: { n: 5, spread: 0.2, dmg: 85, spd: 21 } },
  // dungeon lords
  oVolley: { wind: 1.0, act: 0.2, rec: 0.8, dmg: 0, range: 0, arc: 0, lunge: 0, pose: 'throw', bolt: { n: 3, spread: 0.24, dmg: 70, spd: 18 } },
  hbBite: { wind: 0.55, act: 0.2, rec: 0.7, dmg: 105, range: 4.6, arc: 1.4, lunge: 10, pose: 'bite' },
  hbPounce: { wind: 0.85, act: 0.4, rec: 0.95, dmg: 130, range: 4.8, arc: 1.4, lunge: 24, pose: 'bite' },
  hbStomp: { wind: 1.0, act: 0.2, rec: 1.0, dmg: 0, range: 0, arc: 0, lunge: 0, pose: 'bite', aoe: { r: 5.2, dist: 2.5, dmg: 120 } },
  hbSpit: { wind: 0.9, act: 0.2, rec: 0.8, dmg: 0, range: 0, arc: 0, lunge: 0, pose: 'bite', bolt: { n: 3, spread: 0.3, dmg: 60, spd: 15 } },
  dBite: { wind: 0.6, act: 0.22, rec: 0.8, dmg: 130, range: 5.6, arc: 1.4, lunge: 8, pose: 'bite' },
  dStomp: { wind: 1.1, act: 0.2, rec: 1.0, dmg: 0, range: 0, arc: 0, lunge: 0, pose: 'bite', aoe: { r: 6.5, dist: 3, dmg: 140 } },
  dBreath: { wind: 1.1, act: 1.3, rec: 0.9, dmg: 0, range: 0, arc: 0, lunge: 0, pose: 'bite', breath: { range: 15, arc: 0.95, dmg: 190, dc: 14 } },
  dPounce: { wind: 0.9, act: 0.42, rec: 1.0, dmg: 150, range: 6, arc: 1.4, lunge: 26, pose: 'bite' },
  drBite: { wind: 0.5, act: 0.2, rec: 0.7, dmg: 90, range: 3.4, arc: 1.3, lunge: 7, pose: 'bite' },
  drBreath: { wind: 0.9, act: 0.9, rec: 0.8, dmg: 0, range: 0, arc: 0, lunge: 0, pose: 'bite', breath: { range: 9, arc: 0.85, dmg: 120, dc: 12 } },
  vChain: { wind: 0.85, act: 0.2, rec: 0.8, dmg: 0, range: 0, arc: 0, lunge: 0, pose: 'throw', bolt: { n: 2, spread: 0.12, dmg: 88, spd: 24 } },
};
// look: human { armor, cloth, trim, weapon (model), shield (model), helm, eye, scale, metal, twoHand, capeLen, hunch }  hound { fur, fur2, bone, eye, scale }
const EDEF = {
  // ---- The Hollow Reach / Road / Ruins / Gate
  husk: { name: 'Husk', rank: 'Common', region: 'The Hollow Reach', hp: 135, poise: 38, speed: 2.6, run: 4.4, turn: 5, aggro: 16, leash: 46, engage: 2.3, embers: 70, radius: 0.45, atks: ['husk1', 'husk2', 'husk3'], cd: [0.8, 2.2], drops: [['moss', 0.14], ['shard', 0.08], ['pot', 0.06], ['forge1', 0.05]],
    look: { kind: 'human', armor: 0x376f32, cloth: 0x1d471a, trim: 0x2a8022, weapon: 'rand', helm: 'hood', eye: 0xffa800, metal: 0x589153, hunch: true },
    desc: 'Pilgrims who walked north toward the Crown and kept walking after they forgot why. They are hollow now, and angry at anything that is not.' },
  hound: { name: 'Gloamhound', rank: 'Common', region: 'The Hollow Reach', hp: 75, poise: 20, speed: 4, run: 7.6, turn: 8, aggro: 20, leash: 55, engage: 2.0, embers: 45, radius: 0.5, atks: ['bite', 'bite', 'pounce'], cd: [0.4, 1.4], drops: [['moss', 0.12]],
    look: { kind: 'hound', fur: 0x243823, fur2: 0x2c4b29, bone: 0xd8bf90, eye: 0xff001f },
    desc: 'Hounds of the dusk that hunt in threes. Their bones grow on the outside, as though they were trying to become armor.' },
  roadwarden: { name: 'Roadwarden', rank: 'Veteran', region: 'Road of Fallen Pillars', hp: 320, poise: 60, speed: 2.7, run: 4.8, turn: 5.5, aggro: 18, leash: 44, engage: 3.0, embers: 220, radius: 0.48, atks: ['sp1', 'sp1', 'sp3'], cd: [0.7, 1.8], drops: [['forge1', 0.3], ['moss', 0.2]], once: ['road_spear'],
    look: { kind: 'human', armor: 0x498e43, cloth: 0x22591d, trim: 0xb17f1e, weapon: { kind: 'spear', len: 2.0 }, shield: { w: 0.45, h: 0.6, col: 0x22591d }, helm: 'knight', eye: 0xffa800, metal: 0x96c0b6 },
    desc: 'Wardens who once kept the old road safe for pilgrims. They still challenge travellers, though they have forgotten the password, and the answer.' },
  elite: { name: 'Ashbound Captain', rank: 'Elite', region: 'Ashbound Ruins', hp: 620, poise: 120, speed: 2.8, run: 5.2, turn: 6, aggro: 18, leash: 40, engage: 2.9, embers: 620, radius: 0.55, atks: ['el1', 'el3', 'el4'], cd: [0.5, 1.6], once: ['greatsword', 'kite', 'ash_chest'], barY: 2.9,
    look: { kind: 'human', armor: 0x40524e, cloth: 0x6b0512, trim: 0xa5761a, weapon: { kind: 'sword', len: 1.35, wide: true }, shield: { w: 0.55, h: 0.9, col: 0x470911 }, helm: 'knight', eye: 0xffa800, scale: 1.28, metal: 0x80a49b },
    desc: 'Captain of the Ashbound, who swore to hold the ruins until the Crown was mended. The Crown did not mend. He holds them still.' },
  boss: { name: 'Vaelith, Warden of the Cinder Gate', short: 'Vaelith', rank: 'Great Enemy', region: 'The Cinder Gate', hp: 3000, poise: 320, speed: 3.0, run: 5.0, turn: 3.2, aggro: 99, leash: 999, engage: 6.0, embers: 6000, radius: 1.15, atks: [], cd: [0.5, 1.5], unique: true, arena: 'gate',
    moves: { near: ['bSweep', 'bSlam', 'bQuick'], mid: ['bSweep', 'bQuick', 'bLunge'], far: 'bLunge', nova: 'bNova', quick: 'bQuick' }, elem: 'fire',
    once: ['hammer', 'seal', 'seed', 'note_crown'],
    look: { kind: 'human', armor: 0xbff5e8, cloth: 0x810312, trim: 0xefa413, weapon: { kind: 'hammer', len: 1.7, head: 1 }, twoHand: true, helm: 'crown', eye: 0xffbe3f, eye2: 0xffa800, scale: 2.45, metal: 0xb2e5d9, capeLen: 1.4 },
    phase2: 'The Warden’s cinders flare', stagger: 'The Warden staggers', music: [73.4, 110, 146.8, 174.6, 87.3],
    desc: 'The last keeper of the Cinder Gate. When the Crown broke she would not leave her post, and the cinders took her instead of sleep. Her hammer has not stopped falling since.' },
  // ---- Mirewater Fen
  wretch: { name: 'Mire Wretch', rank: 'Common', region: 'Mirewater Fen', hp: 260, poise: 40, speed: 2.4, run: 4.2, turn: 5, aggro: 16, leash: 46, engage: 2.3, embers: 180, radius: 0.46, atks: ['husk1', 'husk3', 'husk2'], cd: [0.8, 2.0], mul: 1.35, elem: 'rot', sb: 22, drops: [['salve', 0.15], ['rot_pot', 0.08], ['moss', 0.12], ['forge1', 0.08]],
    look: { kind: 'human', armor: 0x556233, cloth: 0x354324, trim: 0x6b6b36, weapon: { kind: 'curved', len: 0.85, col: 0x7a8e4d }, helm: 'hood', eye: 0xc2fe3e, metal: 0x7a8e4d, hunch: true },
    desc: 'Villagers of the fen who drowned when the water rose and climbed back out wrong. The rot grows on them like moss on stone.' },
  stalker: { name: 'Fen Stalker', rank: 'Common', region: 'Mirewater Fen', hp: 170, poise: 22, speed: 4, run: 7.4, turn: 8, aggro: 20, leash: 55, engage: 2.0, embers: 130, radius: 0.5, atks: ['bite', 'bite', 'pounce'], cd: [0.5, 1.4], mul: 1.35, elem: 'rot', sb: 18, drops: [['salve', 0.1]],
    look: { kind: 'hound', fur: 0x415230, fur2: 0x556b3c, bone: 0xbcc985, eye: 0xbcff35, scale: 1.1 },
    desc: 'Long-legged hounds that hunt in the reeds. Their bite festers for days.' },
  reedguard: { name: 'Reedguard Sentinel', rank: 'Veteran', region: 'Mirewater Fen', hp: 520, poise: 70, speed: 2.6, run: 4.6, turn: 5.5, aggro: 18, leash: 42, engage: 3.0, embers: 420, radius: 0.5, atks: ['sp1', 'sp3', 'sp1'], cd: [0.6, 1.6], mul: 1.35, drops: [['forge1', 0.4], ['salve', 0.2]], once: ['reed_pike', 'bog_targe'],
    look: { kind: 'human', armor: 0x627c47, cloth: 0x32472b, trim: 0x9f9f52, weapon: { kind: 'spear', len: 2.1, col: 0x8b9f52 }, shield: { round: true, r: 0.32, col: 0x43592b }, helm: 'knight', eye: 0xc2fe3e, metal: 0x97b163 },
    desc: 'The fen’s militia, who guarded the stilt village from the water. The water won; they guard it anyway.' },
  fenwitch: { name: 'Fen Witch', rank: 'Veteran', region: 'Mirewater Fen', hp: 380, poise: 35, speed: 2.4, run: 4.0, turn: 6, aggro: 24, leash: 40, engage: 10, embers: 460, radius: 0.45, atks: ['bolt', 'bolt3'], melee: 'husk1', cd: [1.0, 2.2], mul: 1.35, elem: 'rot', sb: 30, drops: [['rot_pot', 0.35], ['salve', 0.3]], once: ['witch_sickle', 'fenward'],
    look: { kind: 'human', armor: 0x415230, cloth: 0x516b1f, trim: 0xa8c92f, weapon: { kind: 'curved', len: 0.7, col: 0x98b14d }, helm: 'hood', eye: 0xc1ff2e, metal: 0x98b14d, capeLen: 1.4 },
    desc: 'Wise women of the fen who tried to bargain with the rot. It agreed to their terms. They hurl it now, in bright green gouts, at anything that comes near.' },
  morrow: { name: 'Morrow, the Drowned Knight', short: 'Morrow', rank: 'Champion', region: 'Mirewater Fen', hp: 4200, poise: 220, speed: 2.9, run: 5.4, turn: 4.5, aggro: 22, leash: 60, engage: 3.4, embers: 9000, radius: 0.8, atks: ['el1', 'el3', 'el4', 'gh2'], cd: [0.5, 1.4], mul: 1.4, elem: 'rot', sb: 26, unique: true, field: true, barY: 3.6,
    once: ['drowned_blade', 'drown_head', 'drown_chest', 'drown_arms', 'drown_legs', 'seed', 'map_fen'],
    look: { kind: 'human', armor: 0x3f665c, cloth: 0x233c35, trim: 0x699f69, weapon: { kind: 'sword', len: 1.5, wide: true, col: 0x5d9384 }, twoHand: true, helm: 'knight', eye: 0x9bff8f, eye2: 0xd7ff07, scale: 1.6, metal: 0x5d9384, capeLen: 1.5 },
    phase2: 'Weed and water pour from Morrow’s armor', stagger: 'Morrow staggers', music: [65.4, 98, 130.8, 155.6, 82.4],
    desc: 'A knight of the Reach who rode into the fen to save a drowning village. He held the chapel door for three days. He is holding it still.' },
  // ---- Frostmantle Heights
  sentry: { name: 'Frostbitten Sentry', rank: 'Common', region: 'Frostmantle Heights', hp: 380, poise: 55, speed: 2.6, run: 4.6, turn: 5.5, aggro: 17, leash: 44, engage: 2.5, embers: 260, radius: 0.48, atks: ['el1', 'husk2', 'husk3'], cd: [0.7, 1.8], mul: 1.6, elem: 'frost', sb: 22, drops: [['draught', 0.15], ['rime_pot', 0.08], ['forge2', 0.06], ['forge1', 0.12]],
    look: { kind: 'human', armor: 0xb2e4d8, cloth: 0x324c76, trim: 0xc6fef1, weapon: { kind: 'sword', len: 1.0, col: 0xb7e0ff }, shield: { w: 0.45, h: 0.6, col: 0x58738e }, helm: 'knight', eye: 0x7bd4ff, metal: 0xb7e0ff },
    desc: 'Sentries of the mountain pass, frozen at their posts. The cold that killed them now does their fighting.' },
  rimewolf: { name: 'Rimewolf', rank: 'Common', region: 'Frostmantle Heights', hp: 210, poise: 26, speed: 4.2, run: 8, turn: 8, aggro: 22, leash: 60, engage: 2.0, embers: 170, radius: 0.55, atks: ['bite', 'pounce', 'bite'], cd: [0.4, 1.2], mul: 1.6, elem: 'frost', sb: 18, drops: [['draught', 0.1]],
    look: { kind: 'hound', fur: 0xb8ece0, fur2: 0xc7fff2, bone: 0xa4d2c7, eye: 0x3ac1ff, scale: 1.2 },
    desc: 'Great white wolves that come down from the peaks at dusk. Their breath freezes the air between their teeth.' },
  templar: { name: 'Hoarfrost Templar', rank: 'Veteran', region: 'Frostmantle Heights', hp: 820, poise: 110, speed: 2.5, run: 4.6, turn: 4.5, aggro: 18, leash: 42, engage: 3.0, embers: 760, radius: 0.6, atks: ['gh1', 'gh2', 'gh1'], cd: [0.7, 1.8], mul: 1.6, elem: 'frost', sb: 30, drops: [['forge2', 0.35], ['draught', 0.2]], once: ['frost_axe', 'rime_head'], barY: 2.8,
    look: { kind: 'human', armor: 0xc6fef1, cloth: 0x435d87, trim: 0x96bbe4, weapon: { kind: 'greataxe', len: 1.5, col: 0xa5cff1 }, twoHand: true, helm: 'knight', eye: 0x7bd4ff, scale: 1.25, metal: 0xa5cff1 },
    desc: 'Templars who swore to keep the mountain road open through the long winter. They swung their axes at the snow until the snow swung back.' },
  rimeseer: { name: 'Rime Seer', rank: 'Veteran', region: 'Frostmantle Heights', hp: 480, poise: 35, speed: 2.4, run: 4.0, turn: 6, aggro: 24, leash: 40, engage: 10, embers: 620, radius: 0.45, atks: ['bolt', 'bolt3'], melee: 'husk1', cd: [1.0, 2.0], mul: 1.6, elem: 'frost', sb: 32, drops: [['rime_grease', 0.35], ['draught', 0.3]], once: ['icicle_dagger', 'hearthstone'],
    look: { kind: 'human', armor: 0x85aad2, cloth: 0x1f386b, trim: 0xc7fff2, weapon: { kind: 'sword', len: 0.55, col: 0xc7fff2 }, helm: 'hood', eye: 0xa3e9ff, metal: 0xc7fff2, capeLen: 1.4 },
    desc: 'Seers who read the future in falling snow. They saw nothing but more snow, and went mad, and learned to throw it.' },
  ysolde: { name: 'Ysolde of the White Vigil', short: 'Ysolde', rank: 'Champion', region: 'The White Vigil', hp: 5200, poise: 200, speed: 3.2, run: 6, turn: 6, aggro: 22, leash: 60, engage: 3.0, embers: 12000, radius: 0.7, atks: ['cv1', 'el3', 'cv1', 'bolt3'], cd: [0.4, 1.2], mul: 1.65, elem: 'frost', sb: 28, unique: true, field: true, barY: 3.3,
    once: ['vigil_sword', 'vigil_head', 'vigil_chest', 'vigil_arms', 'vigil_legs', 'vigil_bell', 'map_heights', 'seed'],
    look: { kind: 'human', armor: 0xc7fff2, cloth: 0x637db1, trim: 0xc7fff2, weapon: { kind: 'sword', len: 1.2, col: 0xeef4fa }, shield: null, helm: 'crown', eye: 0x7bd4ff, eye2: 0xffffff, scale: 1.4, metal: 0xeef4fa, capeLen: 1.6 },
    phase2: 'The air around Ysolde freezes solid', stagger: 'Ysolde staggers', music: [82.4, 123.5, 164.8, 196, 98],
    desc: 'Lady of the White Vigil, who has kept the high wall for a hundred winters awaiting a relief that will never come. She will not let you pass. She will not let anyone pass.' },
  // ---- Orl, the Hollow City
  revenant: { name: 'Orlish Revenant', rank: 'Common', region: 'Orl, the Hollow City', hp: 330, poise: 45, speed: 2.7, run: 4.6, turn: 5.5, aggro: 16, leash: 44, engage: 2.3, embers: 220, radius: 0.46, atks: ['husk1', 'husk3', 'husk2'], cd: [0.7, 1.8], mul: 1.5, drops: [['moss', 0.15], ['gold_resin', 0.05], ['forge1', 0.12], ['knight_ember', 0.04]],
    look: { kind: 'human', armor: 0x617c76, cloth: 0x593c59, trim: 0x669f61, weapon: { kind: 'axe', col: 0x66a260 }, helm: 'hood', eye: 0xd2a3ff, metal: 0x66a260, hunch: true },
    desc: 'The citizens of Orl, who obeyed the Heir’s order to stay. They stayed so long they forgot how to do anything else.' },
  carrion: { name: 'Carrion Hound', rank: 'Common', region: 'Orl, the Hollow City', hp: 190, poise: 24, speed: 4.1, run: 7.8, turn: 8, aggro: 21, leash: 55, engage: 2.0, embers: 150, radius: 0.5, atks: ['bite', 'pounce', 'bite'], cd: [0.4, 1.3], mul: 1.5, drops: [['moss', 0.12]],
    look: { kind: 'hound', fur: 0x286b22, fur2: 0x387c32, bone: 0xe4c994, eye: 0xffa800, scale: 1.05 },
    desc: 'The hounds of Orl went feral when their masters went hollow. They are loyal still, to each other.' },
  courtier: { name: 'Hollow Courtier', rank: 'Veteran', region: 'Orl, the Hollow City', hp: 480, poise: 45, speed: 3.0, run: 5.4, turn: 7, aggro: 18, leash: 44, engage: 2.6, embers: 520, radius: 0.46, atks: ['cv1', 'cv1', 'cv3'], cd: [0.5, 1.4], mul: 1.5, drops: [['gold_resin', 0.25], ['forge1', 0.2]], once: ['court_sabre', 'orl_head', 'orl_chest', 'orl_arms', 'orl_legs'],
    look: { kind: 'human', armor: 0x9f699f, cloth: 0x592559, trim: 0xf5d28d, weapon: { kind: 'curved', len: 1.0, col: 0xb2e5d9 }, helm: 'knight', eye: 0xffce6f, metal: 0xb2e5d9 },
    desc: 'Nobles of Orl who still dance at a court that no longer meets. Their blades are as quick as their manners were slow.' },
  gilded: { name: 'Gilded Sentinel', rank: 'Veteran', region: 'Palace of the Hollow Heir', hp: 900, poise: 140, speed: 2.4, run: 4.2, turn: 4.5, aggro: 18, leash: 40, engage: 2.8, embers: 820, radius: 0.62, atks: ['gh1', 'husk1', 'gh2'], cd: [0.7, 1.8], mul: 1.55, drops: [['forge2', 0.35], ['gold_resin', 0.2]], once: ['gilded_mace', 'gilded_heater', 'gilded_head', 'gilded_chest', 'gilded_arms', 'gilded_legs'], barY: 2.9,
    look: { kind: 'human', armor: 0xd29620, cloth: 0x0a6b01, trim: 0xffc149, weapon: { kind: 'mace', len: 0.9, col: 0xf5b332 }, shield: { w: 0.52, h: 0.66, col: 0xd29620 }, helm: 'knight', eye: 0xffbe3f, scale: 1.3, metal: 0xf5b332 },
    desc: 'Guardians of the palace stair. They let no one up and no one down, and have done neither for a very long time.' },
  cassien: { name: 'Cassien, the Hollow Heir', short: 'Cassien', rank: 'Champion', region: 'Palace of the Hollow Heir', hp: 4800, poise: 180, speed: 3.4, run: 6.2, turn: 7, aggro: 22, leash: 60, engage: 2.8, embers: 11000, radius: 0.6, atks: ['cv1', 'cv1', 'cv3', 'bolt'], cd: [0.4, 1.1], mul: 1.55, elem: 'radiant', unique: true, field: true, barY: 3.0,
    once: ['heir_blade', 'heir_head', 'heir_chest', 'heir_arms', 'heir_legs', 'coin', 'pouch2', 'map_city', 'seed'],
    look: { kind: 'human', armor: 0x50366b, cloth: 0x449f3c, trim: 0xffc149, weapon: { kind: 'curved', len: 1.1, col: 0xffd686 }, helm: 'crown', eye: 0xffea7c, eye2: 0xffffff, scale: 1.3, metal: 0xffd686, capeLen: 1.6 },
    phase2: 'Cassien weeps light', stagger: 'Cassien staggers', music: [69.3, 103.8, 138.6, 164.8, 92.5],
    desc: 'Crowned the morning the Crown broke. He ordered his city to stay until it mended, and stayed himself, alone on his throne, ever since.' },
  // ---- The Crownlands
  cinderhound: { name: 'Cinder Hound', rank: 'Common', region: 'The Crownlands', hp: 300, poise: 30, speed: 4.4, run: 8.2, turn: 8, aggro: 22, leash: 60, engage: 2.0, embers: 320, radius: 0.55, atks: ['bite', 'pounce', 'bite'], cd: [0.4, 1.1], mul: 2.0, elem: 'fire', drops: [['crown_moss', 0.08], ['forge2', 0.06]],
    look: { kind: 'hound', fur: 0x361116, fur2: 0x590f18, bone: 0xffa903, eye: 0xffa800, scale: 1.25 },
    desc: 'Hounds whose bones caught fire when the Crown fell nearby. They have been burning ever since and do not seem to mind.' },
  crownguard: { name: 'Crownguard Knight', rank: 'Veteran', region: 'The Crownlands', hp: 1100, poise: 140, speed: 2.8, run: 5.2, turn: 5.5, aggro: 20, leash: 44, engage: 3.0, embers: 1200, radius: 0.6, atks: ['el1', 'el3', 'el4'], cd: [0.5, 1.4], mul: 2.1, elem: 'radiant', drops: [['forge3', 0.2], ['forge2', 0.3], ['crown_moss', 0.15]], once: ['crownguard_gs', 'crown_kite', 'crown_head', 'crown_chest', 'crown_arms', 'crown_legs'], barY: 2.9,
    look: { kind: 'human', armor: 0xf5b332, cloth: 0x8e0213, trim: 0xffe999, weapon: { kind: 'sword', len: 1.45, wide: true, col: 0xffc24c }, shield: { w: 0.58, h: 0.95, col: 0xe4a222 }, helm: 'crown', eye: 0xffea7c, scale: 1.3, metal: 0xffc24c },
    desc: 'Knights who stood beneath the Crown and did not kneel when it fell. They patrol the ashfields still, guarding the pieces.' },
  wraith: { name: 'Emberwraith', rank: 'Elite', region: 'The Crownlands', hp: 900, poise: 60, speed: 2.8, run: 5, turn: 6, aggro: 26, leash: 44, engage: 10, embers: 1500, radius: 0.5, atks: ['bolt3', 'bolt', 'bolt3'], melee: 'gh1', cd: [0.8, 1.8], mul: 2.1, elem: 'fire', drops: [['forge3', 0.25], ['grease', 0.4]], once: ['wraith_censer', 'wraith_head', 'wraith_chest', 'wraith_arms', 'wraith_legs', 'sigil'],
    look: { kind: 'human', armor: 0x362628, cloth: 0x7c000f, trim: 0xffa800, weapon: { kind: 'mace', len: 0.95, col: 0x6b131e, glow: 0xff001f }, helm: 'hood', eye: 0xffa800, metal: 0x6b131e, capeLen: 1.5 },
    desc: 'The censer-bearers of the Crown’s chapel. When the Crown fell they caught its embers in their censers, and the embers caught them.' },
  orvek: { name: 'Thane Orvek, Crown-Seneschal', short: 'Orvek', rank: 'Champion', region: 'The Crownlands', hp: 6800, poise: 260, speed: 2.9, run: 5.6, turn: 5, aggro: 24, leash: 60, engage: 3.4, embers: 18000, radius: 0.85, atks: ['sp1', 'sp3', 'gh1', 'el3'], cd: [0.4, 1.2], mul: 2.2, elem: 'radiant', unique: true, field: true, barY: 3.9,
    once: ['seneschal_glaive', 'girdle', 'pouch1', 'map_crown', 'seed', 'note_crown2'],
    look: { kind: 'human', armor: 0x269f1c, cloth: 0x471347, trim: 0xffc75b, weapon: { kind: 'halberd', len: 2.4, col: 0xffc75b }, twoHand: true, helm: 'knight', eye: 0xffea7c, eye2: 0xffffff, scale: 1.75, metal: 0xffc75b, capeLen: 1.6 },
    phase2: 'Orvek calls on the Crown’s light', stagger: 'Orvek staggers', music: [61.7, 92.5, 123.5, 146.8, 77.8],
    desc: 'Seneschal of the Crown’s household. Seventy-seven names were in his keeping; seventy-six are struck through. He guards the last.' },
  aurenne: { name: 'Aurenne, the Shattered Crown', short: 'Aurenne', rank: 'Great Enemy', region: 'The Shattered Dais', hp: 11000, poise: 380, speed: 3.3, run: 5.6, turn: 3.6, aggro: 99, leash: 999, engage: 6.4, embers: 50000, radius: 1.2, atks: [], cd: [0.4, 1.2], mul: 1.25, elem: 'radiant', unique: true, arena: 'crown',
    moves: { near: ['aSweep', 'aSlam', 'aQuick'], mid: ['aSweep', 'aQuick', 'aLunge', 'aVolley'], far: 'aVolley', far2: 'aLunge', nova: 'aNova', quick: 'aQuick' },
    once: ['crown_shard', 'aurenne_tear', 'crown_ember'],
    look: { kind: 'human', armor: 0xffd88d, cloth: 0xffd583, trim: 0xffe999, weapon: { kind: 'sword', len: 1.7, wide: true, col: 0xffe999, glow: 0xffbe3f }, twoHand: true, helm: 'crown', eye: 0xffefa3, eye2: 0xff001f, scale: 2.6, metal: 0xffe999, capeLen: 1.6 },
    phase2: 'The Crown’s shards blaze around Aurenne', stagger: 'Aurenne staggers', music: [55, 82.4, 110, 130.8, 164.8],
    desc: 'She held the Crown together with her own hands for as long as hands can hold anything. When it broke she kept the pieces. They are sharp. They are all she has left.' },
};

// ---------- titles ----------
// ---------- dungeon foes ----------
Object.assign(EDEF, {
  // Catacombs of the Unlit (beneath the Hollow Reach)
  bonewalker: { name: 'Bonewalker', rank: 'Common', region: 'Catacombs of the Unlit', hp: 170, poise: 30, speed: 2.7, run: 4.6, turn: 5.5, aggro: 15, leash: 30, engage: 2.3, embers: 95, radius: 0.42, atks: ['husk1', 'husk3', 'husk2'], cd: [0.6, 1.8], drops: [['grave_head', 0.04], ['grave_arms', 0.04], ['grave_legs', 0.04], ['forge1', 0.12], ['moss', 0.1]],
    look: { kind: 'human', armor: 0xb8ece0, cloth: 0x253624, trim: 0x6e9f6a, weapon: 'rand', helm: 'hood', eye: 0x4d96ff, metal: 0x7c9f97 },
    desc: 'The Unlit, buried without a lantern. Their bones climb out of the niches whenever someone carries a light past them, and try to put it out.' },
  gravecaller: { name: 'Gravecaller', rank: 'Veteran', region: 'Catacombs of the Unlit', hp: 300, poise: 30, speed: 2.4, run: 4, turn: 6, aggro: 22, leash: 30, engage: 10, embers: 300, radius: 0.44, atks: ['bolt', 'bolt3'], melee: 'husk1', cd: [1.0, 2.2], elem: 'frost', sb: 22, drops: [['grave_chest', 0.2], ['draught', 0.2]],
    look: { kind: 'human', armor: 0x455954, cloth: 0x253624, trim: 0x4d96ff, weapon: { kind: 'mace', len: 0.9, col: 0x47627c, glow: 0x0463c3 }, helm: 'hood', eye: 0x74bfff, metal: 0x74948d, capeLen: 1.4 },
    desc: 'Keepers of the catacomb who learned to call the dead by name. The dead answer with grave-cold, and so do they.' },
  cryptknight: { name: 'Crypt Knight', rank: 'Elite', region: 'Catacombs of the Unlit', hp: 760, poise: 130, speed: 2.6, run: 4.8, turn: 5.5, aggro: 16, leash: 28, engage: 2.9, embers: 900, radius: 0.55, atks: ['el1', 'el3', 'el4'], cd: [0.6, 1.6], drops: [['forge2', 0.4]], once: ['grave_head', 'grave_chest', 'grave_arms', 'grave_legs', 'seed'], barY: 2.9,
    look: { kind: 'human', armor: 0x536b65, cloth: 0x1c2422, trim: 0x99bfdb, weapon: { kind: 'sword', len: 1.3, wide: true, col: 0x9dc9bf }, shield: { w: 0.55, h: 0.85, col: 0x2a3633 }, helm: 'knight', eye: 0x74bfff, scale: 1.25, metal: 0x85aaa1 },
    desc: 'The honour guard of the ossuary. They were buried standing up, swords drawn, so that they would be ready. They were.' },
  ossric: { name: 'Ossric, Lord of the Ossuary', short: 'Ossric', rank: 'Dungeon Lord', region: 'Catacombs of the Unlit', hp: 3600, poise: 280, speed: 3.0, run: 5.2, turn: 3.6, aggro: 99, leash: 999, engage: 6.0, embers: 8000, radius: 1.05, atks: [], cd: [0.5, 1.4], mul: 1.05, elem: 'frost', sb: 18, unique: true, arena: 'catacomb',
    moves: { near: ['bSweep', 'bSlam', 'bQuick'], mid: ['bSweep', 'bLunge', 'oVolley'], far: 'oVolley', far2: 'bLunge', nova: 'bNova', quick: 'bQuick' },
    once: ['ossuary_gs', 'forge2', 'seed'],
    look: { kind: 'human', armor: 0xbff5e8, cloth: 0x202927, trim: 0x4d96ff, weapon: { kind: 'sword', len: 1.6, wide: true, col: 0xbff5e8, glow: 0x194b7c }, twoHand: true, helm: 'crown', eye: 0x74bfff, eye2: 0xc7fff2, scale: 2.2, metal: 0xb2e4d8, capeLen: 1.5 },
    phase2: 'The ossuary’s bones rise to Ossric’s call', stagger: 'Ossric staggers', music: [65.4, 98, 130.8, 155.6, 77.8],
    desc: 'The keeper of the catacombs, who counted every bone that came down the stair. When the counting ran past what a living mind could hold, he kept counting anyway.' },
  // The Sunken Cistern (beneath Mirewater Fen)
  siltleech: { name: 'Silt Leech', rank: 'Common', region: 'The Sunken Cistern', hp: 160, poise: 18, speed: 3.4, run: 6.4, turn: 7, aggro: 18, leash: 32, engage: 2.0, embers: 160, radius: 0.5, atks: ['bite', 'bite', 'pounce'], cd: [0.5, 1.4], mul: 1.35, elem: 'rot', sb: 20, drops: [['salve', 0.15], ['rot_pot', 0.1]],
    look: { kind: 'hound', fur: 0x435025, fur2: 0x516b1f, bone: 0xa8c92f, eye: 0xc1ff2e, scale: 1.05 },
    desc: 'Children of the Silt Mother. They have no eyes, only mouths, and they find you by the warmth of your blood.' },
  thrall: { name: 'Drowned Thrall', rank: 'Common', region: 'The Sunken Cistern', hp: 240, poise: 40, speed: 2.3, run: 4.0, turn: 5, aggro: 15, leash: 30, engage: 2.4, embers: 200, radius: 0.46, atks: ['husk2', 'husk1', 'gh1'], cd: [0.8, 2.0], mul: 1.35, elem: 'rot', sb: 16, drops: [['moss', 0.15], ['forge1', 0.15]],
    look: { kind: 'human', armor: 0x556043, cloth: 0x323c20, trim: 0x748e41, weapon: 'rand', helm: 'hood', eye: 0xc1ff2e, metal: 0x627c47, hunch: true },
    desc: 'Villagers who went down into the cistern to drive out the Silt Mother. She kept them, as she keeps everything.' },
  gorrow: { name: 'Gorrow, the Silt Mother', short: 'Gorrow', rank: 'Dungeon Lord', region: 'The Sunken Cistern', hp: 4800, poise: 240, speed: 3.4, run: 6.2, turn: 3.8, aggro: 99, leash: 999, engage: 5.0, embers: 11000, radius: 1.5, atks: [], cd: [0.5, 1.3], mul: 1.3, elem: 'rot', sb: 26, unique: true, arena: 'cistern',
    moves: { near: ['hbBite', 'hbBite', 'hbStomp'], mid: ['hbPounce', 'hbSpit', 'hbBite'], far: 'hbSpit', far2: 'hbPounce', nova: 'bNova', quick: 'hbBite' },
    once: ['silt_fang', 'mossheart', 'seed'],
    look: { kind: 'hound', fur: 0x35431e, fur2: 0x506620, bone: 0xcae488, eye: 0xc1ff2e, eye2: 0xff001f, scale: 2.7 },
    phase2: 'Gorrow’s brood swarms beneath her skin', stagger: 'Gorrow reels', music: [61.7, 92.5, 123.5, 146.8, 73.4],
    desc: 'A leech grown vast on the silt and the drowned. She does not hate you. She is only very, very hungry.' },
  // Hollowfrost Grotto (beneath Frostmantle Heights)
  shardling: { name: 'Shardling', rank: 'Common', region: 'Hollowfrost Grotto', hp: 260, poise: 60, speed: 2.8, run: 5.0, turn: 6, aggro: 16, leash: 30, engage: 2.3, embers: 260, radius: 0.44, atks: ['cv1', 'cv3', 'husk2'], cd: [0.6, 1.6], mul: 1.55, elem: 'frost', sb: 18, drops: [['rime_pot', 0.15], ['forge2', 0.1]],
    look: { kind: 'human', armor: 0x9ad9ff, cloth: 0x5e91c0, trim: 0xc7fff2, weapon: { kind: 'curved', len: 0.9, col: 0xb6e2ff, glow: 0x024c7c }, helm: 'knight', eye: 0x74bfff, metal: 0xade0ff },
    desc: 'Splinters of living ice that broke from a greater block. They walk like men because men were the last thing they saw.' },
  rimehulk: { name: 'Rime Hulk', rank: 'Elite', region: 'Hollowfrost Grotto', hp: 1400, poise: 200, speed: 2.2, run: 3.8, turn: 4, aggro: 16, leash: 28, engage: 3.0, embers: 1500, radius: 0.75, atks: ['gh1', 'gh2', 'el4'], cd: [0.8, 1.8], mul: 1.6, elem: 'frost', sb: 30, drops: [['forge2', 0.6]], once: ['rimewall', 'seed', 'forge2'], barY: 3.4,
    look: { kind: 'human', armor: 0x7fbbe8, cloth: 0x3c6e9f, trim: 0xc7fff2, weapon: { kind: 'hammer', len: 1.3, head: 1, col: 0xade0ff }, twoHand: true, helm: 'knight', eye: 0x74bfff, scale: 1.55, metal: 0xade0ff },
    desc: 'A great block of ice that learned to stand. It cannot run, and it does not need to.' },
  kaldrith: { name: 'Kaldrith, the Rime Colossus', short: 'Kaldrith', rank: 'Dungeon Lord', region: 'Hollowfrost Grotto', hp: 6400, poise: 360, speed: 2.8, run: 4.8, turn: 3.0, aggro: 99, leash: 999, engage: 6.0, embers: 15000, radius: 1.25, atks: [], cd: [0.6, 1.5], mul: 1.45, elem: 'frost', sb: 24, unique: true, arena: 'grotto',
    moves: { near: ['bSweep', 'bSlam', 'bQuick'], mid: ['bSweep', 'bQuick', 'bLunge'], far: 'bLunge', nova: 'bNova', quick: 'bQuick' },
    once: ['colossus_maul', 'forge3', 'seed'],
    look: { kind: 'human', armor: 0xa7e0ff, cloth: 0x2b5c8e, trim: 0xffffff, weapon: { kind: 'hammer', len: 1.8, head: 1.2, col: 0xb6e2ff, glow: 0x024c7c }, twoHand: true, helm: 'crown', eye: 0xa3e3ff, eye2: 0xffffff, scale: 2.6, metal: 0xb6e2ff, capeLen: 1.0 },
    phase2: 'Kaldrith’s ice splits and grows sharper', stagger: 'Kaldrith cracks', music: [58.3, 87.3, 116.5, 138.6, 69.3],
    desc: 'The block the White Vigil would not cut. The quarrymen carved a name on it so they would know which one to leave. It took the name, and then it took them.' },
  // The Gaol of Orl (beneath the Hollow City)
  chained: { name: 'Chained One', rank: 'Common', region: 'The Gaol of Orl', hp: 300, poise: 30, speed: 3.4, run: 6.6, turn: 7, aggro: 18, leash: 30, engage: 2.2, embers: 300, radius: 0.44, atks: ['cv1', 'cv1', 'husk2'], cd: [0.4, 1.3], mul: 1.5, drops: [['moss', 0.15], ['forge2', 0.08]],
    look: { kind: 'human', armor: 0x4e7c4a, cloth: 0x472024, trim: 0x7c9f97, weapon: 'rand', helm: 'hood', eye: 0xff0826, metal: 0x6f8e86, hunch: true },
    desc: 'Prisoners of Orl who were never released and never died. Their chains are the only thing about them that has not worn thin.' },
  jailer: { name: 'Gaoler of Orl', rank: 'Veteran', region: 'The Gaol of Orl', hp: 950, poise: 120, speed: 2.4, run: 4.4, turn: 4.5, aggro: 16, leash: 28, engage: 3.2, embers: 950, radius: 0.6, atks: ['sp1', 'sp3', 'gh1'], cd: [0.7, 1.7], mul: 1.55, elem: 'fire', drops: [['forge2', 0.35], ['grease', 0.25]], once: ['gaol_head', 'gaol_chest', 'gaol_arms', 'gaol_legs'], barY: 2.9,
    look: { kind: 'human', armor: 0x486b45, cloth: 0x6b0b16, trim: 0xe49703, weapon: { kind: 'halberd', len: 2.1, col: 0x467c41 }, helm: 'knight', eye: 0xffa800, scale: 1.2, metal: 0x6f8e86 },
    desc: 'The gaolers swallowed their keys when the Crown fell. Nothing has been let out since, and nothing will be.' },
  vesk: { name: 'Vesk, Keeper of Chains', short: 'Vesk', rank: 'Dungeon Lord', region: 'The Gaol of Orl', hp: 6000, poise: 300, speed: 3.1, run: 5.4, turn: 3.8, aggro: 99, leash: 999, engage: 6.0, embers: 14000, radius: 1.1, atks: [], cd: [0.4, 1.3], mul: 1.4, elem: 'fire', unique: true, arena: 'gaol',
    moves: { near: ['bSweep', 'bQuick', 'bSlam'], mid: ['bLunge', 'bSweep', 'vChain'], far: 'vChain', far2: 'bLunge', nova: 'bNova', quick: 'bQuick' },
    once: ['chain_halberd', 'pouch2', 'forge3'],
    look: { kind: 'human', armor: 0x455954, cloth: 0x7c000f, trim: 0xffa800, weapon: { kind: 'halberd', len: 2.6, col: 0x467c41, glow: 0x9f0013 }, twoHand: true, helm: 'knight', eye: 0xffa800, eye2: 0xffb31f, scale: 2.2, metal: 0x617c76, capeLen: 1.2 },
    phase2: 'Vesk’s chains glow white-hot', stagger: 'Vesk staggers', music: [69.3, 103.8, 138.6, 164.8, 82.4],
    desc: 'Chief gaoler of Orl. He swallowed every key in the city and keeps them still, in a stomach that has long since turned to iron.' },
});

let FAM_OF_EXTRA;
// ---------- dragons ----------
Object.assign(EDEF, {
  drake: { name: 'Ash Drake', rank: 'Elite', region: 'The Crownlands', hp: 1800, poise: 160, speed: 3.6, run: 7, turn: 4.5, aggro: 26, leash: 50, engage: 3.2, embers: 2600, radius: 1.0, atks: ['drBite', 'drBite', 'drBreath'], cd: [0.8, 1.8], mul: 1.9, elem: 'fire', drops: [['forge3', 0.5], ['grease', 0.4]], once: ['drake_scale', 'forge3'], barY: 3.2,
    look: { kind: 'hound', fur: 0x472024, fur2: 0x6b212a, bone: 0xf5c260, eye: 0xffa800, scale: 2.0, wings: true, wing: 0x590a13 },
    desc: 'Lesser dragons that roost on the fallen pieces of the Crown, drawn by its warmth. Their breath is a short furnace; their patience is shorter.' },
  wyrm: { name: 'Ysgarath, the Ashen Wyrm', short: 'Ysgarath', rank: 'Great Enemy', region: 'Frostmantle Heights', hp: 9500, poise: 400, speed: 3.6, run: 6.8, turn: 3.2, aggro: 32, leash: 80, engage: 6.0, embers: 30000, radius: 2.1, atks: ['dBite', 'dStomp', 'dBreath', 'dPounce', 'dBreath'], cd: [0.6, 1.5], mul: 1.55, elem: 'fire', unique: true, field: true, barY: 6.5,
    once: ['wyrm_heart', 'wyrm_cleaver', 'forge3', 'seed'],
    look: { kind: 'hound', fur: 0x362325, fur2: 0x592329, bone: 0xffcd6d, eye: 0xffa800, eye2: 0xff001f, scale: 4.2, wings: true, wing: 0x6b0512 },
    phase2: 'Ysgarath’s scales split, and fire pours through the cracks', stagger: 'The wyrm reels', music: [49, 73.4, 98, 116.5, 61.7],
    desc: 'The oldest thing in the mountains, older than the Vigil, older than the Crown. It slept in the high cold until the Crown fell and woke it with its light. It has not decided yet what to burn first.' },
});
FAM_OF_EXTRA = { drake: 'dragon', wyrm: 'dragon' };
// ---------- foe classes: each class takes extra damage from one element ----------
const FAMILY = {
  undead: { name: 'Undead', weak: 'radiant', desc: 'The restless dead. The Crown’s light unmakes them.' },
  beast: { name: 'Beast', weak: 'fire', desc: 'Hounds, wolves and worse. Every beast fears fire.' },
  knight: { name: 'Knight', weak: 'rot', desc: 'Sworn soldiers in heavy armor. Rot eats through mail where steel cannot.' },
  sorcerer: { name: 'Sorcerer', weak: 'frost', desc: 'Casters who keep their distance. Frost slows the hands that cast.' },
  construct: { name: 'Construct', weak: 'fire', desc: 'Things of ice, stone or gold that learned to move. Heat cracks them.' },
  spirit: { name: 'Spirit', weak: 'frost', desc: 'Embers and ghosts given form. Cold snuffs them.' },
  abomination: { name: 'Abomination', weak: 'radiant', desc: 'Things that should not have grown. Pure light burns them.' },
  dragon: { name: 'Dragon', weak: 'frost', desc: 'Winged wyrms whose breath is fire. Frost slows the furnace in their chests, and a strong Resolve lets you shrug off half their breath.' },
  highborn: { name: 'Highborn', weak: null, desc: 'Lords, champions and wardens of the old Crown. They have no single weakness.' },
};
const FAM_OF = { husk: 'undead', hound: 'beast', roadwarden: 'knight', elite: 'knight', boss: 'highborn', wretch: 'undead', stalker: 'beast', reedguard: 'knight', fenwitch: 'sorcerer', morrow: 'undead',
  sentry: 'knight', rimewolf: 'beast', templar: 'knight', rimeseer: 'sorcerer', ysolde: 'highborn', revenant: 'undead', carrion: 'beast', courtier: 'knight', gilded: 'construct', cassien: 'highborn',
  cinderhound: 'beast', crownguard: 'knight', wraith: 'spirit', orvek: 'highborn', aurenne: 'highborn',
  bonewalker: 'undead', gravecaller: 'sorcerer', cryptknight: 'undead', ossric: 'undead', siltleech: 'abomination', thrall: 'undead', gorrow: 'abomination',
  shardling: 'construct', rimehulk: 'construct', kaldrith: 'construct', chained: 'abomination', jailer: 'knight', vesk: 'knight' };
Object.assign(FAM_OF, FAM_OF_EXTRA);
Object.keys(EDEF).forEach(k => { EDEF[k].fam = FAM_OF[k] || 'highborn'; });

const TITLES = [
  { id: 'unkindled', name: 'Unkindled', desc: 'One who has not yet rested at a lantern.', cond: () => true },
  { id: 'bearer', name: 'Lantern-bearer', desc: 'Kindled five lanterns.', cond: () => SHRINES.filter(s => s.lit).length >= 5 },
  { id: 'gatebreaker', name: 'Gatebreaker', desc: 'Felled Vaelith, Warden of the Cinder Gate.', cond: () => felled.has('boss') },
  { id: 'fenwalker', name: 'Fenwalker', desc: 'Felled Morrow, the Drowned Knight.', cond: () => felled.has('morrow') },
  { id: 'rimebound', name: 'Rimebound', desc: 'Felled Ysolde of the White Vigil.', cond: () => felled.has('ysolde') },
  { id: 'heirslayer', name: 'Heir-slayer', desc: 'Felled Cassien, the Hollow Heir.', cond: () => felled.has('cassien') },
  { id: 'housebane', name: 'Bane of the Household', desc: 'Felled Thane Orvek, Crown-Seneschal.', cond: () => felled.has('orvek') },
  { id: 'hunter', name: 'Ember-hunter', desc: 'Felled 150 foes.', cond: () => kills >= 150 },
  { id: 'ascendant', name: 'Ascendant', desc: 'Reached level 40.', cond: () => pLevel() >= 40 },
  { id: 'delver', name: 'Delver', desc: 'Felled a Dungeon Lord.', cond: () => ['ossric', 'gorrow', 'kaldrith', 'vesk'].some(t => felled.has(t)) },
  { id: 'deepwarden', name: 'Warden of the Deep', desc: 'Felled all four Dungeon Lords.', cond: () => ['ossric', 'gorrow', 'kaldrith', 'vesk'].every(t => felled.has(t)) },
  { id: 'wyrmslayer', name: 'Wyrmslayer', desc: 'Felled Ysgarath, the Ashen Wyrm.', cond: () => felled.has('wyrm') },
  { id: 'crownbreaker', name: 'Crownbreaker', desc: 'Felled Aurenne, the Shattered Crown.', cond: () => felled.has('aurenne') },
];

// ---------- tutorials (journal) ----------
const TUTORIALS = [
  ['Stamina', ['Attacking, rolling, sprinting and guarding all draw on stamina, the green bar beneath your health.', 'It refills when you stop. With none left you cannot attack or roll, so leave yourself a little.']],
  ['Rolling', ['Press Space to roll. For a moment during the roll, attacks pass straight through you.', 'Heavier equipment makes the roll slower and that moment shorter. Check your equip load on the Status screen.']],
  ['Guarding', ['Hold right-click or L to raise your guard. A shield blocks far more damage than a bare weapon.', 'Each blocked blow costs stamina. Run out and your guard breaks, leaving you open.']],
  ['Lock-on', ['Press Q or middle-click to lock on to the foe in front of you. You keep facing it while you move and strafe.', 'Press again to release.']],
  ['Lanterns', ['Rest at a lantern to restore your health and flasks. Resting also returns fallen foes to the world.', 'From a lantern you can level up, travel to other kindled lanterns, strengthen your Cinder Flask and reinforce your armaments.']],
  ['Embers', ['Felling foes earns embers. Spend them at a lantern to raise your attributes or reinforce your armaments.', 'If you fall, your embers stay where you died. Return and reclaim them. Die again first, and they are gone.']],
  ['Equip load', ['Everything you equip has weight. Under 30% of your capacity you roll lightly; over 70% your roll turns heavy; over 100% you cannot roll at all.', 'Endurance raises your capacity.']],
  ['Strength requirements', ['Each armament lists the Strength it needs. Wield one without enough Strength and it deals far less damage.']],
  ['Quick items', ['Press R to use the quick item shown at the bottom left, and C to cycle through your quick items.', 'Register tools to your quick items from the Equipment or Inventory menu.']],
  ['Poise', ['Armor grants poise. With enough of it, lighter blows no longer stagger you, so you can finish a swing while being hit.']],
  ['Ailments', ['Some foes carry rot or frost. Each blow builds up the ailment; the meter appears under your stamina.', 'When rot takes hold it eats your health for a while. When frost takes hold it strikes all at once and slows your stamina. Fenroot Salve cures rot; Hearthfire Draught cures frost.']],
  ['Reinforcement', ['Forgestones found across the world reinforce armaments at a lantern, up to +9. Each step raises attack power by a tenth.']],
  ['Foe ranks', ['Foes are ranked Common, Veteran, Elite, Champion and Great Enemy. Champions roam the open world and do not return once felled. Great Enemies wait behind mist.', 'Felled foes are recorded in the Bestiary in your Journal.']],
  ['Map fragments', ['Each region has a map fragment, usually held by its champion. Regions you have walked, or hold a fragment for, appear on your map.']],
  ['Dungeons', ['Stone doorways in each region lead down into dungeons. Each has its own lantern, its own foes and a Dungeon Lord waiting behind the mist at its deepest point.', 'Interact with the stair in the first chamber to climb back to the surface.']],
  ['Foe classes', ['Every foe belongs to a class: Undead, Beast, Knight, Sorcerer, Construct, Spirit, Abomination or Highborn.', 'Each class except the Highborn takes far more damage from one element. Check the Bestiary in your journal, then grease your blade to match.']],
  ['Dice and saving throws', ['Every blow you land rolls a d20. A natural 20 is a critical hit for double damage. High Dexterity widens the range: 19–20 at 20 Dexterity, 18–20 at 30.', 'Dragon breath calls for a Resolve saving throw: d20 plus your Resolve modifier plus a level bonus against the breath’s difficulty. Succeed and you take half damage.', 'Your Status screen shows each attribute’s modifier and your armor class.']],
  ['Water', ['Wading through shallow water slows you. The fen is full of it.']],
];


// ---------- rarity: derived from where an item comes from ----------
const RARITY = [
  { name: 'Common', col: '#a4d2c7' }, { name: 'Uncommon', col: '#73df6b' }, { name: 'Rare', col: '#3197ff' },
  { name: 'Epic', col: '#ac5cff' }, { name: 'Legendary', col: '#ffa800' }, { name: 'Mythic', col: '#ff1a36' },
  { name: 'Relic', col: '#1ffee6' }, { name: 'Ascended', col: '#ff61ca' }, { name: 'Crown-forged', col: '#ffea7c' },
];
(() => {
  const byRank = { 'Veteran': 2, 'Elite': 3, 'Champion': 5, 'Dungeon Lord': 6, 'Great Enemy': 7 };
  Object.values(ITEMS).forEach(it => { it.rar = it.cat === 'talisman' ? 3 : it.elem ? 1 : it.cat === 'armor' && it.set !== 'wand' && it.set !== 'husk' ? 1 : 0; });
  Object.values(EDEF).forEach(d => (d.once || []).forEach(id => { const it = ITEMS[id]; if (it && it.cat !== 'key' && it.cat !== 'tool' && it.cat !== 'mat') it.rar = Math.max(it.rar, byRank[d.rank] || 2); }));
  Object.values(ITEMS).forEach(it => { if (it.set && ITEMS[it.set + '_chest']) it.rar = Math.max(it.rar, ITEMS[it.set + '_chest'].rar); });
  ['crown_shard', 'aurenne_tear', 'wyrm_heart', 'wyrm_cleaver'].forEach(id => ITEMS[id].rar = 8);
  ITEMS.forge1.rar = 0; ITEMS.forge2.rar = 2; ITEMS.forge3.rar = 4; ITEMS.knight_ember.rar = 2; ITEMS.crown_ember.rar = 5; ITEMS.crown_moss.rar = 3;
  Object.values(ITEMS).forEach(it => { if (it.cat === 'key') it.rar = it.id.startsWith('pouch') ? 4 : -1; });
})();
// effective rarity (1-9 shown to the player): reinforcement lifts an armament one tier per three levels
const rarOf = id => { const it = ITEMS[id]; if (!it || it.rar < 0) return -1; return Math.min(8, it.rar + (it.cat === 'weapon' && typeof upg !== 'undefined' ? Math.floor((upg[id] || 0) / 3) : 0)); };

// ---------- kingdoms: each macro region is an old realm ----------
const KINGDOMS = {
  core: { name: 'The Reach Marches', desc: 'Border-march of the old Crown, where the pilgrim roads begin. Its capital was Emberhold.' },
  fen: { name: 'Mirewater Dominion', desc: 'A drowned realm of stilt-towns and chapels, ruled from the water by the Drowned Knights.' },
  heights: { name: 'Vigil Kingdom of Frostmantle', desc: 'A mountain kingdom whose only duty was to watch the passes. It is still watching.' },
  city: { name: 'Kingdom of Orl', desc: 'The richest realm under the Crown, and the first to empty. Its heir still keeps the throne warm.' },
  crown: { name: 'The Crown Domain', desc: 'Land held by the Crown itself. Where the Crown fell, the domain burns.' },
};
// ---------- merchants ----------
const MERCHANTS = [
  { id: 'hesk', name: 'Hesk the Ember-trader', town: [7, 196], greet: ['Another one walking north? Good. The road needs feet on it.', 'I trade in what the husks leave behind. Embers for goods, goods for embers. Fair as the road.'],
    stock: [['pot', 60, 10], ['moss', 90, 10], ['grease', 140, 6], ['forge1', 300, 12], ['note_merchant', 50, 1], ['knight_ember', 2200, 2]] },
  { id: 'corra', name: 'Corra the Smith', town: [-8, 204], smith: true, greet: ['Steel’s steel, ember or no ember. Bring me stones and I’ll make it sing.', 'Reinforcing’s cheaper at my anvil than at any lantern. Ask anyone. Well. Ask me.'],
    stock: [['forge1', 260, 20], ['forge2', 1250, 6], ['grease', 140, 8], ['rime_grease', 220, 6]] },
  { id: 'maud', name: 'Maud of the Stilts', at: 4, greet: ['Mind the water. It minds you.', 'Salves, pots, the good mud. You’ll want all three before the chapel.'],
    stock: [['salve', 180, 10], ['rot_pot', 200, 10], ['draught', 220, 8], ['forge1', 300, 15], ['forge2', 1400, 4], ['charm', 2500, 1]] },
  { id: 'orsolo', name: 'Orsolo, Last Merchant of Orl', at: 10, greet: ['A customer! A living one! Forgive me, it has been a very long time.', 'Everything is for sale. The city was for sale too, once. Nobody bought it.'],
    stock: [['gold_resin', 400, 10], ['rime_pot', 300, 10], ['forge2', 1200, 10], ['forge3', 5000, 4], ['knight_ember', 2000, 3], ['coin', 6000, 1], ['seed', 8000, 2]] },
];
// ---------- world tiers ----------
const WORLD_TIERS = [
  { name: 'World Tier I', hp: 1, dmg: 1, ember: 1, drop: 1, desc: 'The world as you found it.' },
  { name: 'World Tier II', hp: 1.4, dmg: 1.25, ember: 1.35, drop: 1.15, desc: 'Foes are tougher and hit harder. Embers and drops are more plentiful.', unlock: 'Fell Vaelith at the Cinder Gate' },
  { name: 'World Tier III', hp: 1.9, dmg: 1.5, ember: 1.75, drop: 1.3, desc: 'The cinders burn hotter. So do the rewards.', unlock: 'Fell two Dungeon Lords' },
  { name: 'World Tier IV', hp: 2.6, dmg: 1.8, ember: 2.3, drop: 1.5, desc: 'Only the hardened should walk here.', unlock: 'Fell Thane Orvek' },
  { name: 'World Tier V', hp: 3.5, dmg: 2.2, ember: 3, drop: 1.75, desc: 'The world at the end of the Crown. Every foe is a trial.', unlock: 'Fell Aurenne, the Shattered Crown' },
];
const tierUnlocked = i => [true, felled.has('boss'), ['ossric', 'gorrow', 'kaldrith', 'vesk'].filter(t => felled.has(t)).length >= 2, felled.has('orvek'), felled.has('aurenne')][i];

// ---------- character creation ----------
const ORIGINS = [
  { id: 'wanderer', name: 'Wanderer', desc: 'A traveller who has walked every road but the one north. Balanced in all things.', st: { vig: 12, end: 11, str: 12, dex: 11, res: 10, lore: 10 },
    inv: { longsword: 1, heater: 1, wand_head: 1, wand_chest: 1, wand_arms: 1, wand_legs: 1, pot: 3, moss: 2 }, eq: { rh: 'longsword', lh: 'heater', head: 'wand_head', chest: 'wand_chest', arms: 'wand_arms', legs: 'wand_legs' } },
  { id: 'vanguard', name: 'Vanguard', desc: 'A soldier of the old road-wardens. Strong, sturdy and slow to fall.', st: { vig: 13, end: 12, str: 14, dex: 9, res: 12, lore: 7 },
    inv: { road_spear: 1, heater: 1, wand_head: 1, ash_chest: 1, wand_arms: 1, wand_legs: 1, moss: 3 }, eq: { rh: 'road_spear', lh: 'heater', head: 'wand_head', chest: 'ash_chest', arms: 'wand_arms', legs: 'wand_legs' } },
  { id: 'duelist', name: 'Duelist', desc: 'A blade for hire who trusts speed over steel. Light armor, quick hands.', st: { vig: 10, end: 13, str: 9, dex: 15, res: 10, lore: 10 },
    inv: { pilgrim_knife: 1, buckler: 1, husk_head: 1, husk_chest: 1, husk_arms: 1, husk_legs: 1, pot: 2, grease: 2 }, eq: { rh: 'pilgrim_knife', lh: 'buckler', head: 'husk_head', chest: 'husk_chest', arms: 'husk_arms', legs: 'husk_legs' } },
  { id: 'emberseer', name: 'Ember-seer', desc: 'A scholar of the lanterns who reads the cinders. Lore sharpens every flame they carry.', st: { vig: 10, end: 10, str: 10, dex: 11, res: 11, lore: 16 },
    inv: { hatchet: 1, wand_chest: 1, wand_legs: 1, grease: 4, pot: 4, moss: 2 }, eq: { rh: 'hatchet', lh: null, head: null, chest: 'wand_chest', arms: null, legs: 'wand_legs' } },
  { id: 'penitent', name: 'Penitent', desc: 'One who walks north with nothing, to atone for something they will not name. The hardest road.', st: { vig: 9, end: 9, str: 10, dex: 10, res: 13, lore: 8 },
    inv: { hatchet: 1, moss: 1 }, eq: { rh: 'hatchet', lh: null, head: null, chest: null, arms: null, legs: null } },
];
const LINEAGES = [
  { id: 'human', name: 'Human', bonus: { vig: 1, end: 1, res: 1 }, trait: 'Adaptable', tdesc: 'Earn 10% more embers.' },
  { id: 'elf', name: 'Elf', bonus: { dex: 2, lore: 1 }, trait: 'Fey-sighted', tdesc: 'Frost builds up 30% slower.' },
  { id: 'dwarf', name: 'Dwarf', bonus: { res: 2, str: 1 }, trait: 'Stout', tdesc: 'Equip load capacity is 15% higher.' },
  { id: 'halfling', name: 'Halfling', bonus: { dex: 2, res: 1 }, trait: 'Lucky', tdesc: 'Critical hits on a 19 or 20.' },
  { id: 'orc', name: 'Orc-blooded', bonus: { str: 2, vig: 1 }, trait: 'Relentless', tdesc: 'Attack power rises by 15% below 40% HP.' },
  { id: 'dragon', name: 'Dragon-blooded', bonus: { str: 2, lore: 1 }, trait: 'Ember-scaled', tdesc: 'Fire damage taken is reduced by 30%.' },
];
const LOOKS = {
  cloth: [['Road grey', 0x2b3850], ['Ash red', 0x6b0512], ['Fen green', 0x3a4e29], ['Vigil white', 0x9dc9bf], ['Orl violet', 0x592559], ['Crown gold', 0x119f05]],
  trim: [['Brass', 0xc99123], ['Iron', 0x66837c], ['Silver', 0xb5e8dc], ['Gold', 0xfeb82f], ['Copper', 0xd28e09]],
  skin: [['Weathered', 0x324b2f], ['Fair', 0x599f53], ['Dusk', 0x286b22], ['Pale', 0xb8a277]],
  build: [['Slight', 0.92], ['Standard', 1], ['Broad', 1.08]],
};
const NAME_POOL = ['Aldric', 'Bryn', 'Caelan', 'Dara', 'Edda', 'Faolan', 'Garran', 'Hesper', 'Ione', 'Jorah', 'Kestrel', 'Lioren', 'Maelis', 'Neve', 'Orrin', 'Perrin', 'Quill', 'Rhosyn', 'Soren', 'Tamsin', 'Ulric', 'Vesna', 'Wren', 'Yselle'];

// ---------- ember spirits: offline companions (up to three, for a party of four) ----------
const ALLIES = [
  { id: 'brannoc', name: 'Brannoc the Shieldbearer', role: 'Guardian', hp: 1, power: 0.55, speed: 4.2, range: 2.6, cd: 1.5, ranged: false,
    look: { kind: 'human', armor: 0x9dc9bf, cloth: 0x194b7c, trim: 0xf5b332, weapon: { kind: 'sword', len: 1.05 }, shield: { w: 0.55, h: 0.85, col: 0x1f386b }, helm: 'knight', eye: 0x74bfff, metal: 0xa7d6cb },
    desc: 'A spirit of an old road-warden who never stopped guarding travellers. Steady, patient, hard to move.' },
  { id: 'iselde', name: 'Iselde the Huntress', role: 'Striker', hp: 1, power: 0.7, speed: 5.4, range: 3.2, cd: 1.0, ranged: false,
    look: { kind: 'human', armor: 0x356b31, cloth: 0x386b1f, trim: 0xc99123, weapon: { kind: 'spear', len: 2.0 }, helm: 'hood', eye: 0x74bfff, metal: 0x8ab1a8 },
    desc: 'A hunter of the fen who died chasing something she never named. She is quick, and she does not miss twice.' },
  { id: 'wren', name: 'Old Mother Wren', role: 'Ember-caster', hp: 1, power: 0.6, speed: 3.6, range: 14, cd: 2.0, ranged: true,
    look: { kind: 'human', armor: 0x593c3f, cloth: 0x7c0615, trim: 0xffa800, weapon: { kind: 'mace', len: 0.8, col: 0x6b131e, glow: 0xff001f }, helm: 'hood', eye: 0x74bfff, metal: 0x6b131e, capeLen: 1.4 },
    desc: 'A lantern-keeper who learned to throw what she tended. Her embers find their mark from a long way off.' },
];

// ---------- version & credits ----------
const ENGINE_VERSION = { name: 'Bloom Engine', version: '0.4.1', renderer: 'three.js r' + THREE.REVISION, logo: 'assets/art/ashforge-engine.png' };
const VERSION = {
  name: 'Bloomveil', subtitle: 'An original action RPG', codename: 'Bloomveil',
  major: 1, minor: 3, patch: 0, channel: 'release', build: 130, buildId: 'BV-1.3.0+b130.20261214',
  date: '2026-12-14', saveFormat: 2,
};
VERSION.string = `${VERSION.major}.${VERSION.minor}.${VERSION.patch}-${VERSION.channel}`;
const CHANGELOG = [
  ['1.3.0 "Lay of the Land" · build 130', ['Every zone gets its own landscape: rivers with causeway bridges, six lakes, five waterfalls, nine caves with loot, and landmarks in every region and frontier. Day/night cycle with stars, and regional weather (petal rain, spore fog, frostbloom snow, pollen storm).']],
  ['1.2.0 "Villages of the Veil" · build 120', ['Seven new settlements: Coral Cove, Saltveil Reef Port, Glasshollow, Moonroot Boughs, Pearlwell Oasis, Starfall Spires, Orchid Crown City, each with its own Bloom Lantern. World dressed with the 13 Bloomveil meshes. All art shipped as real files in assets/.']],
  ['1.1.0 "Settlements & Seeds" · build 110', ['Towns, villages, cities and world detail. Procedural world seed. Professions. Jump + D-pad + Unstuck button. Elden Ring-style UI. Online/offline modes. Error fixes.']],
  ['1.0.0 "Bloomveil" · build 100', ['Full Bloomveil reskin, x8 open world, all assets in-game, combat FX, RPG systems, patch notes.']],
  ['0.4.1-dev · build 401', ['Four illustrated creature profiles and additional combat tutorials. The standalone browser edition includes the room-based Ashforge Arena.']],
  ['0.4.0-dev “Ashforge” · build 400', ['Five save slots, class specializations, talents, and progression up to level 100.', 'Buildup-based ailments, timed buffs, and additional armament and armor families.', 'Expeditions, world texture replacements, and reskinned artwork.', 'Three new overworld zones with lanterns, landmarks, and illustrated champions.']],
  ['0.3.0-dev “Underdeep” · build 312', ['An original generative soundtrack of 30 tracks: a title theme, region and town themes, four dungeon themes, eleven boss themes, rest, vendor, victory, defeat and credits music. Tracks crossfade as you travel. Listen in Credits & Version › Soundtrack.', 'Four dungeons, each with a Dungeon Lord: the Catacombs of the Unlit, the Sunken Cistern, Hollowfrost Grotto and the Gaol of Orl.', 'Foe classes (Undead, Beast, Knight, Sorcerer, Construct, Spirit, Abomination, Highborn), each weak to one element.', 'A world six times larger: Mirewater Fen, Frostmantle Heights, Orl the Hollow City and the Crownlands expansion.', 'Bloom, tone mapping, sky reflections, sharper shadows and a resolution setting.', 'PlayStation and Xbox controller support, with matching button prompts and vibration.', 'Reinforcement, talisman pouches, titles and a bestiary.']],
  ['0.2.0 “Lanterns” · build 207', ['Title screen, pause menu, equipment, inventory, status, map, journal, settings, lantern menus, level up and saving.']],
  ['0.1.0 “First Ember” · build 101', ['The Hollow Reach, the road north and Vaelith at the Cinder Gate.']],
];
const CREDITS = [
  ['ArkansasIo · Project owner and lead', ['Project direction and feature decisions.']],
  ['Claude Code (Anthropic) · Original development assistance', ['Original game design and browser code, initial world construction, and procedural audio.']],
  ['Aura · RPG and multiplayer development assistance', ['Class loadouts, levels 1–100, talents, inventory and equipment, save slots, combat effects, expeditions, frontier zones, creature profiles, and the standalone online arena.']],
  ['Aura · Art and branding assistance', ['Ashbound Realms cover and asset reskins, world textures, creature portraits, and Ashforge Engine branding.']],
  ['Engine and rendering', [ENGINE_VERSION.name + ' ' + ENGINE_VERSION.version + ' handles gameplay, world systems, and the interface. Rendering uses three.js (MIT licence).']],
  ['Music and sound', ['30 original tracks and procedural sound effects synthesized with the Web Audio API.']],
  ['Type', ['Cinzel · EB Garamond (SIL Open Font Licence)']],
  ['World, story and characters', ['Original to Bloomveil, previously titled Cinderveil / Ashbound Realms.']],
  ['Design references', ['Elden Ring by FromSoftware and Bandai Namco informed the starting class archetypes and armament families.', 'World of Warcraft by Blizzard Entertainment informed the four frontier creature archetypes.']],
  ['Thanks', ['Everyone who walks the old road north']],
];

// ---------- settings ----------
const SET_KEY = 'cinderveil.settings.v1';
const SAVE_KEY = 'cinderveil.save.v1';
const SET_DEF = { foeDmg: 0, lockSwitch: true, dmgNums: true, enemyBars: true, hud: true, sens: 5, invX: false, invY: false, camDist: 1, fov: 60, bright: 5, shadows: 2, draw: 1, res: 2, bloom: true, pad: 0, rumble: true, vMaster: 7, vMusic: 6, vSfx: 8, vAmb: 5 };
const SETTINGS = {
  Game: [
    { k: 'foeDmg', label: 'Foe damage', ch: ['Normal', 'Reduced'], desc: 'Reduced lowers all damage you take by a third.' },
    { k: 'lockSwitch', label: 'Auto-target on kill', ch: ['Off', 'On'], bool: true, desc: 'When a locked-on foe falls, lock on to the next one nearby.' },
    { k: 'dmgNums', label: 'Damage numbers', ch: ['Off', 'On'], bool: true, desc: 'Show the damage you deal next to a foe’s health bar.' },
    { k: 'enemyBars', label: 'Foe health bars', ch: ['Off', 'On'], bool: true, desc: 'Show health bars above foes you have struck or locked on to.' },
    { k: 'hud', label: 'HUD', ch: ['Off', 'On'], bool: true, desc: 'Show health, stamina, quick items and embers on screen.' },
  ],
  Camera: [
    { k: 'sens', label: 'Camera speed', min: 1, max: 10, step: 1, desc: 'How quickly the camera turns with the mouse or touch.' },
    { k: 'invX', label: 'Invert horizontal', ch: ['Off', 'On'], bool: true, desc: 'Reverse left and right camera movement.' },
    { k: 'invY', label: 'Invert vertical', ch: ['Off', 'On'], bool: true, desc: 'Reverse up and down camera movement.' },
    { k: 'camDist', label: 'Camera distance', ch: ['Near', 'Standard', 'Far'], desc: 'How far the camera sits behind you.' },
    { k: 'fov', label: 'Field of view', min: 50, max: 80, step: 5, desc: 'The width of your view, in degrees.' },
  ],
  Display: [
    { k: 'bright', label: 'Brightness', min: 1, max: 10, step: 1, desc: 'Overall screen brightness.' },
    { k: 'shadows', label: 'Shadow quality', ch: ['Off', 'Low', 'High'], desc: 'Lower settings run faster on modest hardware.' },
    { k: 'res', label: 'Resolution', ch: ['Performance', 'Balanced', 'High'], desc: 'Rendering resolution. High draws at your screen’s full sharpness; lower settings run faster.' },
    { k: 'bloom', label: 'Bloom', ch: ['Off', 'On'], bool: true, desc: 'A soft glow around fire, embers and bright light.' },
    { k: 'draw', label: 'Draw distance', ch: ['Near', 'Standard', 'Far'], desc: 'How far away the world is drawn. Nearer runs faster.' },
  ],
  Controller: [
    { k: 'pad', label: 'Button prompts', ch: ['Automatic', 'PlayStation', 'Xbox'], desc: 'Which controller’s button symbols to show. Automatic picks them from the connected controller.' },
    { k: 'rumble', label: 'Vibration', ch: ['Off', 'On'], bool: true, desc: 'Controller vibration when you strike, are struck or guard.' },
  ],
  Sound: [
    { k: 'vMaster', label: 'Master volume', min: 0, max: 10, step: 1, desc: 'Volume of all sound.' },
    { k: 'vMusic', label: 'Music', min: 0, max: 10, step: 1, desc: 'Volume of the boss music.' },
    { k: 'vSfx', label: 'Sound effects', min: 0, max: 10, step: 1, desc: 'Volume of combat and menu sounds.' },
    { k: 'vAmb', label: 'Ambience', min: 0, max: 10, step: 1, desc: 'Volume of the wind.' },
  ],
};

// ---------- loading-screen tips ----------
const { ARMAMENT_FAMILIES, ARMOR_SETS, STARTING_CLASSES } = cinderveilHost.catalog;
const armamentId = (family, variant = 0) => `arm_${family}_${variant}`;
const ARMAMENT_PROFILES = {
  dagger: [36, 1.40, -.55, .66, .66, 1.6, 'sword', .50],
  sword: [53, 1.10, 0, .95, 1, 3.8, 'sword', 1.08],
  curved: [51, 1.20, .08, .85, .88, 3.4, 'curved', 1.06],
  greatsword: [76, .84, .55, 1.3, 1.6, 8.5, 'sword', 1.55],
  axe: [57, 1.06, -.18, .95, 1.15, 4.2, 'axe', .90],
  greataxe: [83, .78, .32, 1.4, 1.85, 10.5, 'greataxe', 1.50],
  mace: [59, .99, -.16, 1.03, 1.35, 5, 'mace', .90],
  hammer: [88, .74, .35, 1.48, 2, 11.5, 'hammer', 1.62],
  spear: [54, 1.05, .78, .92, 1, 4.8, 'spear', 1.98],
  halberd: [67, .92, .88, 1.15, 1.4, 7, 'halberd', 2.06],
};
const PROJECTILE_FAMILIES = {
  throwing_blade: [18, 21], light_bow: [26, 23], bow: [33, 23], greatbow: [41, 26],
  crossbow: [30, 27], ballista: [43, 25], staff: [25, 21], seal: [22, 17], perfume: [8, 12],
};
const MODELS_BY_FAMILY = {
  light_bow: 'bow', bow: 'bow', greatbow: 'bow', crossbow: 'crossbow', ballista: 'crossbow',
  staff: 'staff', seal: 'seal', torch: 'staff', fist: 'fist', claw: 'claw', beast_claw: 'claw',
  hand_to_hand: 'fist', whip: 'whip', reaper: 'reaper', perfume: 'seal',
  katana: 'curved', great_katana: 'curved', twinblade: 'twinblade',
};
const CATALOG_GEAR = [];
for (const [family, label, profile, subtype, first, second] of ARMAMENT_FAMILIES) {
  const elemental = family === 'staff' ? 'frost' : family === 'seal' ? 'radiant' : ['torch', 'perfume'].includes(family) ? 'fire' : null;
  const heavy = family.startsWith('colossal_') || ['great_spear', 'heavy_thrusting_sword', 'ballista', 'greatbow'].includes(family);
  const shades = [0xa5d3c8, 0xd5a343, 0x98c8e8, 0xa8d8cc];
  if (profile !== 'shield' && !WCLASS[family]) {
    const base = WCLASS[profile];
    WCLASS[family] = { ...base, name: label, scaleKey: profile };
  }
  [first, second].forEach((name, variant) => {
    const id = armamentId(family, variant);
    const color = shades[(CATALOG_GEAR.length / 2 + variant * 2) % shades.length | 0];
    const desc = `${subtype} from the realms. ${variant ? 'Infused for stronger elemental strikes.' : 'Forged for dependable handling.'}`;
    if (profile === 'shield') {
      const guard = { small_shield: [.57, .8, 1.7], medium_shield: [.77, 1, 4], greatshield: [.94, 1.65, 10], thrusting_shield: [.82, 1.2, 6] }[family];
      const [block, stability, weight] = guard;
      S(id, name, { icon: family === 'small_shield' ? 'buckler' : family === 'greatshield' ? 'tower' : 'kite',
        guard: block + variant * .03, stab: stability + variant * .14, weight: weight + variant,
        model: { round: family === 'small_shield', r: .28, w: family === 'greatshield' ? .7 : .54, h: family === 'small_shield' ? .55 : .95, col: color },
        thrust: family === 'thrusting_shield', tint: hexCss(color), desc });
    } else {
      const [dmg, spd, range, st, poise, weight, kind, length] = ARMAMENT_PROFILES[profile];
      const elem = elemental || (variant ? (heavy ? 'fire' : 'frost') : null);
      W(id, family, name, {
        dmg: Math.round(dmg * (heavy ? 1.17 : 1) + variant * 8 - (PROJECTILE_FAMILIES[family] ? 8 : 0)),
        spd: spd * (heavy ? .82 : 1), range: range + (heavy || family === 'whip' ? .40 : 0), st: st * (heavy ? 1.20 : 1),
        poise: poise * (heavy ? 1.30 : 1), weight: weight + (heavy ? 4 : 0) + variant, req: (heavy ? 17 : 8) + variant * 4,
        elem, ed: elem ? 16 + variant * 8 : 0, projectile: PROJECTILE_FAMILIES[family], tint: hexCss(color), desc,
        model: { kind: MODELS_BY_FAMILY[family] || kind, len: length * (heavy ? 1.25 : 1), col: color, wide: profile === 'greatsword', glow: elem && variant ? color : 0 },
      });
    }
    Object.assign(ITEMS[id], { id, family, familyName: label, subtype, rar: variant ? 3 : 1, catalog: true });
    CATALOG_GEAR.push(id);
  });
}
for (const [id, name, type, col, cloth, weight, abs, poise] of ARMOR_SETS) {
  const set = 'gear_' + id;
  const pieces = ['Helm', 'Armor', 'Gloves', 'Greaves'].map(piece => name + ' ' + piece);
  armorSet(set, name, pieces, { col, cloth, weight, abs, poise, descs: pieces.map(piece => piece + ' of the ' + name + ' set.') });
  for (const slot of Object.keys(ARMOR_SPLIT)) {
    const key = set + '_' + slot;
    Object.assign(ITEMS[key], { id: key, subtype: type, rar: type.startsWith('Heavy') ? 3 : 1, catalog: true });
    CATALOG_GEAR.push(key);
  }
}
const CLASS_ATTRS = ['vig', 'end', 'str', 'dex', 'res', 'lore'];
for (const [id, name, desc, stats, weapon, shield, armor, specializations] of STARTING_CLASSES) {
  const eq = { rh: armamentId(weapon), lh: shield ? armamentId(shield) : null };
  Object.keys(ARMOR_SPLIT).forEach(slot => { eq[slot] = 'gear_' + armor + '_' + slot; });
  const inv = Object.fromEntries(Object.values(eq).filter(Boolean).map(id => [id, 1]));
  if (id === 'samurai') inv[armamentId('light_bow')] = 1;
  if (id === 'prisoner') inv[armamentId('staff')] = 1;
  if (id === 'confessor') inv[armamentId('seal')] = 1;
  ORIGINS.push({ id, name, desc, eq, inv, specializations, st: Object.fromEntries(CLASS_ATTRS.map((key, index) => [key, stats[index]])) });
}
const effectStock = [
  ['lantern_vow', 'Lantern Oath Token', 'talisman', '#ffc555', 'Grants Lantern Vow for 45s.', 240],
  ['iron_ward', 'Ironbark Lozenge', 'jar', '#c2f9eb', 'Reduces damage taken by 20% for 40s.', 170],
  ['green_resolve', 'Green Resolve Herb', 'moss', '#8de383', 'Increases stamina recovery by 35% for 40s.', 130],
  ['ember_renewal', 'Ember Renewal Cordial', 'vial', '#ffbb36', 'Restores 1% maximum health per second for 25s.', 190],
  ['blood_salt', 'Red Binding Salt', 'jar', '#ff455b', 'Clears hemorrhage buildup.', 100],
  ['clearwake', 'Clearwake Tonic', 'vial', '#cba5ff', 'Clears sleep and madness.', 140],
  ['grave_salt', 'Grave-Salt Pastille', 'jar', '#e387e8', 'Clears death blight buildup.', 160],
  ['blood_oil', 'Crimson Weapon Oil', 'grease', '#ff455b', 'Adds hemorrhage buildup to weapon hits for 40s.', 200],
  ['venom_oil', 'Adder Oil', 'grease', '#93da4b', 'Adds poison buildup to weapon hits for 40s.', 170],
  ['dusk_oil', 'Dusk Oil', 'grease', '#aa90ff', 'Adds sleep buildup to weapon hits for 40s.', 210],
  ['frenzy_oil', 'Goldvein Oil', 'grease', '#ffb526', 'Adds madness buildup to weapon hits for 40s.', 210],
];
for (const [id, name, icon, tint, desc, price] of effectStock){
  U(id, name, icon, tint, desc, desc);
  MERCHANTS[0].stock.push([id, price, 12]);
}
MERCHANTS[0].stock.push(['salve', 180, 12], ['draught', 220, 12]);
for (const [type, ailment, amount] of [
  ['hound', 'bleed', 34], ['stalker', 'poison', 34], ['courtier', 'sleep', 35],
  ['wraith', 'blight', 30], ['cinderhound', 'madness', 28],
]){
  EDEF[type].ailment = ailment; EDEF[type].sb = amount;
}
const BORDER_CREATURES = [
  ['murkgill', 'Murkgill Skirmisher', 'Murloc', 'Saltveil Coast', 'stalker', 'poison', 32, 0x518666,
    'Draw a skirmisher away from the pack. Keep Fenroot Salve ready if you take repeated bites.'],
  ['rookfang', 'Rookfang Raider', 'Gnoll', 'The Hollow Reach', 'husk', 'bleed', 38, 0x3e7739,
    'Let the raider finish its heavy swing before counterattacking. Red Binding Salt clears hemorrhage buildup.'],
  ['wicknose', 'Wicknose Emberkeeper', 'Kobold', 'Glassfire Barrens', 'fenwitch', 'madness', 32, 0x388631,
    'Use a pillar to break sight of the caster, then close the gap. Clearwake Tonic clears madness.'],
  ['silkcarapace', 'Silkcarapace Sentinel', 'Nerubian', 'Starfall Basin', 'rimehulk', 'frost', 38, 0x50498c,
    'Use short attacks and save enough stamina to roll. Hearthfire Draught clears frost and prevents more buildup.'],
];
for (const [id, name, archetype, region, source, ailment, sb, metal, tactic] of BORDER_CREATURES){
  const base = EDEF[source];
  EDEF[id] = { ...base, name, archetype, region, ailment, sb, tactic, unique: false, once: null,
    desc: 'A ' + archetype.toLowerCase() + ' adapted to ' + region + '.',
    look: { ...base.look, armor: metal, fur: metal, metal } };
}
TUTORIALS.push(
  ['Read an encounter', ['Check the journal for the enemy’s profile and weakness. Foes with a shield or heavy poise need sustained pressure, while casters are easiest to interrupt while winding up.']],
  ['Manage buildup', ['Ailment meters fill before an effect takes hold. Back away to let buildup decay or use a curative from your quick slots. Frost, poison, rot, hemorrhage, sleep, madness and blight have different effects.']],
  ['Build a role', ['A Bulwark survives on guard and health. Vanguard and Blade Dancer favor close-range pressure. Wayfarer and Arcanist can build around ranged attacks. Warden talents favor recovery.']],
  ['Choose an expedition', ['Dungeons end with a guardian. Raids are multi-foe waves with ember spirits. Towers advance floor by floor. Trials have a clock. Use the Expedition menu to return to your entry point.']],
);
const TIPS = Object.keys(ITEMS).filter(id => ['weapon', 'shield', 'talisman', 'tool'].includes(ITEMS[id].cat) || ITEMS[id].slot === 'chest');

// ---------- Bloomveil update / patch notes ----------
const GAME_VERSION = '1.3.0';
const PATCH_NOTES = [
  { version: '1.3.0', name: 'Lay of the Land', date: '2026-12-14', notes: [
    'Rivers: the Petalrun, the frozen Rimeflow, the Moonrill and the Molten Glassrun, with causeway bridges where roads cross.',
    'Lakes: Petalmere, Rimeglass Tarn (frozen), the Golden Mere, the Moonpool and the pools under Orl\'s falls.',
    'Waterfalls off rock cliffs at Petalmere, Rimeglass Tarn, both sides of Orl and the Moonpool.',
    'Nine caves, one per region and frontier, each with something to find.',
    'Landmarks: Standing Stones, Arch of the Old Road, Sunken Arches, the Drowned Elder, Rime Spires, Isles of the Broken Moon, sea stacks and the Wreck of the Pearl Gull, the Fallen Star crater, the Obsidian Field, the Capwood, sandstone arches and the Buried Colossus.',
    'Lily pads and reeds across the fen and the coast; coral reefs in the shallows.',
    'Day and night: the sun crosses the sky over 24 minutes, with dawn, dusk and a starry night.',
    'Weather by region: petal rain, spore fog, frostbloom snow and pollen storms.',
    'Every lake, river, cave and landmark shows its name when you arrive.',
  ]},
  { version: '1.2.0', name: 'Villages of the Veil', date: '2026-12-14', notes: [
    'Coral Cove: shell houses, docks, boats and tide pools on the Saltveil coast.',
    'Saltveil Reef Port: harbour wall, ships and the Drowned Bell.',
    'Glasshollow: glass conservatories and crystal gardens in the Heights.',
    'Moonroot Boughs: treehouses, rope bridges and glowing mushrooms.',
    'Pearlwell Oasis: pond, coral palms, tents and a well shrine.',
    'Starfall Spires: crystal towers and the fallen observatory.',
    'Orchid Crown City: walled palace, golden avenue and pollen fields.',
    'Seven new Bloom Lanterns for fast travel; settlements show their name and play town music.',
    'Flowers, trees, mushrooms, crystals, pines, rocks, lantern posts and statues from the Bloomveil meshes.',
  ]},
  { version: '1.0.0', name: 'Bloomveil', date: '2026-12-14', notes: [
    'Full Bloomveil reskin: cover, world assets, terrain, monsters, props.',
    'Open world at Elden Ring scale: x8 world, 11.5 km across.',
    'Spectral stag mount, Bloom Lanterns, map fragments, field bosses.',
    'Asset art in-world: region murals, monster banners, dungeon art.',
    'Combat FX: petal bursts, spore trails, parry flash, death bloom.',
    'Title/menus match the original; no overlap on phone/tablet.',
    'PS5, Xbox, mouse + keyboard, and touch controls.',
  ]},
];
