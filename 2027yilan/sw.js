// 2027 北海岸 × 宜蘭三日慢旅：離線瀏覽
// 改版後跑一次 py -3 tools/build_sw.py 2027yilan
const PREFIX = 'mytrips-2027yilan-';
const CACHE = PREFIX + 'abc0e4e732d1';
const PHOTO_CACHE = PREFIX + 'photo-da07176355de';
const CDN_CACHE = PREFIX + 'cdn';
const CDN = /^https:\/\/(fonts\.googleapis\.com|fonts\.gstatic\.com|unpkg\.com)\//;
const FILES = [
  './',
  'app.js',
  'assets/agency-seal.webp',
  'assets/apple-touch-icon.png',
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
      caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))),
      caches.open(PHOTO_CACHE).then((c) => c.addAll(PHOTOS.map((f) => new Request(f, { cache: 'reload' })))),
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

const scope = new URL(self.registration.scope);
const lookup = (name, req, ignoreSearch) =>
  caches.open(name).then((c) => c.match(req, { ignoreSearch: !!ignoreSearch }));

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (CDN.test(req.url)) {
    event.respondWith(
      caches.open(CDN_CACHE).then((cache) =>
        cache.match(req.url).then((hit) => hit || fetch(req.url, { mode: 'cors', credentials: 'omit' }).then((res) => {
          if (res.ok || res.type === 'opaque') cache.put(req.url, res.clone());
          return res;
        }))
      )
    );
    return;
  }

  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  const rel = url.pathname.slice(scope.pathname.length);

  let navKey = null;
  if (req.mode === 'navigate') {
    if (rel !== '' && rel !== 'index.html') return;
    navKey = './';
  }

  // 頁面、樣式與程式：網路優先，逾時 4 秒或離線退回快取（比照 2027vietnam/sw.js）
  if (navKey || /\.(css|js|webmanifest)$/.test(rel)) {
    event.respondWith(new Promise((resolve) => {
      let done = false;
      const finish = (r) => { if (!done && r) { done = true; resolve(r); } };
      const saved = () => lookup(CACHE, navKey || req, true);
      const timer = setTimeout(() => saved().then(finish), 4000);
      fetch(req.url, { cache: 'no-cache' })
        .then((res) => {
          clearTimeout(timer);
          if (res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(navKey || url.pathname, copy));
          }
          finish(res);
        })
        .catch(() => {
          clearTimeout(timer);
          saved().then((r) => finish(r || Response.error()));
        });
    }));
    return;
  }

  // 圖檔：優先比對含 ?v= 版本號的完整請求；版本更新時主動抓新圖，離線才退回不分參數的快取
  const target = rel.startsWith('img/') ? PHOTO_CACHE : CACHE;
  event.respondWith(
    lookup(target, req, false).then((hit) => {
      if (hit) return hit;
      return fetch(new Request(req.url, { cache: 'reload' })).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(target).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => lookup(target, req, true));
    })
  );
});
