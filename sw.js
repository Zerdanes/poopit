// Fonctionnement hors ligne : la version en ligne d'abord, la copie du téléphone sinon.
const CACHE = 'poopit';
const FILES = ['./', 'css/style.css', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
  ...['app', 'data', 'detect', 'goose', 'pdf', 'report', 'sheets', 'state', 'stats', 'store', 'texts', 'tips', 'ui', 'views'].map((n) => `js/${n}.js`)];

self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

async function answer(request) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(request, { ignoreSearch: true });
  const online = fetch(request, { cache: 'no-cache' }).then(async (r) => {
    if (r.ok) await cache.put(request, r.clone());
    return r;
  });
  if (!saved) return online;
  // Réseau lent : on n'attend pas plus de 3 secondes
  const late = new Promise((resolve) => { setTimeout(() => resolve(saved), 3000); });
  return Promise.race([online.then((r) => (r.ok ? r : saved)).catch(() => saved), late]);
}

self.addEventListener('fetch', (e) => {
  if (e.request.method === 'GET' && new URL(e.request.url).origin === location.origin) e.respondWith(answer(e.request));
});
