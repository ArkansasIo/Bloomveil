// Bloomveil offline mode: cache game shell + code for offline play.
const CACHE = 'bloomveil-v1.3.0';
const CORE = ['./', './index.html', './src/style.css', './src/game.js', './src/data.js',
  './src/engine.js', './src/world.js', './src/ui.js', './src/systems.js',
  './src/art.js', './src/catalog.js', './src/effects.js', './src/rpg.js',
  './src/expeditions.js', './src/story.js', './src/music.js', './assets/cinderveil-cover.jpg',
  './src/assets-data.js', './src/aura-kit/media.js', './src/aura-kit/kit.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    const copy = res.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
    return res;
  }).catch(() => caches.match('./index.html'))));
});
