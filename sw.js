/* Richmond Explore service worker: offline app shell + cached map tiles */
const VERSION = 'rx-v7';
const SHELL = [
  '/', '/index.html', '/css/app.css', '/js/app.js', '/js/data.js', '/js/places-data.js', '/js/places-zh.js', '/js/content-zh.js', '/js/i18n.js', '/js/areas.js',
  '/vendor/maplibre-gl.js', '/vendor/maplibre-gl.css', '/manifest.webmanifest',
  '/assets/richmond-logo.png', '/assets/apple-touch-icon.png', '/assets/icon-192.png'
];
const TILE_CACHE = 'rx-tiles-v1';
const MAX_TILES = 600;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== TILE_CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

async function trimTiles() {
  const c = await caches.open(TILE_CACHE);
  const keys = await c.keys();
  if (keys.length > MAX_TILES) await Promise.all(keys.slice(0, keys.length - MAX_TILES).map((k) => c.delete(k)));
}

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;

  // satellite tiles: cache first
  if (url.hostname === 'server.arcgisonline.com') {
    e.respondWith(caches.open(TILE_CACHE).then(async (c) => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      const res = await fetch(e.request);
      if (res.ok || res.type === 'opaque') { c.put(e.request, res.clone()); trimTiles(); }
      return res;
    }));
    return;
  }
  if (url.hostname.includes('nominatim')) return; // always live
  if (url.origin === location.origin && (url.pathname.startsWith('/api/') || url.pathname.startsWith('/staff'))) return; // never cache API or staff portal

  // same-origin + fonts: stale-while-revalidate
  if (url.origin === location.origin || url.hostname.includes('fonts.g')) {
    e.respondWith(caches.open(VERSION).then(async (c) => {
      const hit = await c.match(e.request, { ignoreSearch: url.origin === location.origin });
      const net = fetch(e.request).then((res) => { if (res.ok || res.type === 'opaque') c.put(e.request, res.clone()); return res; }).catch(() => hit || (e.request.mode === 'navigate' ? c.match('/index.html') : undefined));
      return hit || net;
    }));
  }
});
