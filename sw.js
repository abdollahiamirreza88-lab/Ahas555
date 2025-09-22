const cacheName='aha-cache-v5';
const assets=['/','/index.html','/manifest.json','/icon-192.png','/icon-512.png'];

self.addEventListener('install',e=>{ e.waitUntil(caches.open(cacheName).then(c=>c.addAll(assets))); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(keys=>Promise.all(keys.map(k=>k!==cacheName?caches.delete(k):null)))); });
self.addEventListener('fetch',e=>{ e.respondWith(caches.match(e.request).then(c=>c||fetch(e.request))); });
``