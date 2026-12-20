const CACHE_NAME = "acoustic-guitar-v2";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./guitar-parts.png",
  "./left-hand.png",
  "./pick-grip.png",
  "./posture.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

function isHtmlRequest(request) {
  if (request.mode === "navigate") return true;
  const accept = request.headers.get("accept") || "";
  if (accept.includes("text/html")) return true;
  try {
    const path = new URL(request.url).pathname;
    return path.endsWith("/") || path.endsWith("/index.html");
  } catch (e) {
    return false;
  }
}

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const request = event.request;

  // Network-first for the app page so updates arrive right away, with cache fallback offline.
  if (isHtmlRequest(request)) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() =>
          caches.match(request).then((cached) => cached || caches.match("./index.html"))
        )
    );
    return;
  }

  // Cache-first for static assets (images, icons, manifest).
  event.respondWith(
    caches.match(request).then((cached) => cached || fetch(request))
  );
});
