/* Offline support: the app's own files are network-first (always fresh when online, cached copy when offline);
   libraries and fonts from CDNs are cache-first. Data sync (Firestore) and AI calls are never cached here. */
const V = 'rd-1.0.1';
const CORE = ['./', 'index.html', 'app.js', 'boot.js', 'config.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png'];
const CDN = /^https:\/\/(www\.gstatic\.com\/firebasejs\/|fonts\.googleapis\.com\/|fonts\.gstatic\.com\/|cdn\.jsdelivr\.net\/npm\/@zxing\/)/;

self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });

self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (CDN.test(req.url)){
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => { if (res.ok || res.type === 'opaque'){ const cp = res.clone(); caches.open(V).then(c => c.put(req, cp)); } return res; })));
    return;
  }
  if (url.origin !== location.origin) return;
  e.respondWith((async () => {
    try {
      const res = await Promise.race([fetch(req), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 5000))]);
      if (res.ok){ const cp = res.clone(); caches.open(V).then(c => c.put(req, cp)); }
      return res;
    } catch(err){
      const hit = await caches.match(req, { ignoreSearch: true }) || (req.mode === 'navigate' ? await caches.match('index.html') : null);
      if (hit) return hit; throw err;
    }
  })());
});
