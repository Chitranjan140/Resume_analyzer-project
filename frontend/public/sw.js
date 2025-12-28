// Service Worker for Performance
const CACHE_NAME = 'ai-resume-v1'
const STATIC_ASSETS = [
  '/',
  '/resume-maker',
  '/dashboard',
  '/auth/login',
  '/favicon.ico'
]

// Install - cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(STATIC_ASSETS))
      .then(() => self.skipWaiting())
  )
})

// Activate - clean old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames
            .filter((cacheName) => cacheName !== CACHE_NAME)
            .map((cacheName) => caches.delete(cacheName))
        )
      })
      .then(() => self.clients.claim())
  )
})

// Fetch - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return

  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        if (response) {
          // Serve from cache and update in background
          fetch(event.request)
            .then((fetchResponse) => {
              const responseClone = fetchResponse.clone()
              caches.open(CACHE_NAME)
                .then((cache) => cache.put(event.request, responseClone))
            })
            .catch(() => {})
          return response
        }

        // Not in cache, fetch from network
        return fetch(event.request)
          .then((fetchResponse) => {
            const responseClone = fetchResponse.clone()
            caches.open(CACHE_NAME)
              .then((cache) => cache.put(event.request, responseClone))
            return fetchResponse
          })
      })
  )
})