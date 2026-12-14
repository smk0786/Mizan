// MIZAN service worker — makes the app open and work with no internet.
// IMPORTANT: when you change ANY app file, bump CACHE_VERSION so phones download the update.
// Every file the app needs must be listed in APP_FILES (tests/check-precache.js verifies this).

const CACHE_VERSION = 'mizan-v0.11.0-flat';

const APP_FILES = [
  './',
  './index.html',
  './manifest.json',
  './mizan.css',
  './app.js',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      // cache:'reload' skips the browser's own HTTP cache, so an update can never store OLD copies of the files
      .then((cache) => Promise.all(APP_FILES.map((f) => fetch(new Request(f, { cache: 'reload' })).then((r) => {
        if (!r.ok) throw new Error(`Could not download ${f}`); // one missing file cancels the whole update: the old version keeps working
        return cache.put(f, r);
      }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('mizan-') && k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Cache first: the app never waits for the network. Only same-origin GET requests are handled.
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => {
          if (response.ok && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then((c) => c.put(request, copy));
          }
          return response;
        })
        .catch(() => (request.mode === 'navigate' ? caches.match('./index.html') : Response.error()));
    })
  );
});
