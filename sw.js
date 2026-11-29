/* Warung Berkah Jaya — offline PWA shell v4.
   Dioptimalkan untuk internet lelet:
   - Install tidak pernah gagal total: tiap aset dicoba satu per satu (sebelumnya addAll = semua-atau-tidak).
   - Navigasi (buka aplikasi) memakai stale-while-revalidate: aplikasi terbuka LANGSUNG dari cache meski internet lelet,
     lalu cache diperbarui di latar belakang. Sebelumnya network-first = pengguna menunggu jaringan lambat.
   - Aset statis (ikon, lz-string, manifest) cache-first.
   - Hanya GET http(s) satu origin yang ditangani; request eksternal (WA, API pihak ketiga) tidak disentuh. */
const CACHE = 'wbj-pwa-shell-v11';
const SHELL = [
  './',
  './manifest.webmanifest',
  './lz-string.min.js',
  './zxing.min.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-48.png'
];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    /* per aset dengan toleransi gagal — satu aset rusak/404 tidak membatalkan seluruh instalasi */
    await Promise.all(SHELL.map(async (asset) => {
      try{
        const res = await fetch(asset, { cache: 'no-cache' });
        if(res && res.ok) await cache.put(asset, res);
      }catch(_){ /* lewati aset yang gagal; bisa terisi nanti saat pertama dibuka */ }
    }));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    try{
      const keys = await caches.keys();
      await Promise.all(keys.filter(key => key.startsWith('wbj-pwa-') && key !== CACHE).map(key => caches.delete(key)));
    }catch(_){}
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const base = new URL(self.registration.scope);
  if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return;

  const isNavigation = request.mode === 'navigate';
  const cacheKey = isNavigation ? './' : request;

  event.respondWith((async () => {
    const cached = await caches.match(cacheKey, isNavigation ? { ignoreSearch: true } : undefined);

    /* ambil dari jaringan di latar belakang & perbarui cache (stale-while-revalidate) */
    const networkPromise = fetch(request).then(async (response) => {
      if (response && response.ok) {
        try{
          const cache = await caches.open(CACHE);
          await cache.put(cacheKey, response.clone());
        }catch(_){}
      }
      return response;
    }).catch(() => null);

    if (cached) {
      /* jawab langsung dari cache; jaringan mengejar di latar belakang */
      event.waitUntil(networkPromise.then(() => undefined));
      return cached;
    }

    const response = await networkPromise;
    if (response) return response;
    if (isNavigation) {
      const fallback = await caches.match('./');
      if (fallback) return fallback;
    }
    return new Response(
      'Aplikasi belum pernah dibuka secara online pada perangkat ini. Buka sekali saat ada internet, lalu bisa dipakai offline.',
      { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
    );
  })());
});
