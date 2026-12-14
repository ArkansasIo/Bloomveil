import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { asset } from 'aura-kit/media.js';
import { createArt } from './art.js';
import * as rpg from './rpg.js';
import * as catalog from './catalog.js';
import * as effects from './effects.js';

// Underdeep's classic scripts share global declarations and run in this order.
const scriptUrls = [
  new URL('./data.js', import.meta.url),
  new URL('./engine.js', import.meta.url),
  new URL('./world.js', import.meta.url),
  new URL('./expeditions.js', import.meta.url),
  new URL('./story.js', import.meta.url),
  new URL('./music.js', import.meta.url),
  new URL('./systems.js', import.meta.url),
  new URL('./ui.js', import.meta.url),
];

// Bloomveil standalone storage (replaces Aura host state with localStorage).
const storage = window.AuraSlice?.state || {
  async get(key) { try { const v = localStorage.getItem(key); return { value: v == null ? undefined : JSON.parse(v) }; } catch { return { value: undefined }; } },
  async set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} },
};
const [settings, save, slots] = await Promise.allSettled([
  storage?.get('cinderveil.settings.v1'),
  storage?.get('cinderveil.save.v1'),
  storage?.get(rpg.SAVE_SLOTS_KEY),
]);
window.THREE = THREE;
window.cinderveilHost = {
  asset, art: createArt(asset), storage, settings: settings.value?.value,
  rpg, catalog, effects, saves: rpg.createSaveBook(storage, slots.value?.value, save.value?.value),
  EffectComposer, RenderPass, UnrealBloomPass, OutputPass,
};

for (const url of scriptUrls) {
  await new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = url.href;
    script.onload = resolve;
    script.onerror = () => reject(new Error('Could not load ' + url.pathname));
    document.head.append(script);
  });
}
