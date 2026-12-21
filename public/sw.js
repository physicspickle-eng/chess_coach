/**
 * Service worker do AI Chess Coach (Fase 7 — modo offline).
 * Guarda a aplicação e o motor Stockfish em cache para funcionar sem rede.
 * Muda CACHE_NAME sempre que o comportamento da cache mudar.
 */
const CACHE_NAME = 'ai-chess-coach-v2';
const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/favicon.svg',
  '/icon.svg',
  '/icon-180.png',
  '/icon-192.png',
  '/icon-512.png',
  '/manifest.webmanifest',
  '/engine/stockfish-19-lite-single.js',
  '/engine/stockfish-19-lite-single.wasm',
  '/engine/Copying.txt',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))),
      )
      .then(() => self.clients.claim()),
  );
});

async function putInCache(key, response) {
  if (!response || !response.ok) return;
  const cache = await caches.open(CACHE_NAME);
  await cache.put(key, response);
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Páginas: tenta a rede primeiro e usa o index.html guardado como reserva offline.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            // Atualiza o index.html da cache para o próximo arranque offline
            // usar sempre a versão mais recente da aplicação.
            const forRequest = response.clone();
            const forShell = response.clone();
            void putInCache(request, forRequest);
            void putInCache('/index.html', forShell);
          }
          return response;
        })
        .catch(async () => {
          const cache = await caches.open(CACHE_NAME);
          return (await cache.match('/index.html')) || (await cache.match('/')) || Response.error();
        }),
    );
    return;
  }

  // Recursos: cache primeiro; se faltar, vai à rede e guarda a resposta.
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.ok) void putInCache(request, response.clone());
        return response;
      });
    }),
  );
});
