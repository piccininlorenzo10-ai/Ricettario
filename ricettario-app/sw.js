/* Offline support: the app's own files are network-first (always fresh when online, cached copy when offline);
   libraries and fonts from CDNs are cache-first. Data sync (Firestore) and AI calls are never cached here. */
const V = 'rd-1.8.1';
const CORE = ['./', 'index.html', 'app.js', 'boot.js', 'config.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png'];
const CDN = /^https:\/\/(www\.gstatic\.com\/firebasejs\/|fonts\.googleapis\.com\/|fonts\.gstatic\.com\/|cdn\.jsdelivr\.net\/npm\/@zxing\/)/;

self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k !== META).map(k => caches.delete(k)))).then(() => self.clients.claim())); });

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

/* Expiry reminders. The page sends the expiry dates here; on Android (installed app) Periodic Background Sync
   wakes the worker about once a day so the reminder can arrive even with the app closed. */
const META = 'rd-meta';
async function metaGet(k){ const c = await caches.open(META); const r = await c.match('/__rd/' + k); return r ? r.json() : null; }
async function metaSet(k, v){ const c = await caches.open(META); await c.put('/__rd/' + k, new Response(JSON.stringify(v), { headers: { 'content-type': 'application/json' } })); }
const isoDay = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
self.addEventListener('message', e => { const d = e.data; if (d && d.type === 'rd-exp') e.waitUntil(metaSet('exp', { list: d.list || [], on: !!d.on })); });
async function expiryReminder(){
  const m = await metaGet('exp'); if (!m || !m.on || !m.list) return;
  const today = isoDay(new Date()); if ((await metaGet('last')) === today) return;
  const t0 = new Date(today + 'T00:00').getTime();
  const due = m.list.map(x => ({ n: x.n, d: Math.round((new Date(x.e + 'T00:00').getTime() - t0) / 864e5) })).filter(x => x.d <= 2).sort((a, b) => a.d - b.d);
  if (!due.length) return;
  const when = d => d < 0 ? 'scaduto' : d === 0 ? 'oggi' : d === 1 ? 'domani' : 'tra 2 giorni';
  await self.registration.showNotification(due.length === 1 ? due[0].n + ' scade ' + when(due[0].d) : due.length + ' prodotti in scadenza',
    { body: due.slice(0, 4).map(x => x.n + ' (' + when(x.d) + ')').join(', ') + (due.length > 4 ? '…' : ''), tag: 'rd-exp', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', data: { url: './#scorte' } });
  await metaSet('last', today);
}
self.addEventListener('periodicsync', e => { if (e.tag === 'rd-exp') e.waitUntil(expiryReminder()); });
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => { const c = cs.find(x => x.url.startsWith(self.registration.scope)); if (c){ c.focus(); return c.navigate ? c.navigate(url).catch(() => {}) : null; } return self.clients.openWindow(url); }));
});
