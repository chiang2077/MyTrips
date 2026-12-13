/* 2027 石垣島冬日慢旅：地圖、預算試算、出發前清單 */
(() => {
  'use strict';

  /* ---------------- 地點（座標來自 Google 地圖，2026-12-13 查詢） ---------------- */
  const P = {
    airport:   { name: '新石垣機場', q: '新石垣空港', at: [24.3959677, 124.2457641] },
    vessel:    { name: '貝賽爾飯店石垣島', q: 'ベッセルホテル石垣島', at: [24.339708, 124.1515361], hotel: true },
    market:    { name: '石垣市公設市場', q: '石垣市公設市場', at: [24.3396409, 124.1580821] },
    hitoshi:   { name: '鮪魚居酒屋（ひとし 本店）', q: 'マグロ専門居酒屋ひとし 本店', at: [24.3444306, 124.1524806] },
    port:      { name: '石垣港離島碼頭', q: '石垣港離島ターミナル', at: [24.335002, 124.157234] },
    ohara:     { name: '西表島大原港（仲間川遊船）', q: '大原港 西表島', at: [24.2719955, 123.8829302] },
    yubu:      { name: '由布島水牛車', q: '由布島 水牛車', at: [24.3426091, 123.9308513] },
    taketomi:  { name: '竹富港', q: '竹富港', at: [24.3358721, 124.0935011] },
    ishigakiya:{ name: '石垣牛燒肉 石垣屋', q: '石垣牛焼肉 石垣屋', at: [24.338558, 124.180109] },
    tamatori:  { name: '玉取崎展望台', q: '玉取崎展望台', at: [24.4905397, 124.2789085] },
    kabira:    { name: '川平灣玻璃底船', q: '川平公園 グラスボート', at: [24.4607941, 124.1430533] },
    gohanya:   { name: '川平食堂（KABIRA ごはん屋）', q: 'KABIRA ごはん屋', at: [24.4614705, 124.1415346] },
    yaima:     { name: '石垣八重山民俗村', q: '石垣やいま村', at: [24.4046613, 124.1444504] },
    ana:       { name: '全日空洲際度假村海灣翼', q: 'ANAインターコンチネンタル石垣リゾート', at: [24.3350326, 124.1876503], hotel: true },
    donki:     { name: '唐吉訶德石垣島店', q: 'ドン・キホーテ 石垣島店', at: [24.3415409, 124.1918949] },
    yamamoto:  { name: '燒肉 山本', q: '焼肉やまもと 石垣', at: [24.3414858, 124.1497496] }
  };

  const DAYS = {
    1: { label: '2/9',  stops: ['airport', 'vessel', 'market', 'hitoshi'] },
    2: { label: '2/10', stops: ['vessel', 'port', 'ohara', 'yubu', 'taketomi', 'port', 'ishigakiya'] },
    3: { label: '2/11', stops: ['vessel', 'tamatori', 'kabira', 'gohanya', 'yaima', 'ana'] },
    4: { label: '2/12', stops: ['ana', 'donki', 'yamamoto'] },
    5: { label: '2/13', stops: ['ana', 'airport'] }
  };

  const DAY_COLOR = { 1: '#0369a1', 2: '#0f766e', 3: '#c2410c', 4: '#9d174d', 5: '#475569' };

  const gmaps = (q) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);

  /* ---------------- 地圖 ---------------- */
  const mapEl = document.getElementById('leaflet');
  const listEl = document.getElementById('map-list');
  const fallbackEl = document.querySelector('.map-fallback');
  const filterBtns = document.querySelectorAll('.map-filter button');
  let map = null;
  let layer = null;

  function stopsFor(day) {
    if (day !== 'all') return DAYS[day].stops.map((k) => ({ k, day: Number(day) }));
    const seen = new Set();
    const out = [];
    Object.keys(DAYS).forEach((d) => {
      DAYS[d].stops.forEach((k) => {
        if (!seen.has(k)) { seen.add(k); out.push({ k, day: Number(d) }); }
      });
    });
    return out;
  }

  function renderList(day) {
    const items = stopsFor(day);
    const shown = new Set();
    listEl.innerHTML = '';
    let n = 0;
    items.forEach(({ k, day: d }) => {
      if (day !== 'all' && shown.has(k)) return; // 同一天重複的點（例如碼頭）只列一次
      shown.add(k);
      n += 1;
      const p = P[k];
      const li = document.createElement('li');
      li.innerHTML =
        '<span class="pin' + (p.hotel ? ' is-hotel' : '') + '" style="--c:' + DAY_COLOR[d] + '" aria-hidden="true">' + n + '</span>' +
        '<div><button type="button" data-k="' + k + '">' + p.name + '</button>' +
        '<small>' + (day === 'all' ? DAYS[d].label + ' 起' : '') +
        ' <a href="' + gmaps(p.q) + '">Google 地圖</a></small></div>';
      listEl.appendChild(li);
    });
    return items.filter((it, i) => items.findIndex((x) => x.k === it.k) === i);
  }

  function renderMap(day, keys) {
    if (!map) return;
    if (layer) layer.remove();
    layer = L.layerGroup().addTo(map);
    const latlngs = [];
    keys.forEach(({ k, day: d }, i) => {
      const p = P[k];
      const icon = L.divIcon({
        className: 'pin-icon' + (p.hotel ? ' is-hotel' : ''),
        html: '<b style="--c:' + DAY_COLOR[d] + '">' + String(i + 1) + '</b>',
        iconSize: [24, 24]
      });
      L.marker(p.at, { icon, title: p.name, alt: p.name })
        .bindPopup('<b>' + p.name + '</b><br><a href="' + gmaps(p.q) + '" target="_blank" rel="noopener">在 Google 地圖開啟</a>')
        .addTo(layer);
      latlngs.push(p.at);
    });
    if (day !== 'all') {
      const route = DAYS[day].stops.map((k) => P[k].at);
      L.polyline(route, { color: DAY_COLOR[day], weight: 3, dashArray: '6 6' }).addTo(layer);
    }
    map.fitBounds(L.latLngBounds(latlngs).pad(0.15), { maxZoom: 14 });
  }

  function selectDay(day) {
    filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.day === day)));
    const keys = renderList(day);
    renderMap(day, keys);
  }

  function initMap() {
    if (typeof window.L === 'undefined') {
      fallbackEl.hidden = false;
      mapEl.hidden = true;
      return;
    }
    map = L.map(mapEl, { scrollWheelZoom: false });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);
  }

  listEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-k]');
    if (!btn || !map) return;
    const p = P[btn.dataset.k];
    map.setView(p.at, 15);
    layer.eachLayer((m) => { if (m.options && m.options.title === p.name) m.openPopup(); });
    mapEl.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
  });
  filterBtns.forEach((b) => b.addEventListener('click', () => selectDay(b.dataset.day)));

  // 每日行程的「在地圖上看這一天」：先切到那一天，再交給錨點捲到地圖
  document.querySelectorAll('[data-map-day]').forEach((a) => {
    a.addEventListener('click', () => selectDay(a.dataset.mapDay));
  });

  /* ---------------- 預算 ---------------- */
  // 住宿為 2026-12-13 jalan／樂天實查；機票為先前 Trip.com 查價；其餘為估算（est: true）
  const FLIGHT_NTD = { bare: 17074, shared: 19676, each: 22278 };
  const JPY = {
    vessel: 34292,       // 雙床房 26㎡ 含早餐，2 晚
    early: 17146,        // 多訂 2/8 一晚
    ana: 77500,          // 海灣翼海景雙床房 含早餐，2 晚
    taxi: 15300,         // 島上計程車：機場來回、碼頭、晚餐往返
    charter: 30000,      // 2/11 觀光計程車 5–6 小時
    tour: 30000,         // 三島一日團 ¥15,000 × 2
    tickets: 6000,       // 玻璃底船、民俗村
    food: 81000,         // 4 頓晚餐＋午餐點心（早餐含在房價）
    star: 10000          // 觀星導覽 ¥5,000 × 2
  };
  const TPE_TAXI_NTD = 1300;

  const form = document.querySelector('.budget-form');
  const rowsEl = document.querySelector('[data-rows]');
  const totalEl = document.querySelector('[data-total]');
  const perEl = document.querySelector('[data-per]');
  const heroTotal = document.querySelector('[data-total-hero]');

  const ntd = (v) => 'NT$' + Math.round(v).toLocaleString('en-US');
  const yen = (v) => '¥' + Math.round(v).toLocaleString('en-US');

  function calc() {
    const bag = form.querySelector('input[name="bag"]:checked').value;
    const early = form.elements.early.checked;
    const star = form.elements.star.checked;
    let rate = parseFloat(form.elements.rate.value);
    if (!(rate > 0.1 && rate < 0.4)) rate = 0.21;

    const vessel = JPY.vessel + (early ? JPY.early : 0);
    const lodgingTax = Math.round((vessel + JPY.ana) * 0.02);
    const rows = [
      { name: '機票（2 人）', note: { bare: '只帶手提', shared: '共用 1 件託運', each: '各 1 件託運' }[bag], ntd: FLIGHT_NTD[bag] },
      { name: '貝賽爾飯店', note: early ? '3 晚，含 2/8' : '2 晚', jpy: vessel },
      { name: '全日空洲際海灣翼', note: '2 晚', jpy: JPY.ana },
      { name: '住宿稅 2%', note: '入住時付', jpy: lodgingTax, est: true },
      { name: '台北到桃園機場計程車', ntd: TPE_TAXI_NTD, est: true },
      { name: '島上計程車', jpy: JPY.taxi, est: true },
      { name: '2/11 包車', note: '5–6 小時', jpy: JPY.charter, est: true },
      { name: '三島一日團', jpy: JPY.tour, est: true },
      { name: '玻璃底船、民俗村', jpy: JPY.tickets, est: true },
      { name: '餐飲', note: '早餐含在房價', jpy: JPY.food, est: true }
    ];
    if (star) rows.push({ name: '觀星導覽', jpy: JPY.star, est: true });

    let total = 0;
    rowsEl.innerHTML = '';
    rows.forEach((r) => {
      const v = r.ntd != null ? r.ntd : r.jpy * rate;
      total += v;
      const tr = document.createElement('tr');
      tr.innerHTML =
        '<th scope="row">' + r.name + (r.est ? '<span class="est">估</span>' : '') +
        (r.note ? '<small>' + r.note + '</small>' : '') + '</th>' +
        '<td>' + ntd(v) + (r.jpy != null ? '<small>' + yen(r.jpy) + '</small>' : '') + '</td>';
      rowsEl.appendChild(tr);
    });
    totalEl.textContent = ntd(total);
    perEl.textContent = ntd(total / 2);
    if (heroTotal) heroTotal.textContent = ntd(total) + '，每人約 ' + ntd(total / 2);
  }
  form.addEventListener('input', calc);
  form.addEventListener('submit', (e) => e.preventDefault());

  /* ---------------- 出發前清單 ---------------- */
  const KEY = 'ishigaki2027-todo';
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { saved = {}; }
  document.querySelectorAll('[data-todo]').forEach((box) => {
    box.checked = Boolean(saved[box.dataset.todo]);
    box.addEventListener('change', () => {
      saved[box.dataset.todo] = box.checked;
      try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) { /* 私密模式下不儲存 */ }
    });
  });

  /* ---------------- 每日分頁（一次看一天） ---------------- */
  const tabs = [...document.querySelectorAll('.tickets [role="tab"]')];
  const dayEls = [...document.querySelectorAll('.day')];
  const pager = document.querySelector('.day-pager');
  const pagerPos = pager.querySelector('.day-pager-pos');
  const [prevBtn, nextBtn] = pager.querySelectorAll('button');
  let current = 1;

  function showDay(n, opts = {}) {
    n = Math.min(Math.max(n, 1), dayEls.length);
    current = n;
    dayEls.forEach((el, i) => { el.hidden = i + 1 !== n; });
    tabs.forEach((t, i) => {
      const on = i + 1 === n;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    pagerPos.textContent = '0' + n + ' / 0' + dayEls.length;
    prevBtn.disabled = n === 1;
    nextBtn.disabled = n === dayEls.length;
    if (opts.focusTab) tabs[n - 1].focus();
    if (opts.scroll) dayEls[n - 1].scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }

  dayEls.forEach((el, i) => {
    el.setAttribute('role', 'tabpanel');
    el.setAttribute('aria-labelledby', 'tab-d' + (i + 1));
  });
  pager.hidden = false;
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => showDay(i + 1));
    t.addEventListener('keydown', (e) => {
      const k = { ArrowRight: 1, ArrowLeft: -1, Home: -99, End: 99 }[e.key];
      if (!k) return;
      e.preventDefault();
      showDay(k === -99 ? 1 : k === 99 ? dayEls.length : current + k, { focusTab: true });
    });
  });
  prevBtn.addEventListener('click', () => showDay(current - 1, { scroll: true }));
  nextBtn.addEventListener('click', () => showDay(current + 1, { scroll: true }));

  function fromHash() {
    const m = /^#d([1-5])$/.exec(location.hash);
    if (m) showDay(Number(m[1]), { scroll: true });
  }
  window.addEventListener('hashchange', fromHash);
  showDay(1);
  fromHash();

  /* ---------------- 啟動 ---------------- */
  calc();
  initMap();
  selectDay('all');

  // 導覽列標出目前所在的區塊
  var navLinks = [].slice.call(document.querySelectorAll('.bar-nav a'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) {
          if (a.getAttribute('href') === '#' + en.target.id) {
            a.setAttribute('aria-current', 'true');
            if (a.scrollIntoView && a.parentNode.scrollWidth > a.parentNode.clientWidth) {
              a.parentNode.scrollTo({ left: a.offsetLeft - 16, behavior: 'auto' });
            }
          } else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navLinks.forEach(function (a) {
      var sec = document.querySelector(a.getAttribute('href'));
      if (sec) io.observe(sec);
    });
  }
})();
