/* Service worker: funciona sin conexión y avisa de nuevas versiones. */
var VERSION = 'ae-0.4.0';
var FILES = ['./', 'index.html', 'manifest.webmanifest', 'css/app.css?v=0.4.0', 'js/config.js?v=0.4.0', 'js/data/frases.js?v=0.4.0', 'js/data/defectos.js?v=0.4.0', 'js/data/fotos.js?v=0.4.0', 'js/data/curso.js?v=0.4.0', 'js/data/avion.js?v=0.4.0', 'js/illus.js?v=0.4.0', 'js/search.js?v=0.4.0', 'js/store.js?v=0.4.0', 'js/app.js?v=0.4.0', 'js/icons.js?v=0.4.0', 'js/data/siglas.js?v=0.4.0', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FILES); })); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== VERSION && k !== 'ae-img'; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('message', function (e) { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(function (r) { var c = r.clone(); caches.open(VERSION).then(function (ca) { ca.put('index.html', c); }); return r; }).catch(function () { return caches.match('index.html'); }));
    return;
  }
  if (u.pathname.indexOf('/img/') > -1) {
    e.respondWith(caches.open('ae-img').then(function (c) { return c.match(e.request).then(function (r) { return r || fetch(e.request).then(function (res) { if (res.ok) c.put(e.request, res.clone()); return res; }); }); }));
    return;
  }
  e.respondWith(caches.match(e.request).then(function (r) { return r || fetch(e.request); }));
});
