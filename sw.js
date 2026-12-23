const CACHE_NAME = 'enac-epl-shell-v51';
const APP_FILES = [
  './',
  './index.html',
  './app.css',
  './image-zoom.css',
  './image-zoom.js',
  './holiday-theme.css',
  './holiday-theme.js',
  './app.js',
  './study-workload.js',
  './data-sciences.js',
  './data-sciences-niveau3.js',
  './data-physique-complements.js',
  './data-cours-complements.js',
  './data-audit-complements.js',
  './data-concours.js',
  './data-approfondissement.js',
  './data-synthese.js',
  './data-format-epls.js',
  './data-programme-maths.js',
  './data-programme-physique.js',
  './data-programme-anglais.js',
  './data-english.js',
  './program-epls.js',
  './data-review-cards.js',
  './math-notation.js',
  './data-cours-scientifiques.js',
  './appwrite-config.js',
  './manifest.webmanifest',
  './icon.svg',
  './privacy.html'
];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const requests = APP_FILES.map(path => new Request(new URL(path, self.registration.scope), { cache: 'reload' }));
    await cache.addAll(requests);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith('enac-epl-') && name !== CACHE_NAME).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin === self.location.origin) {
    if (request.mode === 'navigate') {
      event.respondWith((async () => {
        try {
          const response = await fetch(request);
          const cache = await caches.open(CACHE_NAME);
          cache.put(new URL('./index.html', self.registration.scope), response.clone());
          return response;
        } catch {
          return (await caches.match(new URL('./index.html', self.registration.scope))) || Response.error();
        }
      })());
      return;
    }
    event.respondWith((async () => {
      const cached = await caches.match(request);
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response.ok) (await caches.open(CACHE_NAME)).put(request, response.clone());
        return response;
      } catch {
        return Response.error();
      }
    })());
    return;
  }
  // Keep CDN assets available after their first successful visit.
  if (url.protocol === 'https:' && /fonts\.googleapis\.com|fonts\.gstatic\.com|cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net/.test(url.hostname)) {
    event.respondWith((async () => {
      const cached = await caches.match(request);
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response.ok || response.type === 'opaque') (await caches.open(CACHE_NAME)).put(request, response.clone());
        return response;
      } catch {
        return (await caches.match(request)) || Response.error();
      }
    })());
  }
});
