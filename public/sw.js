const CACHE_NAME = "spark-learning-cache-v1";
const urlsToCache = [
  "/",
  "/Lightbulb.png",
  "/manifest.json",
  "/offline.html"
];

// Install event: cache files
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(urlsToCache);
    })
  );
});

// Fetch event: handle different request types
self.addEventListener("fetch", (event) => {
  const { request } = event;

  // Handle lesson API requests
  if (request.url.includes("/api/generate")) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const clone = response.clone();
          caches.open("lesson-cache").then((cache) => {
            cache.put(request, clone);
          });
          return response;
        })
        .catch(() => {
          // Offline fallback: serve cached lesson
          return caches.match(request).then((cached) => {
            return (
              cached ||
              new Response(
                JSON.stringify({
                  error: "Offline",
                  message: "No new lessons available, but your last lesson is cached."
                }),
                { headers: { "Content-Type": "application/json" } }
              )
            );
          });
        })
    );
    return;
  }

  // Default: serve cached assets or offline.html
  event.respondWith(
    caches.match(request).then((response) => {
      return (
        response ||
        fetch(request).catch(() => caches.match("/offline.html"))
      );
    })
  );
});
