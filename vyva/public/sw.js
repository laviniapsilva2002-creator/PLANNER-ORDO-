/* Abre o app sem internet e recebe notificações. Respostas da API nunca são guardadas aqui. */
const C = 'vyva-1';
self.addEventListener('install', (e) => { e.waitUntil(caches.open(C).then((c) => c.addAll(['/', '/icon.svg', '/icon-192.png', '/manifest.webmanifest']))); self.skipWaiting(); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== C).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  if (e.request.mode === 'navigate') return e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(C).then((c) => c.put('/', k))); } return r; }).catch(() => caches.match('/')));
  e.respondWith(caches.match(e.request).then((m) => m || fetch(e.request).then((r) => { if (r.ok && u.pathname.startsWith('/assets/')) { const k = r.clone(); e.waitUntil(caches.open(C).then((c) => c.put(e.request, k))); } return r; })));
});
/* na primeira visita os arquivos carregam antes deste script: o app avisa quais guardar */
self.addEventListener('message', (e) => { if (Array.isArray(e.data?.keep)) e.waitUntil(caches.open(C).then((c) => Promise.all(e.data.keep.map(async (u) => (await c.match(u)) || c.add(u).catch(() => {}))))); });
self.addEventListener('push', (e) => { let d = {}; try { d = e.data.json(); } catch { d = { title: 'VYVA', body: '' }; } e.waitUntil(self.registration.showNotification(d.title || 'VYVA', { body: d.body, tag: d.tag, renotify: !!d.tag, icon: '/icon-192.png', badge: '/icon-192.png', data: { url: d.url || '#hoje' } })); });
self.addEventListener('notificationclick', (e) => { e.notification.close(); const h = String(e.notification.data?.url || '#hoje'); const url = '/' + (h.startsWith('#') ? h : '#hoje'); e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((l) => { const w = l.find((x) => new URL(x.url).origin === location.origin); return w ? w.focus().then((x) => x.navigate(url)) : self.clients.openWindow(url); })); });
