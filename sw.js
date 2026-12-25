// Offline-Speicher: Netz zuerst, immer beim Server nachgefragt (neue Preise kommen sofort), bei Ausfall der gespeicherte Stand.
const SPEICHER = 'theplace-karte';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' }).then(r => {
      if (r.ok) { const k = r.clone(); caches.open(SPEICHER).then(c => c.put(e.request.url.split('?')[0], k)); }
      return r;
    }).catch(() => caches.match(e.request.url.split('?')[0]))
  );
});
