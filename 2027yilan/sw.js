// 2027 北海岸 × 宜蘭三日慢旅：離線瀏覽
// 改版後跑一次 py -3 tools/build_sw.py 2027yilan
const PREFIX = 'mytrips-2027yilan-';
const CACHE = PREFIX + '2df03fa21472';
const PHOTO_CACHE = PREFIX + 'photo-da07176355de';
const CDN_CACHE = PREFIX + 'cdn';
const CDN = /^https:\/\/(fonts\.googleapis\.com|fonts\.gstatic\.com|unpkg\.com)\//;
const FILES = [
  './',
  'app.js',
  'assets/agency-seal.webp',
  'assets/favicon.svg',
  'assets/icon-180.png',
  'assets/icon-192.png',
  'assets/icon-512.png',
  'assets/share-card.png',
  'assets/share-card.webp',
  'data.js',
  'manifest.webmanifest',
  'styles.css'
];
const PHOTOS = [
  'img/bitou.webp',
  'img/hero.webp',
  'img/jiaoxi.webp',
  'img/jinshan.webp',
  'img/lanyang.webp',
  'img/nanfangao.webp',
  'img/sandiaojiao.webp',
  'img/shimen.webp',
  'img/wanli.webp',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    Promise.all([
      caches.open(CACHE).then((c) => c.addAll(FILES)),
      caches.open(PHOTO_CACHE).then((c) => c.addAll(PHOTOS)),
    ]).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith(PREFIX) && k !== CACHE && k !== PHOTO_CACHE && k !== CDN_CACHE)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (CDN.test(req.url)) {
    event.respondWith(
      caches.open(CDN_CACHE).then((cache) =>
        cache.match(req).then((hit) => hit || fetch(req).then((res) => {
          if (res.ok) cache.put(req, res.clone());
          return res;
        }))
      )
    );
    return;
  }

  if (url.origin !== location.origin) return;

  event.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res.ok) {
          const target = url.pathname.includes('/img/') ? PHOTO_CACHE : CACHE;
          caches.open(target).then((c) => c.put(req, res.clone()));
        }
        return res;
      });
    })
  );
});
