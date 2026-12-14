'use strict';

const EXPEDITION_LABELS = { dungeon: 'Chamber', raid: 'Wave', tower: 'Floor', trial: 'Round' };
const EXPEDITION_THEMES = {
  core: [0x535965, 0xffad6e, ['husk', 'hound', 'roadwarden'], 'catacomb'],
  fen: [0x475447, 0xaecb76, ['wretch', 'stalker', 'fenwitch'], 'cistern'],
  heights: [0x536d87, 0xa7dfff, ['sentry', 'rimewolf', 'rimeseer'], 'grotto'],
  city: [0x67595f, 0xcba0dc, ['revenant', 'carrion', 'courtier'], 'gaol'],
  crown: [0x4b434c, 0xff8754, ['crownguard', 'cinderhound', 'wraith'], 'gaol'],
};

function clearExpeditionStage(){
  const run = expedition;
  if (!run?.root) return;
  const geometries = new Set(), materials = new Set();
  run.root.traverse(object => {
    if (!object.isMesh) return;
    geometries.add(object.geometry);
    materials.add(object.material);
  });
  scene.remove(run.root);
  geometries.forEach(geometry => geometry.dispose());
  materials.forEach(material => material.dispose());
  for (const foe of run.foes){
    scene.remove(foe.mesh);
    const index = enemies.indexOf(foe);
    if (index >= 0) enemies.splice(index, 1);
    // Rig geometry belongs to this enemy. Some small rig materials are shared.
    foe.mesh.traverse(object => { if (object.isMesh) object.geometry.dispose(); });
  }
  for (let i = drops.length - 1; i >= 0; i--){
    if (Math.abs(drops[i].x - run.ox) > 40) continue;
    scene.remove(drops[i].mesh); drops.splice(i, 1);
  }
  run.foes = [];
  run.root = null;
  lockT = null;
  clearProjectiles();
}

function clearExpedition(){
  clearExpeditionStage();
  expedition = null;
}

function startExpedition(def){
  const camp = { x: P.pos.x, z: P.pos.z, yaw: P.yaw, region: currentRegion };
  Menu.closeAll(true);
  loading(() => {
    const ox = 2160;
    expedition = {
      ...def, rewardIndex: cinderveilHost.rpg.EXPEDITIONS.indexOf(def), camp, ent: camp, ox, x0: ox - 45, x1: ox + 45, stage: 0, foes: [],
      region: { id: def.id, macro: def.macro, name: def.name, dun: true }, timeLeft: def.time,
    };
    buildExpeditionStage();
    if (def.type === 'raid' && !party.length) summonSpirits(ALLIES.map(ally => ally.id).slice(0, 3));
    showArea(def.name, EXPEDITION_LABELS[def.type] + ' 1 · ' + def.stages);
  }, 900, def.macro);
}

