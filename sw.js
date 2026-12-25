// Newest page when online, saved copy when offline or when the venue's Wi-Fi is slow
const CACHE = 'spalla-v2';
const FILES = ['./', 'manifest.webmanifest', 'favicon.svg', 'favicon.ico', 'icon-192.png', 'icon-512.png', 'docs/makers-mark.png', 'docs/makers-mark-day.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => /^(spalla|sinopia)-/.test(k) && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const net = fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  });
  const saved = () => caches.match(e.request, { ignoreSearch: true });
  const slow = new Promise(res => setTimeout(res, 2500)).then(saved).then(r => r || net);
  e.respondWith(Promise.race([net.catch(() => saved().then(r => r || Response.error())), slow]));
});
