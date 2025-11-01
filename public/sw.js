// Simple service worker for caching
const CACHE_NAME = 'rps-pro-v1';

self.addEventListener('install', function(event) {
  console.log('Service Worker installed');
});

self.addEventListener('fetch', function(event) {
  event.respondWith(
    fetch(event.request)
  );
});