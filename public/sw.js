const VERSION = "mavoie-v2";
const SHELL = [
  "/",
  "/test",
  "/test/historique",
  "/metiers",
  "/formations",
  "/conseils",
  "/parcours",
  "/mentorat",
  "/parents",
  "/hors-ligne",
  "/securite",
  "/manifest.webmanifest",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(VERSION).then(async (cache) => {
      await Promise.all(
        SHELL.map((url) => cache.add(url).catch(() => undefined)),
      );
      await self.skipWaiting();
    }),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== VERSION).map((key) => caches.delete(key))),
    ).then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/admin")) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(VERSION).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() => caches.match(request).then((hit) => hit || caches.match("/"))),
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((hit) => {
      const fetched = fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(VERSION).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => hit);
      return hit || fetched;
    }),
  );
});

self.addEventListener("message", (event) => {
  const data = event.data || {};
  if (data.type === "CACHE_URLS" && Array.isArray(data.urls)) {
    event.waitUntil(
      caches.open(VERSION).then(async (cache) => {
        await Promise.all(data.urls.map((url) => cache.add(url).catch(() => undefined)));
        event.source?.postMessage({ type: "CACHE_DONE", pack: data.pack || "" });
      }),
    );
  }
  if (data.type === "CACHE_STATUS") {
    event.waitUntil(
      caches.open(VERSION).then(async (cache) => {
        const keys = await cache.keys();
        event.source?.postMessage({ type: "CACHE_STATUS", count: keys.length });
      }),
    );
  }
});
