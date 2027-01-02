/* Casita Chispa — service worker: guarda el juego en el celular para jugar sin conexión */
const CACHE = 'violeta-world-v5.22';
const ARCHIVOS = [
  './', './index.html', './manifest.webmanifest',
  './css/estilo.css', './css/fredoka.css',
  './js/arte.js', './js/muebles.js', './js/sonido.js', './js/juego.js', './js/estrellas.js', './js/kpop.js', './js/cielo.js',
  './js/escenas/cuentos.js', './js/escenas/minijuegos.js', './js/escenas/colorear.js', './js/escenas/tienda.js', './js/escenas/inicio.js', './js/escenas/barrio-iso.js', './js/escenas/barrio.js', './js/escenas/salon.js', './js/escenas/heladeria.js', './js/escenas/casa.js',
  './iconos/icono-192.png', './iconos/icono-512.png', './iconos/icono-maskable-512.png', './iconos/apple-touch-icon.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(ARCHIVOS.map(async (u) => {
      try {
        const r = await fetch(new Request(u, { cache: 'reload' }));
        if (r && r.ok) await cache.put(u, r);
      } catch (err) { /* sin red en la instalación: se guardará al vuelo */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const claves = await caches.keys();
    await Promise.all(claves.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const esPagina = req.mode === 'navigate';
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const clave = esPagina ? './index.html' : req;
    const guardado = await cache.match(clave, { ignoreSearch: true });
    const red = fetch(req).then(async (r) => {
      if (r && r.ok) { try { await cache.put(clave, r.clone()); } catch (err) {} }
      return r;
    }).catch(() => null);
    if (guardado) { e.waitUntil(red); return guardado; }
    const r = await red;
    return r || new Response('Sin conexión', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  })());
});
