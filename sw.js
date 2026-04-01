// FurniTrack PWA — Minimal Service Worker
// Only purpose: satisfy the PWA installability requirement.
// We don't cache anything because the app lives on Apps Script.

const CACHE = 'furnitrack-pwa-v1';

// Cache only the splash screen assets on install
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll([
      '/',
      '/index.html',
      '/manifest.json',
      '/icon-192.png',
      '/icon-512.png'
    ]))
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  // Clean up old caches
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Network first — fall back to cache only for the splash screen
self.addEventListener('fetch', e => {
  // Only intercept same-origin requests (the splash screen)
  if (!e.request.url.startsWith(self.location.origin)) return;

  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
