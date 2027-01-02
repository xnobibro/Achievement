// Keeps Achievement working offline. Network first for the page, so updates arrive straight away.
const CACHE = 'achievement-myeul4qn', FILES = ['./', 'index.html', 'bigscreen.html', 'log.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'sounds/train-loop.mp3', 'sounds/train-rain.mp3', 'words.json'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const page = e.request.mode === 'navigate';
  e.respondWith(page
    ? fetch(e.request).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || caches.match('index.html')))
    : caches.match(e.request).then((hit) => hit || fetch(e.request)));
});
