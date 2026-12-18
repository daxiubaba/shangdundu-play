const parts = [{"name": "scene-4455ec9af01d-00.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-01.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-02.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-03.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-04.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-05.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-06.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-07.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-08.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-09.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-10.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-11.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-12.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-13.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-14.bin", "bytes": 357277}];
const cacheName = 'shangdundu-4455ec9af01d';
const release = '4455ec9af01d';

self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  const scope = new URL(self.registration.scope);
  if (event.request.mode === 'navigate' && url.origin === scope.origin &&
      url.pathname === scope.pathname && url.searchParams.get('play') === release) {
    event.respondWith(openGame());
  }
});

async function openGame() {
  const cache = await caches.open(cacheName);
  const responses = await Promise.all(parts.map(part => cache.match(part.name)));
  if (responses.some(response => !response?.body)) {
    return Response.redirect(self.registration.scope, 302);
  }
  const compressed = new TransformStream();
  (async () => {
    try {
      for (const response of responses) {
        await response.body.pipeTo(compressed.writable, { preventClose: true });
      }
      await compressed.writable.close();
    } catch (error) {
      await compressed.writable.abort(error).catch(() => {});
    }
  })();
  return new Response(compressed.readable.pipeThrough(new DecompressionStream('gzip')), {
    headers: {'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store'}
  });
}
