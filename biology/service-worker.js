const CACHE = "labsim-offline-v2";
const CORE = ["/", "/index.html", "/offline.html", "/style.css", "/intro.html", "/intro.css", "/intro.js", "/lab-experience.css", "/lab-experience.js", "/manifest.webmanifest", "/icon-192.png", "/icon-512.png", "/image/images.webp"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((key) => key.startsWith("labsim-offline-") && key !== CACHE)
        .map((key) => caches.delete(key))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (!event.data || event.data.type !== "CACHE_VISIT" || !Array.isArray(event.data.urls)) return;
  const urls = [...new Set(event.data.urls)].filter((url) => {
    try {
      return new URL(url).origin === self.location.origin;
    } catch (error) {
      console.error("Invalid offline cache URL:", error);
      return false;
    }
  });
  event.waitUntil(caches.open(CACHE).then((cache) => Promise.all(urls.map(async (url) => {
    try {
      const response = await fetch(url);
      if (response.ok && response.type === "basic") await cache.put(url, response);
    } catch (error) {
      console.error("Could not cache visited resource:", url, error);
    }
  }))));
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(request);
      if (response.ok && response.type === "basic") {
        event.waitUntil(cache.put(request, response.clone()));
      }
      return response;
    } catch (error) {
      const cached = await cache.match(request, { ignoreSearch: false });
      if (cached) return cached;
      if (request.mode === "navigate") return cache.match("/offline.html");
      throw error;
    }
  })());
});
