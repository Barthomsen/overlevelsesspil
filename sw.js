// Lavet automatisk ved build. Gemmer spillets filer, så det virker uden internet.
const CACHE = "overlevelsesspil-1797150297595";
const FILER = ["./","./assets/index-BjISJGKB.js","./assets/index-IuEDYDA2.css","./manifest.webmanifest","./ikoner/ikon-192.png","./ikoner/ikon-512.png","./ikoner/apple-touch-icon.png"];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILER)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((navne) => Promise.all(navne.filter((n) => n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  // Prøv nettet først for selve siden, så en ny version hentes, når der er internet.
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() => caches.match('./', { ignoreVary: true })));
    return;
  }
  // ignoreVary: serveren kan sende 'Vary', som ellers forhindrer, at de gemte filer bruges.
  e.respondWith(caches.match(e.request, { ignoreVary: true }).then((svar) => svar ?? fetch(e.request)));
});
