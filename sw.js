// Service worker antigo do app (escopo da raiz). O app agora vive em /app/ com o próprio service worker.
// Este arquivo só existe para os aparelhos que ainda têm o antigo: ele se remove e limpa o cache.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    try { for (const k of await caches.keys()) await caches.delete(k); } catch (x) {}
    try { await self.registration.unregister(); } catch (x) {}
    try { for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url); } catch (x) {}
  })());
});
