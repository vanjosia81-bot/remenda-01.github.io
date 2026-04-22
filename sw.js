/* REMENDA Service Worker v1.2 — paths 100% relativos, funciona em qualquer repositório */
var CACHE = 'remenda-v1.2';
var CORE = ['./','./index.html','./app.html','./404.html','./manifest.json',
  './pages/termos-cliente.html','./pages/termos-profissional.html','./pages/privacidade.html'];

self.addEventListener('install', function(e) {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(function(cache) {
      return Promise.allSettled(CORE.map(function(u) {
        return cache.add(u).catch(function(){});
      }));
    })
  );
});

self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.filter(function(k){ return k !== CACHE; })
            .map(function(k){ return caches.delete(k); })
      );
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(function(hit) {
      if (hit) return hit;
      return fetch(e.request).then(function(res) {
        if (!res || res.status !== 200 || res.type === 'opaque') return res;
        var clone = res.clone();
        caches.open(CACHE).then(function(c){ c.put(e.request, clone); });
        return res;
      }).catch(function(){
        return caches.match('./index.html');
      });
    })
  );
});