function buildExpeditionStage(){
  const run = expedition;
  clearExpeditionStage();
  const [stone, glow, pool] = EXPEDITION_THEMES[run.macro];
  const room = run.root = new THREE.Group();
  room.position.x = run.ox;
  scene.add(room);
  const section = run.variant + run.stage;
  const raid = run.type === 'raid', tower = run.type === 'tower';
  const w = run.width = (raid ? 34 : tower ? 20 : 24) + section % 4 * 2;
  const d = run.depth = (tower ? 24 : 30) + (section * 3 % 5) * 2;
  const floor = mat(stone, { map: terrainMaterials[run.macro].map, roughness: .95 });
  const wall = mat(stone, { map: BMAT.stone.map, roughness: .9 });
  const trim = mat(new THREE.Color(stone).multiplyScalar(1.5), { metalness: .5 });
  const flame = new THREE.MeshStandardMaterial({ color: glow, emissive: glow, emissiveIntensity: 1.35 });
  function block(x, y, z, width, height, depth, material){
    const part = box(width, height, depth, material);
    part.position.set(x, y, z); room.add(part);
    part.receiveShadow = true;
    return part;
  }
  const ground = block(0, -.3, 0, w, .6, d, floor);
  const uv = ground.geometry.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / 4, uv.getY(i) * d / 4);
  const h = tower ? 5 : 6 + section % 3;
  for (const side of [-1, 1]){
    block(side * w / 2, h / 2, 0, .8, h, d, wall);
    for (let z = -d / 2 + 3; z < d / 2 - 1; z += 5 + section % 3){
      const x = side * (w / 2 - 1);
      block(x, h / 2, z, 1.2, h, 1.4, trim);
      block(x - side * .65, 2.6, z, .28, .54, .28, flame);
    }
    block(0, h / 2, side * d / 2, w, h, .8, wall);
  }
  for (let i = 0; i < 3; i++){
    const z = -d / 2 + 2.5 - i * .5;
    block(0, .03 + i * .1, z, 3.8, .13 + i * .2, .6, trim);
  }
  run.portal = block(0, 1.7, -d / 2 + 1.8, 2.4, 3.3, .11, flame);
  run.portal.visible = false;
  run.exit = { x: run.ox, z: -d / 2 + 2 };
  run.ready = false;
  const final = run.stage + 1 === run.stages;
  const count = raid ? 4 + run.stage % 3 : 2 + section % 3;
  for (let i = 0; i < count; i++){
    const guardian = final && i === 0;
    const role = guardian ? 2 : (i + section) % pool.length;
    const foe = new Enemy(pool[role], run.ox + (i - (count - 1) / 2) * 3.5, -d * .22 + (i % 2) * 4, 0);
    foe.expeditionFoe = true; foe.expeditionGuardian = guardian;
    const scale = (1 + run.tier * .12 + run.stage * .09) * (guardian ? 2.4 : .85);
    foe.def = { ...foe.def, name: guardian ? run.name + ' Guardian' : foe.def.name, leash: 90, drops: guardian ? null : foe.def.drops };
    foe.maxHp = foe.hp = Math.round(foe.maxHp * scale);
    foe.mul *= 1 + run.stage * .09;
    if (guardian) foe.rig.root.scale.multiplyScalar(1.25);
    foe.setState('chase');
    run.foes.push(foe);
  }
  placePlayer(run.ox, d / 2 - 3.5);
}

function exitExpedition(){
  if (!expedition) return;
  const camp = expedition.camp;
  clearExpedition();
  placePlayer(camp.x, camp.z, camp.yaw);
  currentRegion = null;
  writeSave();
}

function updateExpedition(dt){
  const run = expedition;
  if (!run || !P.alive || run.complete) return;
  if (run.time && (run.timeLeft -= dt) <= 0){
    exitExpedition();
    showBig('TRIAL FAILED', 'red', 'Time expired', 3);
    return;
  }
  if (run.ready || run.foes.some(foe => !foe.dead)) return;
  run.ready = true;
  run.portal.visible = true;
  if (run.stage + 1 < run.stages){
    showToast(run.type === 'raid' ? 'Wave defeated. Reach the gate for the next wave.' : EXPEDITION_LABELS[run.type] + ' cleared. Reach the gate to continue.');
    return;
  }
  run.complete = true;
  if (!expeditionsCleared.has(run.id)){
    expeditionsCleared.add(run.id);
    for (let i = 0; i < 3 && run.rewardIndex * 3 + i < CATALOG_GEAR.length; i++){
      obtain(CATALOG_GEAR[((run.rewardIndex * 3 + i) * 17) % CATALOG_GEAR.length]);
    }
    gainEmbers(250 * (run.tier + 1) * run.stages);
    writeSave();
  }
  sfx.victory();
  showBig(run.type.toUpperCase() + ' CLEARED', 'gold', run.name, 4);
}

function expeditionPrompt(){
  const run = expedition;
  if (!run?.ready || Math.hypot(P.pos.x - run.exit.x, P.pos.z - run.exit.z) > 3.5) return '';
  if (run.complete) return 'Return to the surface';
  return run.type === 'tower' ? 'Ascend to the next floor' : 'Enter the next ' + EXPEDITION_LABELS[run.type].toLowerCase();
}
