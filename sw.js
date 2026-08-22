// Mehfil Dil Se — Progressive Web App Service Worker
// Provides 100% Offline Caching & Background Playback Support

const CACHE_NAME = 'mehfil-dilse-v1';
const STATIC_ASSETS = [
  './',
  './index.html',
  './mehfil.html',
  './manifest.json',
  './icon.svg',
  'https://fonts.googleapis.com/css2?family=Alex+Brush&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400;1,600&family=DM+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap'
];

// Install Event: Cache Core App Shell
self.addEventListener('install', event => {
  console.log('[Mehfil PWA] Installing Service Worker...');
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('[Mehfil PWA] Pre-caching offline assets...');
      return cache.addAll(STATIC_ASSETS).catch(err => {
        console.warn('[Mehfil PWA] Some assets could not be pre-cached:', err);
      });
    }).then(() => self.skipWaiting())
  );
});

// Activate Event: Clean Old Caches
self.addEventListener('activate', event => {
  console.log('[Mehfil PWA] Activating Service Worker...');
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) {
            console.log('[Mehfil PWA] Purging outdated cache:', key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event: Cache First with Network Fallback & Audio Caching
self.addEventListener('fetch', event => {
  const req = event.request;
  
  // Audio or Video Streaming Request Strategy
  if (req.url.endsWith('.mp3') || req.url.includes('/music/')) {
    event.respondWith(
      caches.match(req).then(cachedRes => {
        if (cachedRes) return cachedRes;
        return fetch(req).then(networkRes => {
          if (networkRes && networkRes.status === 200) {
            const clone = networkRes.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(req, clone));
          }
          return networkRes;
        }).catch(() => caches.match(req));
      })
    );
    return;
  }

  // Standard Pages & Assets Strategy: Stale-While-Revalidate
  event.respondWith(
    caches.match(req).then(cachedRes => {
      const fetchPromise = fetch(req).then(networkRes => {
        if (networkRes && networkRes.status === 200 && req.method === 'GET') {
          const clone = networkRes.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(req, clone));
        }
        return networkRes;
      }).catch(err => {
        console.log('[Mehfil PWA] Network offline, serving cached resource:', req.url);
        return cachedRes;
      });
      return cachedRes || fetchPromise;
    })
  );
});
