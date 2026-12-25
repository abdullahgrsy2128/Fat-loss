/* Kantar: bütün dosyalar telefonda durur, uygulama internetsiz açılır. Yeni sürüm arka planda iner, sonraki açılışta geçer. */
const V = 'kantar-25.12.2026-e879-e87988cf', F = ["./","vucut.png","manifest.webmanifest","apple-touch-icon.png","icon-192.png","icon-512.png","fonts/sofia-sans-extra-condensed-latin-ext-wght-normal.woff2","fonts/sofia-sans-extra-condensed-latin-wght-normal.woff2","fonts/sofia-sans-latin-ext-wght-normal.woff2","fonts/sofia-sans-latin-wght-normal.woff2"];
addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' }))))));
addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('kantar-') && k !== V) await caches.delete(k); await clients.claim(); })()));
addEventListener('message', e => { if (e.data === 'gec') skipWaiting(); });
addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET' || !q.url.startsWith(registration.scope)) return;
  e.respondWith((async () => { const c = await caches.open(V); return await c.match(q.mode === 'navigate' ? './' : q, { ignoreSearch: true }) || fetch(q); })());
});
