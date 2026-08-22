// Mehfil Radio — Service Worker v2 (Fresh Network-First for Audio)
const CACHE_NAME = 'mehfil-radio-v2';

self.addEventListener('install', event => {
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) {
            console.log('[Mehfil] Purging old cache:', key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  // Always stream audio directly from network
  if (req.url.endsWith('.mp3') || req.url.endsWith('.mpeg') || req.url.includes('/audio/') || req.url.includes('/audio_bhakti/')) {
    event.respondWith(fetch(req));
    return;
  }
  // For other static assets, network first with cache fallback
  event.respondWith(
    fetch(req).catch(() => caches.match(req))
  );
});
