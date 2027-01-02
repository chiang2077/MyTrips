// 2027 北海岸 × 宜蘭｜四日山海溫泉互動腳本（2027.02.10 – 02.13）
(function () {
  'use strict';

  var DATA = window.YILAN_DATA;
  if (!DATA) return;

  var STORAGE_KEY = 'mytrips-2027yilan-alpha-v1';

  var state = {
    n1: 'adagio',
    n2: 'justsleep',
    spotFilter: 'all',
    wishes: [],
    checks: {},
    note: ''
  };

  var activeStaySlot = null;
  var lastModalTrigger = null;

  var SLOT_META = {
    n1: {
      key: 'n1',
      nightLabel: '第一晚',
      slotHeading: '第一晚　02.10（週三）北海岸',
      modalTitle: '選擇第一晚北海岸旅宿（五選一）',
      modalSub: '2027.02.10（週三）入住一晚，點選後同步更新地圖、行程與預算。',
      shortDate: '2/10–11',
      nights: 1
    },
    n2: {
      key: 'n2',
      nightLabel: '第二、三晚連住',
      slotHeading: '第二、三晚連住　02.11 – 02.13（週四、五）宜蘭',
      modalTitle: '選擇宜蘭連住兩晚旅宿（五選一）',
      modalSub: '2027.02.11–13 連住兩晚不換房（02.12 週五晚實際金額依官網旺日價公告）。',
      shortDate: '2/11–13',
      nights: 2
    }
  };

  function findStay(list, id) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return list[0];
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var saved = JSON.parse(raw);
      if (saved.n1 && findStay(DATA.NORTH_STAYS, saved.n1).id === saved.n1) state.n1 = saved.n1;
      if (saved.n2 && findStay(DATA.YILAN_STAYS, saved.n2).id === saved.n2) state.n2 = saved.n2;
      if (Array.isArray(saved.wishes)) state.wishes = saved.wishes;
      if (saved.checks && typeof saved.checks === 'object') state.checks = saved.checks;
      if (typeof saved.note === 'string') state.note = saved.note;
    } catch (e) {
      // ignore storage errors
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // ignore storage errors
    }
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmt(num) {
    return Number(num).toLocaleString('zh-TW');
  }

  function restoreFocus(selector) {
    var el = typeof selector === 'string' ? document.querySelector(selector) : selector;
    if (el && typeof el.focus === 'function') {
      try {
        el.focus({ preventScroll: true });
      } catch (e) {
        el.focus();
      }
    }
  }

  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('is-show');
    }, 2400);
  }

  function getSelectedPair() {
    return [
      findStay(DATA.NORTH_STAYS, state.n1),
      findStay(DATA.YILAN_STAYS, state.n2)
    ];
  }

  function getThreeNightStayRange(pair) {
    return {
      min: pair[0].priceMin + pair[1].priceMin * 2,
      max: pair[0].priceMax + pair[1].priceMax * 2
    };
  }

  function renderSelectedBanner() {
    var el = document.getElementById('selected-banner');
    if (!el) return;
    var pair = getSelectedPair();
    var sum = getThreeNightStayRange(pair);
    el.innerHTML =
      '<div class="selected-banner-grid">' +
        '<div class="banner-cell"><span>02.10 第一晚（北海岸）</span><strong>' + esc(pair[0].name) + '</strong></div>' +
        '<div class="banner-cell"><span>02.11–13 連住兩晚（宜蘭）</span><strong>' + esc(pair[1].name) + '</strong></div>' +
        '<div class="banner-cell"><span>三晚房費推估值</span><strong class="tabular">' + fmt(sum.min) + '–' + fmt(sum.max) + ' 元</strong></div>' +
      '</div>' +
      '<a href="#booking" class="btn-subtle">查看預算與預約</a>';
  }

  function buildStayCardHtml(h, meta, mode) {
    var isCurrent = state[meta.key] === h.id;
    var hasDistinctOfficial = h.officialUrl && h.officialUrl !== h.hotelsUrl;
    var priceDisplay = meta.nights === 2
      ? fmt(h.priceMin * 2) + '–' + fmt(h.priceMax * 2) + ' 元／兩晚'
      : h.priceLabel;
    var priceSub = meta.nights === 2
      ? '單晚參考 ' + h.priceLabel + '（週五晚依旺日價）'
      : h.priceNote;

    var actionBtnHtml = mode === 'summary'
      ? '<button type="button" class="btn-accent btn-select-stay" data-open-stay-modal="' + meta.key + '">更換旅宿（五選一）</button>'
      : '<button type="button" class="' + (isCurrent ? 'btn-accent' : 'btn-subtle') + ' btn-select-stay" data-select-stay="' + esc(h.id) + '" data-slot="' + meta.key + '" aria-pressed="' + (isCurrent ? 'true' : 'false') + '">' +
          (isCurrent ? '目前已選此旅宿' : '選為' + meta.nightLabel + '旅宿') +
        '</button>';

    return (
      '<article class="stay-card' + (isCurrent ? ' is-selected' : '') + '">' +
        '<div class="stay-main">' +
          '<div class="stay-meta">' +
            '<span class="stay-area">' + esc(h.area) + '</span>' +
            '<span class="stay-rating tabular">Google ' + esc(h.rating) + ' 分</span>' +
            (isCurrent ? '<span class="stay-selected-pill">已選為' + esc(meta.nightLabel) + '</span>' : '') +
          '</div>' +
          '<h4 class="stay-name">' + esc(h.name) + '</h4>' +
          '<p class="stay-highlight">' + esc(h.highlight) + '</p>' +
          '<dl class="stay-specs">' +
            '<div class="stay-spec-row"><dt>景觀</dt><dd>' + esc(h.view) + '</dd></div>' +
            '<div class="stay-spec-row"><dt>泡湯</dt><dd>' + esc(h.onsen) + '</dd></div>' +
            '<div class="stay-spec-row"><dt>留意</dt><dd>' + esc(h.caveat) + '</dd></div>' +
          '</dl>' +
        '</div>' +
        '<div class="stay-aside">' +
          '<div class="stay-price">' +
            '<strong class="stay-price-val tabular">' + esc(priceDisplay) + '</strong>' +
            '<span class="stay-price-note">' + esc(priceSub) + '</span>' +
          '</div>' +
          '<div class="stay-actions">' +
            actionBtnHtml +
            '<div class="stay-ext-links">' +
              '<a href="' + esc(h.hotelsUrl) + '" target="_blank" rel="noopener" class="text-link">查 ' + meta.shortDate + ' 房價</a>' +
              (hasDistinctOfficial ? '<a href="' + esc(h.officialUrl) + '" target="_blank" rel="noopener" class="text-link">官網房型</a>' : '') +
              '<a href="' + esc(h.mapsUrl) + '" target="_blank" rel="noopener" class="text-link">開啟地圖</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderStays() {
    var wrap = document.getElementById('stay-slots');
    if (!wrap) return;
    var pair = getSelectedPair();
    var items = [
      { meta: SLOT_META.n1, stay: pair[0] },
      { meta: SLOT_META.n2, stay: pair[1] }
    ];

    wrap.innerHTML = items.map(function (item) {
      return (
        '<div class="stay-slot-block">' +
          '<div class="stay-slot-head">' +
            '<h3 class="stay-slot-title">' + esc(item.meta.slotHeading) + '</h3>' +
            '<span class="stay-slot-count">共 5 間候選</span>' +
          '</div>' +
          '<div class="stay-list">' + buildStayCardHtml(item.stay, item.meta, 'summary') + '</div>' +
        '</div>'
      );
    }).join('');
  }

  function renderStayDialog(slotKey) {
    var meta = SLOT_META[slotKey];
    if (!meta) return;
    var titleEl = document.getElementById('stay-dialog-title');
    var subEl = document.getElementById('stay-dialog-sub');
    var listEl = document.getElementById('stay-dialog-list');
    if (titleEl) titleEl.textContent = meta.modalTitle;
    if (subEl) subEl.textContent = meta.modalSub;
    if (listEl) {
      var list = slotKey === 'n1' ? DATA.NORTH_STAYS : DATA.YILAN_STAYS;
      listEl.innerHTML = list.map(function (h) {
        return buildStayCardHtml(h, meta, 'modal');
      }).join('');
    }
  }

  function openStayDialog(slotKey, triggerEl) {
    var dialog = document.getElementById('stay-dialog');
    if (!dialog) return;
    activeStaySlot = slotKey;
    lastModalTrigger = triggerEl || document.activeElement;
    renderStayDialog(slotKey);
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    var body = dialog.querySelector('.dialog-body');
    if (body) body.scrollTop = 0;
  }

  function renderItinerary() {
    var wrap = document.getElementById('itinerary-list');
    if (!wrap) return;
    var pair = getSelectedPair();

    wrap.innerHTML = DATA.DAYS.map(function (d) {
      var stayStrip = '';
      if (d.staySlot) {
        var stay = d.staySlot === 'n1' ? pair[0] : pair[1];
        stayStrip =
          '<div class="day-stay-strip">' +
            '<span class="day-stay-label">' + esc(d.stayLabel || '當晚下榻旅宿') + '</span>' +
            '<strong>' + esc(stay.name) + '</strong>' +
            '<span class="day-stay-meta">' + esc(stay.area) + '　' + esc(stay.priceLabel) + '</span>' +
            '<button type="button" class="text-link btn-as-link no-print" data-open-stay-modal="' + d.staySlot + '">更換此段旅宿（五選一）</button>' +
          '</div>';
      }

      var stopsHtml = d.stops.map(function (s) {
        var mapBtn = s.mapQuery
          ? '<a href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.mapQuery) + '" target="_blank" rel="noopener" class="text-link">開啟地圖</a>'
          : '';
        var telBtn = s.phone
          ? '<a href="tel:' + esc(s.phone.replace(/-/g, '')) + '" class="text-link">訂位電話 ' + esc(s.phone) + '</a>'
          : '';
        var photoHtml = s.photo
          ? '<figure class="stop-photo"><img src="' + esc(s.photo) + '" alt="' + esc(s.photoCaption || s.name) + '" width="1600" height="1000" loading="lazy"><figcaption>' + esc(s.photoCaption || '') + '</figcaption></figure>'
          : '';
        var isSealTag = s.tag && /預約/.test(s.tag);
        return (
          '<li class="stop">' +
            '<span class="stop-time tabular">' + esc(s.time) + '</span>' +
            '<div class="stop-content">' +
              '<div class="stop-head">' +
                '<h4>' + esc(s.name) + '</h4>' +
                (s.tag ? '<span class="stop-tag' + (isSealTag ? ' is-seal' : '') + '">' + esc(s.tag) + '</span>' : '') +
              '</div>' +
              '<p class="stop-desc">' + esc(s.desc) + '</p>' +
              ((s.transit || mapBtn || telBtn)
                ? '<div class="stop-meta">' +
                    (s.transit ? '<span class="stop-transit">' + esc(s.transit) + '</span>' : '') +
                    telBtn +
                    mapBtn +
                  '</div>'
                : '') +
              (s.rainTip ? '<p class="stop-rain">雨天建議：' + esc(s.rainTip) + '</p>' : '') +
              photoHtml +
            '</div>' +
          '</li>'
        );
      }).join('');

      return (
        '<article class="day-card">' +
          '<aside class="day-aside">' +
            '<header class="day-header">' +
              '<div class="day-kicker">' +
                '<span class="day-num tabular">第 ' + d.day + ' 天</span>' +
                '<span class="day-date-pill tabular">' + esc(d.date + ' ' + d.weekday) + '</span>' +
              '</div>' +
              '<h3>' + esc(d.title) + '</h3>' +
            '</header>' +
            '<p class="day-lead">' + esc(d.lead) + '</p>' +
            stayStrip +
          '</aside>' +
          '<div class="day-main">' +
            '<figure class="day-hero">' +
              '<img src="' + esc(d.photo) + '" alt="' + esc(d.photoAlt) + '" width="1600" height="900" loading="lazy">' +
              '<figcaption class="day-cap">' + esc(d.photoCaption) + '</figcaption>' +
            '</figure>' +
            '<ol class="stops">' + stopsHtml + '</ol>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  function buildSpotCardHtml(s) {
    var wished = state.wishes.indexOf(s.name) !== -1;
    return (
      '<article class="spot-card' + (wished ? ' is-wished' : '') + '">' +
        '<div class="spot-top">' +
          '<span class="spot-area">' + esc(s.catLabel + '　' + s.area) + '</span>' +
          '<button type="button" class="wish-btn" data-wish="' + esc(s.name) + '" aria-pressed="' + (wished ? 'true' : 'false') + '">' +
            (wished ? '已收藏' : '加入收藏') +
          '</button>' +
        '</div>' +
        '<h4>' + esc(s.name) + '</h4>' +
        '<div class="spot-body">' +
          '<p class="spot-desc">' + esc(s.desc) + '</p>' +
          (s.note ? '<p class="spot-note">' + esc(s.note) + '</p>' : '') +
        '</div>' +
        '<div class="spot-foot">' +
          '<span>停車：' + esc(s.parking) + '</span>' +
          '<a href="' + esc(s.mapsUrl) + '" target="_blank" rel="noopener" class="text-link">開啟地圖</a>' +
        '</div>' +
      '</article>'
    );
  }

  function renderSpotsPreview() {
    var previewWrap = document.getElementById('spots-preview-grid');
    if (previewWrap) {
      var featured = DATA.SPOTS.filter(function (s) { return s.featured; });
      previewWrap.innerHTML = featured.map(buildSpotCardHtml).join('');
    }

    var bar = document.getElementById('spots-modal-bar');
    if (bar) {
      var wishSummary = state.wishes.length
        ? '目前已收藏 ' + state.wishes.length + ' 處：' + state.wishes.join('、')
        : '尚無收藏店家，可開啟清單依分類挑選。';
      bar.innerHTML =
        '<p class="spots-wish-status">' + esc(wishSummary) + '</p>' +
        '<button type="button" class="btn-accent" data-open-spots-modal>查看全部 ' + DATA.SPOTS.length + ' 處店家</button>';
    }
  }

  function renderSpotsDialog() {
    var dialog = document.getElementById('spots-dialog');
    if (!dialog) return;

    dialog.querySelectorAll('[data-spot-filter]').forEach(function (btn) {
      var cat = btn.getAttribute('data-spot-filter');
      btn.setAttribute('aria-pressed', cat === state.spotFilter ? 'true' : 'false');
    });

    var grid = document.getElementById('spots-dialog-grid');
    if (!grid) return;

    var list = DATA.SPOTS.filter(function (s) {
      return state.spotFilter === 'all' || s.cat === state.spotFilter;
    });
    grid.innerHTML = list.map(buildSpotCardHtml).join('');
  }

  function openSpotsDialog(triggerEl) {
    var dialog = document.getElementById('spots-dialog');
    if (!dialog) return;
    lastModalTrigger = triggerEl || document.activeElement;
    renderSpotsDialog();
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    var body = dialog.querySelector('.dialog-body');
    if (body) body.scrollTop = 0;
  }

  function renderSpots() {
    renderSpotsPreview();
    renderSpotsDialog();
  }

  function buildBookingSummary() {
    var pair = getSelectedPair();
    var sum = getThreeNightStayRange(pair);
    var lines = [
      '北海岸 × 宜蘭四日山海溫泉（2027.02.10 – 02.13）',
      '02.10 第一晚（北海岸）：' + pair[0].name + '（' + pair[0].priceLabel + '）',
      '02.11–13 第二、三晚連住（宜蘭）：' + pair[1].name + '（' + pair[1].priceLabel + ' × 2 晚）',
      '三晚房費推估值：約 ' + fmt(sum.min) + '–' + fmt(sum.max) + ' 元（週五晚依官網旺日價）',
      '02.11 或 02.12 晚餐：' + DATA.YUANSHAO.name + '（' + DATA.YUANSHAO.phone + '）'
    ];
    if (state.wishes.length) {
      lines.push('收藏店家：' + state.wishes.join('、'));
    }
    if (state.note.trim()) {
      lines.push('備註：' + state.note.trim());
    }
    return lines.join('\n');
  }

  function renderBookingChecklistAndBudget() {
    var pair = getSelectedPair();
    var sum = getThreeNightStayRange(pair);
    var foodMin = 6500;
    var foodMax = 9500;
    var fuelMin = 900;
    var fuelMax = 1300;

    // 勾選鍵值綁定旅宿 id，切換旅宿時不會把「已訂房」誤帶到新旅宿
    var tasks = [
      {
        id: 'book-n1:' + pair[0].id,
        label: '02.10 第一晚：' + pair[0].name,
        linkLabel: '查 2/10–11 房價',
        href: pair[0].hotelsUrl
      },
      {
        id: 'book-n2-2n:' + pair[1].id,
        label: '02.11–13 連住兩晚：' + pair[1].name,
        linkLabel: '查 2/11–13 房價',
        href: pair[1].hotelsUrl
      },
      {
        id: 'book-yuanshao-luodong',
        label: '02.11 或 02.12 晚餐：猿燒季節料理（羅東店）',
        linkLabel: '撥打 ' + DATA.YUANSHAO.phone,
        href: 'tel:' + DATA.YUANSHAO.phone.replace(/-/g, '')
      },
      {
        id: 'book-lunch',
        label: '02.13 午餐「里海咖啡」與預約制海景咖啡',
        linkLabel: '開啟店家清單',
        openSpots: true
      }
    ];

    var ckList = document.getElementById('ck-list');
    var ckProg = document.getElementById('ck-progress');
    if (ckList) {
      var doneCount = 0;
      ckList.innerHTML = tasks.map(function (t) {
        var done = Boolean(state.checks[t.id]);
        if (done) doneCount += 1;
        var actionHtml;
        if (t.openSpots) {
          actionHtml = '<button type="button" class="ck-link btn-as-link" data-open-spots-modal>' + esc(t.linkLabel) + '</button>';
        } else {
          var isExt = /^https?:/.test(t.href);
          actionHtml = '<a href="' + esc(t.href) + '"' + (isExt ? ' target="_blank" rel="noopener"' : '') + ' class="ck-link">' + esc(t.linkLabel) + '</a>';
        }
        return (
          '<li class="ck-item' + (done ? ' is-done' : '') + '">' +
            '<label>' +
              '<input type="checkbox" data-ck="' + esc(t.id) + '"' + (done ? ' checked' : '') + '>' +
              '<span>' + esc(t.label) + '</span>' +
            '</label>' +
            actionHtml +
          '</li>'
        );
      }).join('');
      if (ckProg) ckProg.textContent = doneCount + ' / ' + tasks.length + ' 已完成';
    }

    var rowsEl = document.getElementById('budget-rows');
    var totalEl = document.getElementById('budget-total-val');
    if (rowsEl) {
      rowsEl.innerHTML =
        '<li><div>住宿三晚<span class="budget-label-sub">' + esc(pair[0].name + ' 1 晚 ＋ ' + pair[1].name + ' 連住 2 晚') + '</span></div><strong class="tabular">' + fmt(sum.min) + '–' + fmt(sum.max) + ' 元</strong></li>' +
        '<li><div>餐飲與咖啡<span class="budget-label-sub">猿燒羅東店、龜吼與南方澳海鮮、海景咖啡、里海午餐</span></div><strong class="tabular">' + fmt(foodMin) + '–' + fmt(foodMax) + ' 元</strong></li>' +
        '<li><div>自駕交通<span class="budget-label-sub">油資、國道通行費與停車（含蘇澳、羅東）</span></div><strong class="tabular">' + fmt(fuelMin) + '–' + fmt(fuelMax) + ' 元</strong></li>';
    }
    if (totalEl) {
      totalEl.textContent = fmt(sum.min + foodMin + fuelMin) + ' – ' + fmt(sum.max + foodMax + fuelMax) + ' 元';
    }
  }

  function updateSummaryText() {
    var text = buildBookingSummary();
    var summaryBox = document.getElementById('decision-summary');
    if (summaryBox) summaryBox.textContent = text;
    var lineBtn = document.getElementById('btn-line-share');
    if (lineBtn) lineBtn.href = 'https://line.me/R/share?text=' + encodeURIComponent(text);
  }

  function renderBookingAndBudget() {
    renderBookingChecklistAndBudget();
    updateSummaryText();
  }

  /* ---------- Leaflet Map（含離線退回提示、無折返海岸動線與雪隧返程虛線） ---------- */
  var map = null;
  var routeLayer = null;
  var markerLayer = null;

  function kindColor(kind) {
    if (kind === 'start') return '#12313A';
    if (kind === 'dinner') return '#B5432E';
    if (kind === 'stay') return '#C57B18';
    if (kind === 'cafe') return '#17525C';
    return '#4A8FE7';
  }

  function initOrUpdateMap() {
    var el = document.getElementById('route-map');
    if (!el) return;
    if (typeof window.L === 'undefined') {
      el.innerHTML = '<div class="map-empty">目前為離線狀態且尚未快取地圖程式，請直接參考下方逐日行程與各站地圖連結。</div>';
      return;
    }

    if (!map) {
      el.innerHTML = '';
      map = window.L.map(el, { scrollWheelZoom: false }).setView([24.94, 121.74], 9);
      if (map.attributionControl) {
        map.attributionControl.setPrefix(false);
      }
      window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map);
      routeLayer = window.L.layerGroup().addTo(map);
      markerLayer = window.L.layerGroup().addTo(map);
    }

    routeLayer.clearLayers();
    markerLayer.clearLayers();

    var pair = getSelectedPair();
    var s1 = pair[0];
    var s2 = pair[1];

    // 北海岸各點依經度由西向東順排（例如選三芝旅宿時不先跑石門再折返三芝）
    var northStops = [
      { lat: 25.2913, lng: 121.5476 },
      { lat: 25.2286, lng: 121.6481 },
      { lat: s1.lat, lng: s1.lng }
    ].sort(function (a, b) { return a.lng - b.lng; });

    var coords = [[25.0478, 121.5170]]
      .concat(northStops.map(function (p) { return [p.lat, p.lng]; }))
      .concat([
        [25.1282, 121.9234],
        [25.0072, 122.0022],
        [24.8726, 121.8409],
        [s2.lat, s2.lng],
        [24.5818, 121.8702],
        [DATA.YUANSHAO.lat, DATA.YUANSHAO.lng]
      ]);

    var mainLine = window.L.polyline(coords, {
      color: '#17525C',
      weight: 4,
      opacity: 0.9
    }).addTo(routeLayer);

    // 第四天由宜蘭／礁溪經雪山隧道返回台北（虛線標示返程）
    window.L.polyline([
      [s2.lat, s2.lng],
      [24.94, 121.69],
      [25.0478, 121.5170]
    ], {
      color: '#734A0E',
      weight: 3,
      opacity: 0.72,
      dashArray: '6 8'
    }).addTo(routeLayer);

    var points = DATA.STATIC_POINTS.concat([
      {
        name: '02.10 第一晚：' + s1.name,
        lat: s1.lat,
        lng: s1.lng,
        kind: 'stay',
        desc: s1.area + '　' + s1.priceLabel
      },
      {
        name: '02.11–13 連住兩晚：' + s2.name,
        lat: s2.lat,
        lng: s2.lng,
        kind: 'stay',
        desc: s2.area + '　' + s2.priceLabel
      }
    ]);

    points.forEach(function (pt) {
      var marker = window.L.circleMarker([pt.lat, pt.lng], {
        radius: pt.kind === 'dinner' || pt.kind === 'stay' ? 11 : 9,
        color: '#FFFFFF',
        weight: 2,
        fillColor: kindColor(pt.kind),
        fillOpacity: 0.96
      }).addTo(markerLayer);

      marker.bindPopup(
        '<strong class="map-popup-title">' + esc(pt.name) + '</strong><br>' +
        '<span class="map-popup-desc">' + esc(pt.desc) + '</span>'
      );
    });

    map.fitBounds(mainLine.getBounds().pad(0.16));
  }

  function renderAll() {
    renderSelectedBanner();
    renderStays();
    renderItinerary();
    renderSpots();
    renderBookingAndBudget();
    initOrUpdateMap();
  }

  function closeDialog(dialog) {
    if (!dialog) return;
    if (typeof dialog.close === 'function' && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
      restoreFocus(lastModalTrigger);
    }
  }

  function bindDialogShell(dialog) {
    if (!dialog) return;
    // 點擊原生 ::backdrop 區域時關閉
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) {
        closeDialog(dialog);
      }
    });
    dialog.addEventListener('close', function () {
      if (lastModalTrigger && document.contains(lastModalTrigger)) {
        restoreFocus(lastModalTrigger);
      }
      lastModalTrigger = null;
    });
  }

  function bindEvents() {
    bindDialogShell(document.getElementById('stay-dialog'));
    bindDialogShell(document.getElementById('spots-dialog'));

    document.addEventListener('click', function (e) {
      var closeBtn = e.target.closest('[data-close-dialog]');
      if (closeBtn) {
        closeDialog(closeBtn.closest('dialog'));
        return;
      }

      var openStayBtn = e.target.closest('[data-open-stay-modal]');
      if (openStayBtn) {
        openStayDialog(openStayBtn.getAttribute('data-open-stay-modal'), openStayBtn);
        return;
      }

      var openSpotsBtn = e.target.closest('[data-open-spots-modal]');
      if (openSpotsBtn) {
        openSpotsDialog(openSpotsBtn);
        return;
      }

      var stayBtn = e.target.closest('[data-select-stay]');
      if (stayBtn) {
        var sid = stayBtn.getAttribute('data-select-stay');
        var slot = stayBtn.getAttribute('data-slot');
        state[slot] = sid;
        saveState();
        renderAll();
        var stayDialog = document.getElementById('stay-dialog');
        closeDialog(stayDialog);
        var list = slot === 'n1' ? DATA.NORTH_STAYS : DATA.YILAN_STAYS;
        showToast('已選擇：' + findStay(list, sid).name);
        return;
      }

      var filterBtn = e.target.closest('[data-spot-filter]');
      if (filterBtn) {
        state.spotFilter = filterBtn.getAttribute('data-spot-filter');
        renderSpotsDialog();
        return;
      }

      var wishBtn = e.target.closest('[data-wish]');
      if (wishBtn) {
        var name = wishBtn.getAttribute('data-wish');
        var inModal = Boolean(wishBtn.closest('dialog'));
        var idx = state.wishes.indexOf(name);
        if (idx === -1) {
          state.wishes.push(name);
          showToast('已收藏：' + name);
        } else {
          state.wishes.splice(idx, 1);
          showToast('已取消收藏：' + name);
        }
        saveState();
        renderSpots();
        updateSummaryText();
        var scopeSel = inModal ? '#spots-dialog ' : '#spots-preview-grid ';
        restoreFocus(scopeSel + '[data-wish="' + name.replace(/"/g, '\\"') + '"]');
      }
    });

    document.addEventListener('change', function (e) {
      var ck = e.target.closest('[data-ck]');
      if (!ck) return;
      var cid = ck.getAttribute('data-ck');
      state.checks[cid] = ck.checked;
      saveState();
      renderBookingChecklistAndBudget();
      restoreFocus('[data-ck="' + cid.replace(/"/g, '\\"') + '"]');
    });

    var noteEl = document.getElementById('trip-note');
    if (noteEl) {
      noteEl.value = state.note;
      noteEl.addEventListener('input', function () {
        state.note = noteEl.value;
        saveState();
        updateSummaryText();
      });
    }

    var copyBtn = document.getElementById('btn-copy-decision');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var text = buildBookingSummary();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            showToast('已複製行程摘要');
          }).catch(function () {
            fallbackCopy(text);
          });
        } else {
          fallbackCopy(text);
        }
      });
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('已複製行程摘要');
    } catch (e) {
      showToast('請長按上方摘要文字手動複製');
    }
    ta.remove();
  }

  function stampSeal() {
    var seal = document.getElementById('agency-seal');
    var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!seal || calm || typeof IntersectionObserver === 'undefined') return;
    seal.classList.add('is-waiting');
    new IntersectionObserver(function (entries, io) {
      if (!entries.some(function (e) { return e.isIntersecting; })) return;
      io.disconnect();
      var press = function () { seal.classList.replace('is-waiting', 'is-stamped'); };
      if (seal.complete) press();
      else {
        seal.addEventListener('load', press, { once: true });
        seal.addEventListener('error', press, { once: true });
      }
    }, { threshold: 0.6 }).observe(seal);
  }

  function registerSW() {
    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
      var hadController = !!navigator.serviceWorker.controller;
      var reloading = false;
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (hadController && !reloading) {
          reloading = true;
          location.reload();
        }
      });
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(function (reg) {
        if (!reg || !reg.update) return;
        reg.update();
        document.addEventListener('visibilitychange', function () {
          if (document.visibilityState === 'visible') reg.update();
        });
      }).catch(function () {});
    }
  }

  function init() {
    loadState();
    renderAll();
    bindEvents();
    stampSeal();
    registerSW();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
