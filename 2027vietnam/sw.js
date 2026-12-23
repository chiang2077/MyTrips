// 北越九日漫旅：離線瀏覽
// 改版後跑一次 python tools/build_sw.py 2027vietnam；忘了跑，連網的手機仍會更新文字內容，只有換掉同檔名的圖片才一定要跑。
const PREFIX = 'mytrips-2027vietnam-';
const CACHE = PREFIX + 'd7455d7b8d9d';
// 照片另外存，只改文字時不必整批重新下載
const PHOTO_CACHE = PREFIX + 'photo-eead2932246f';
// 字體與圖表程式來自別的網站，抓過一次就留著
const CDN_CACHE = PREFIX + 'cdn';
const CDN = /^https:\/\/(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net)\//;
const FILES = [
  './',
  'app.js',
  'art.js',
  'art/hero-map-tall.webp',
  'art/hero-map-wide.webp',
  'art/hero-tall.webp',
  'art/hero-wide.webp',
  'art/icon-boat.webp',
  'art/icon-cable.webp',
  'art/icon-cave.webp',
  'art/icon-dine.webp',
  'art/icon-gift.webp',
  'art/icon-hat.webp',
  'art/icon-junk.webp',
  'art/icon-kayak.webp',
  'art/icon-museum.webp',
  'art/icon-note.webp',
  'art/icon-oldtown.webp',
  'art/icon-palace.webp',
  'art/icon-passport.webp',
  'art/icon-phin.webp',
  'art/icon-pho.webp',
  'art/icon-plane.webp',
  'art/icon-rice.webp',
  'art/icon-sampan.webp',
  'art/icon-spa.webp',
  'art/icon-stay.webp',
  'art/icon-suitcase.webp',
  'art/icon-suv.webp',
  'art/icon-temple.webp',
  'art/icon-textile.webp',
  'art/icon-ticket.webp',
  'art/icon-vase.webp',
  'art/ink-blot.webp',
  'art/lake-lights-tall.webp',
  'art/lake-lights-wide.webp',
  'art/lake-tall.webp',
  'art/lake-wide.webp',
  'art/mini-annes.webp',
  'art/mini-bat-trang.webp',
  'art/mini-blackbird.webp',
  'art/mini-cha-ca.webp',
  'art/mini-craft-link.webp',
  'art/mini-dac-kim.webp',
  'art/mini-dong-thinh.webp',
  'art/mini-hanoia-house.webp',
  'art/mini-hanoia-pc.webp',
  'art/mini-hien-van.webp',
  'art/mini-hoa-lo.webp',
  'art/mini-kilomet109.webp',
  'art/mini-loading-t.webp',
  'art/mini-luk-lak.webp',
  'art/mini-marou.webp',
  'art/mini-oriberry.webp',
  'art/mini-pho-10.webp',
  'art/mini-silky.webp',
  'art/mini-star-kitchen.webp',
  'art/mini-tanmy.webp',
  'art/mini-thang-long.webp',
  'art/mini-thanh-van.webp',
  'art/mini-trang-tien.webp',
  'art/mini-trung-nguyen.webp',
  'art/mini-vehanoi-spa.webp',
  'art/mini-women-museum.webp',
  'art/mini-xoi-yen.webp',
  'art/night-tall.webp',
  'art/night-wide.webp',
  'art/paint-cruise-ship.webp',
  'art/rice-tall.webp',
  'art/rice-wide.webp',
  'art/route-map.webp',
  'art/scene-chezcao.webp',
  'art/scene-hyatt.webp',
  'art/scene-lasiesta.webp',
  'art/scene-passion.webp',
  'art/scene-peaceful.webp',
  'art/scene-vinpearl.webp',
  'art/scene-wyndham.webp',
  'art/scroll-1.webp',
  'art/shop-annes.webp',
  'art/shop-bat-trang.webp',
  'art/shop-blackbird.webp',
  'art/shop-cha-ca.webp',
  'art/shop-craft-link.webp',
  'art/shop-dac-kim.webp',
  'art/shop-dong-thinh.webp',
  'art/shop-hanoia-house.webp',
  'art/shop-hanoia-pc.webp',
  'art/shop-hien-van.webp',
  'art/shop-hoa-lo.webp',
  'art/shop-kilomet109.webp',
  'art/shop-loading-t.webp',
  'art/shop-luk-lak.webp',
  'art/shop-marou.webp',
  'art/shop-oriberry.webp',
  'art/shop-pho-10.webp',
  'art/shop-silky.webp',
  'art/shop-star-kitchen.webp',
  'art/shop-tanmy.webp',
  'art/shop-thang-long.webp',
  'art/shop-thanh-van.webp',
  'art/shop-trang-tien.webp',
  'art/shop-trung-nguyen.webp',
  'art/shop-vehanoi-spa.webp',
  'art/shop-women-museum.webp',
  'art/shop-xoi-yen.webp',
  'art/sun.webp',
  'assets/agency-seal.webp',
  'assets/favicon.svg',
  'assets/icon-180.png',
  'assets/icon-192.png',
  'assets/icon-512.png',
  'data.js',
  'living.js',
  'manifest.webmanifest',
  'styles.css'
];
const PHOTOS = [
  'img/bai-chay-dusk.webp',
  'img/bai-tu-long-kayak.webp',
  'img/bai-tu-long.webp',
  'img/bich-dong.webp',
  'img/cable-car.webp',
  'img/cruise-ship.webp',
  'img/egg-coffee.webp',
  'img/halong-kayak.webp',
  'img/hanoi-heritage.webp',
  'img/hanoi-metropole.webp',
  'img/hanoi-opera.webp',
  'img/hero-halong.webp',
  'img/hoa-lo.webp',
  'img/hoan-kiem.webp',
  'img/lan-ha-bay.webp',
  'img/maison-marou.webp',
  'img/noi-bai-airport.webp',
  'img/old-quarter-night.webp',
  'img/old-quarter.webp',
  'img/phat-diem-front.webp',
  'img/phat-diem.webp',
  'img/st-joseph-hanoi.webp',
  'img/sung-sot.webp',
  'img/tam-coc-river.webp',
  'img/tam-coc.webp',
  'img/thai-vi.webp',
  'img/thang-long.webp',
  'img/thien-canh-son.webp',
  'img/titop.webp',
  'img/trang-an-boat.webp',
  'img/west-lake-hanoi.webp',
  'img/women-museum.webp',
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

// 同一個網域底下還有其他行程頁，只清自己的舊版本
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k.startsWith(PREFIX) && ![CACHE, PHOTO_CACHE, CDN_CACHE].includes(k)).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

