// Service Worker for PWA offline support
const CACHE_NAME = "azazm-craft-v1"
const urlsToCache = [
  "./",
  "./index.html",
  "./about.html",
  "./projects.html",
  "./services.html",
  "./contact.html",
  "./shared-styles.css",
  "./index.css",
  "./about.css",
  "./projects.css",
  "./services.css",
  "./contact.css",
  "./shared-script.js",
  "./index.js",
  "./about.js",
  "./projects.js",
  "./services.js",
  "./contact.js",
  "./images/profile-md.jpg",
  "./images/web-development.jpg",
  "./images/graphic-design.jpg",
  "./images/brand-design.jpg",
  "./images/content-creation.jpg",
  "https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/index.min.js",
]

// Install event - cache files
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
      .then(() => self.skipWaiting()),
  )
})

// Activate event - clean up old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== CACHE_NAME) {
              return caches.delete(cacheName)
            }
          }),
        )
      })
      .then(() => self.clients.claim()),
  )
})

// Fetch event - serve from cache, fallback to network
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches
      .match(event.request)
      .then((response) => {
        // Return cached version if available
        if (response) {
          return response
        }

        return fetch(event.request).then((response) => {
          // Don't cache non-successful responses
          if (!response || response.status !== 200 || response.type !== "basic") {
            return response
          }

          // Clone the response
          const responseToCache = response.clone()

          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache)
          })

          return response
        })
      })
      .catch(() => {
        // Return offline page if available
        return caches.match("./index.html")
      }),
  )
})
