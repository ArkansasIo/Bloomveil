// Each sheet is ordered left to right, top to bottom.
const ARMORY = [
  'dagger', 'sword', 'curved', 'greatsword',
  'axe', 'greataxe', 'mace', 'hammer',
  'spear', 'halberd', 'shield', 'buckler',
  'kite', 'tower', 'helm', 'chest',
];
const RELICS = [
  'arms', 'legs', 'talisman', 'flask',
  'pot', 'grease', 'moss', 'shard',
  'jar', 'vial', 'stone', 'seed',
  'note', 'frag', 'ember', 'lock',
];
const MENUS = ['equip', 'pouch', 'status', 'map', 'book', 'skull', 'keys', 'gear', 'party'];
const LOCATIONS = ['core', 'fen', 'heights', 'city', 'crown', 'catacomb', 'cistern', 'grotto', 'gaol'];
const BESTIARY = ['undead', 'beast', 'knight', 'sorcerer', 'construct', 'spirit', 'abomination', 'dragon', 'highborn'];
const PEOPLE = ['human', 'elf', 'dwarf', 'halfling', 'orc', 'dragon', 'brannoc', 'iselde', 'wren'];
const NAMED = [
  'boss', 'aurenne', 'morrow', 'ysolde',
  'cassien', 'orvek', 'ossric', 'gorrow',
  'kaldrith', 'vesk', 'wyrm', 'elite',
  'hesk', 'corra', 'maud', 'orsolo',
];
const SPIRIT_CROPS = {
  brannoc: { x: 120 / 512, y: 350 / 512, side: 112 / 512 },
  iselde: { x: 238 / 512, y: 350 / 512, side: 126 / 512 },
  wren: { x: 369 / 512, y: 347 / 512, side: 140 / 512 },
};

function sheet(path, columns, subjects, crops = {}) {
  return {
    name: path.split('.')[0],
    path: 'assets/art/' + path,
    columns,
    tiles: new Map(subjects.map((id, index) => [id, index])),
    crops,
  };
}

const armory = sheet('armory.jpg', 4, ARMORY);
const relics = sheet('relics.jpg', 4, RELICS);
const menus = sheet('menu-icons.jpg', 3, MENUS);
const locations = sheet('locations.jpg', 3, LOCATIONS);
const bestiary = sheet('bestiary.jpg', 3, BESTIARY);
const people = sheet('people.jpg', 3, PEOPLE, SPIRIT_CROPS);
const named = sheet('named-characters.jpg', 4, NAMED);
const creatureArt = sheet('frontier-creatures.jpg', 2, ['murkgill', 'rookfang', 'wicknose', 'silkcarapace']);
const frontierArt = new Map(['saltveil', 'starfall', 'glassfire', 'moonroot', 'sable'].map(id => [id, sheet(id + '.jpg', 1, [id])]));
const northernArt = sheet('northern-monsters.jpg', 2, ['moonroot_warden', 'sable_warden', 'mooncap_prowler', 'dune_wraith']);
const frontierPortraits = new Map(['saltveil', 'starfall', 'glassfire'].map(id => [id + '_warden', sheet(id + '-warden.jpg', 1, [id + '_warden'])]));
const icons = new Map([armory, relics, menus].flatMap(source => [...source.tiles.keys()].map(id => [id, source])));

export function createArt(asset) {
  const requested = new Set();
  const ready = new Set();
  function imageUrl(source) {
    const url = asset(source.path);
    if (requested.has(source.name)) return url;
    requested.add(source.name);
    const image = new Image();
    image.src = url;
    image.decode().then(() => {
      ready.add(source.name);
      document.documentElement.dataset.artReady = [...ready].join(' ');
    }).catch(() => {});
    return url;
  }

  function draw(source, id, className, styles = '', fallback = '') {
    if (!source?.tiles.has(id)) return fallback;
    const index = source.tiles.get(id);
    const columns = source.columns;
    const crop = source.crops[id] ?? {
      x: index % columns / columns,
      y: Math.floor(index / columns) / columns,
      side: 1 / columns,
    };
    const x = crop.side === 1 ? 50 : crop.x / (1 - crop.side) * 100;
    const y = crop.side === 1 ? 50 : crop.y / (1 - crop.side) * 100;
    const scale = crop.side === 1 ? 'cover' : 100 / crop.side + '%';
    const url = imageUrl(source);
    return `<span class="art ${className}" data-sheet="${source.name}" data-art="${id}" style="${styles}" aria-hidden="true">${fallback}<span class="art-tile" style="background-image:url('${url}');background-size:${scale};background-position:${x}% ${y}%"></span></span>`;
  }

  return {
    icon(id, size, tint, fallback) {
      const accent = /^#[\da-f]{3,8}$/i.test(tint) ? tint : 'transparent';
      return draw(icons.get(id), id, 'art-icon', `--art-size:${size}px;--art-accent:${accent}`, fallback);
    },
    location: id => draw(frontierArt.get(id) || locations, id, 'art-location'),
    enemy: (id, family) => draw(frontierPortraits.get(id) || named, id, 'art-portrait') || draw(northernArt, id, 'art-portrait') || draw(creatureArt, id, 'art-portrait') || draw(bestiary, family, 'art-portrait'),
    person: id => draw(named, id, 'art-portrait') || draw(people, id, 'art-portrait'),
  };
}