const scope = new URL(self.registration.scope);
const lookup = (name, req) => caches.open(name).then(c => c.match(req, { ignoreSearch: true }));

async function savePhotos(client) {
  const cache = await caches.open(PHOTO_CACHE);
  let done = 0;
  const queue = PHOTOS.slice();
  const tell = () => client && client.postMessage({ type: 'offline', done, total: PHOTOS.length });
  const worker = async () => {
    while (queue.length) {
      const f = queue.shift();
      if (!(await cache.match(f))) {
        const res = await fetch(new Request(f, { cache: 'no-cache' })).catch(() => null);
        if (!res || res.status !== 200) continue;
        await cache.put(f, res);
      }
      done++;
      tell();
    }
  };
  await Promise.all([worker(), worker(), worker()]);
}

async function fromCdn(url) {
  const cache = await caches.open(CDN_CACHE);
  const hit = await cache.match(url);
  if (hit) return hit;
  const res = await fetch(url, { mode: 'cors', credentials: 'omit' });
  if (res.status === 200) await cache.put(url, res.clone());
  return res;
}

self.addEventListener('message', e => {
  const d = e.data || {};
  if (d.type === 'photos') e.waitUntil(savePhotos(e.source));
  if (d.type === 'cdn') e.waitUntil(Promise.all((d.urls || []).filter(u => CDN.test(u)).map(u => fromCdn(u).catch(() => null))));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (CDN.test(req.url)) {
    e.respondWith(fromCdn(req.url).catch(() => Response.error()));
    return;
  }
  const url = new URL(req.url);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  const rel = url.pathname.slice(scope.pathname.length);

  let key = null;
  if (req.mode === 'navigate') {
    if (rel !== '' && rel !== 'index.html') return;
    key = './';
  }

  // 頁面、樣式與程式：網路優先，逾時 4 秒或斷線退回存好的版本
  if (key || /\.(css|js|webmanifest)$/.test(rel)) {
    e.respondWith(new Promise(resolve => {
      let done = false;
      const finish = r => { if (!done && r) { done = true; resolve(r); } };
      const saved = () => lookup(CACHE, key || req);
      const timer = setTimeout(() => saved().then(finish), 4000);
      fetch(req.url, { cache: 'no-cache' })
        .then(res => {
          clearTimeout(timer);
          if (res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE).then(c => c.put(key || url.pathname, copy));
          }
          finish(res);
        })
        .catch(() => {
          clearTimeout(timer);
          saved().then(r => finish(r || Response.error()));
        });
    }));
    return;
  }

  // 圖片：存好的優先，沒有才上網抓，抓到就存
  const name = rel.startsWith('img/') ? PHOTO_CACHE : CACHE;
  e.respondWith(
    lookup(name, req).then(hit => hit || fetch(req).then(res => {
      if (res.status === 200) {
        const copy = res.clone();
        caches.open(name).then(c => c.put(url.pathname, copy));
      }
      return res;
    }))
  );
});
