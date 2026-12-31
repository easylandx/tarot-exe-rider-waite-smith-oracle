const CACHE_NAME = "tarot-exe-pwa-v2";
const APP_BASE = "/taro/";
const APP_FILES = [
  APP_BASE,
  APP_BASE + "index.html",
  APP_BASE + "eng.html",
  APP_BASE + "78.html",
  APP_BASE + "didge.html",
  APP_BASE + "llewellyn.html",
  APP_BASE + "llewellyn1.html",
  APP_BASE + "llewellyn2.html",
  APP_BASE + "d1.jpg",
  APP_BASE + "manifest.webmanifest",
  APP_BASE + "icons/icon-192.png",
  APP_BASE + "icons/icon-512.png",
  APP_BASE + "icons/icon-maskable-512.png",
  APP_BASE + "icons/apple-touch-icon.png",
  APP_BASE + "og-image.png"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Cache each resource independently: a missing optional page must not
    // prevent the PWA service worker from installing.
    await Promise.all(APP_FILES.map(async path => {
      try {
        const response = await fetch(path, { cache: "no-cache" });
        if (response.ok) await cache.put(path, response);
      } catch (error) {
        // Network may be unavailable or an optional file may not exist yet.
      }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(APP_BASE)) return;

  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      }).catch(() => {
        if (request.mode === "navigate") return caches.match(APP_BASE + "index.html");
        throw new Error("Offline resource unavailable");
      });
    })
  );
});
