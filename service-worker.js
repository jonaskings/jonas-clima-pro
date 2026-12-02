const CACHE_PREFIX = 'jonas-clima-pro-v';
const CACHE = CACHE_PREFIX + 69;
const ASSETS = ['./', './index.html', './vip.html', './manifest.webmanifest', './jonas-clima-pro-icon.png', './firebase-config.js', './jonas-clima-pro-logo.jpeg'];
const assetUrls = new Set(ASSETS.map(path => new URL(path, self.registration.scope).href));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE).map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  if (request.mode === 'navigate') {
    const url = new URL(request.url);
    url.search = '';
    if (!assetUrls.has(url.href)) return;
    event.respondWith(fetch(request).catch(async () => {
      const cache = await caches.open(CACHE);
      return (await cache.match(url.href)) || Response.error();
    }));
    return;
  }
  if (assetUrls.has(request.url)) {
    event.respondWith(caches.open(CACHE).then(async cache => (await cache.match(request)) || fetch(request)));
  }
});
