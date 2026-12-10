var V = 'nafas-v13';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.map(function (k) { return k === V ? null : caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET') { return; }
  var u;
  try { u = new URL(r.url); } catch (_) { return; }
  if (u.origin !== location.origin) { return; }
  if (/\.(png|jpg|jpeg|svg|woff2?|ttf)$/.test(u.pathname)) {
    e.respondWith(caches.open(V).then(function (c) {
      return c.match(r).then(function (hit) {
        return hit || fetch(r).then(function (res) { c.put(r, res.clone()); return res; });
      });
    }));
    return;
  }
  e.respondWith(fetch(r, { cache: 'no-store' }).then(function (res) {
    if (res && res.ok) { var cl = res.clone(); caches.open(V).then(function (c) { c.put(r, cl); }); }
    return res;
  }).catch(function () { return caches.match(r); }));
});
