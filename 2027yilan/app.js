// 2027 北海岸 × 宜蘭三日慢旅｜正式版 alpha（兩晚各 5 選 1 高評價住宿＋動態 OSM 地圖＋訂房清單）
(function () {
  'use strict';

  var DATA = window.YILAN_DATA;
  if (!DATA) return;

  var STORAGE_KEY = 'mytrips-2027yilan-alpha-v1';

  var state = {
    n1: 'adagio',
    n2: 'justsleep',
    spotFilter: 'all',
    showAllSpots: false,
    wishes: [],
    checks: {},
    note: ''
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

  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('is-show');
    }, 2600);
  }

  function getSelectedPair() {
    return [
      findStay(DATA.NORTH_STAYS, state.n1),
      findStay(DATA.YILAN_STAYS, state.n2)
    ];
  }

  function renderSelectedBanner() {
    var el = document.getElementById('selected-banner');
    if (!el) return;
    var pair = getSelectedPair();
    var minSum = pair[0].priceMin + pair[1].priceMin;
    var maxSum = pair[0].priceMax + pair[1].priceMax;
    el.innerHTML =
      '<div class="selected-banner-grid">' +
        '<div><span>2/10（三）北海岸</span><strong>' + esc(pair[0].name) + '</strong></div>' +
        '<div><span>2/11（四）宜蘭</span><strong>' + esc(pair[1].name) + '</strong></div>' +
        '<div><span>兩晚參考房費</span><strong class="tabular">' + fmt(minSum) + '–' + fmt(maxSum) + ' 元</strong></div>' +
      '</div>' +
      '<a href="#booking" class="btn-accent">去訂房清單 →</a>';
  }

  function renderStays() {
    var wrap = document.getElementById('stay-slots');
    if (!wrap) return;

    var slots = [
      {
        key: 'n1',
        title: '第 1 晚｜2/10（週三）北海岸 5 選 1',
        shortDate: '2/10–11',
        list: DATA.NORTH_STAYS,
        currentId: state.n1
      },
      {
        key: 'n2',
        title: '第 2 晚｜2/11（週四）宜蘭 5 選 1（近猿燒宜蘭店）',
        shortDate: '2/11–12',
        list: DATA.YILAN_STAYS,
        currentId: state.n2
      }
    ];

    wrap.innerHTML = slots.map(function (slot) {
      var cards = slot.list.map(function (h, idx) {
        var selected = slot.currentId === h.id;
        var hasDistinctOfficial = h.officialUrl && h.officialUrl !== h.hotelsUrl;
        return (
          '<article class="stay-card' + (selected ? ' is-selected' : '') + '">' +
            '<div class="stay-head">' +
              '<div>' +
                '<span class="stay-area">0' + (idx + 1) + '　' + esc(h.area) + '</span>' +
                '<h4>' + esc(h.name) + '</h4>' +
              '</div>' +
              '<span class="stay-rating tabular">★ ' + esc(h.rating) + '</span>' +
            '</div>' +
            '<div class="stay-price">' +
              '<strong class="tabular">' + esc(h.priceLabel) + '</strong>' +
              '<span>' + esc(h.priceNote) + '</span>' +
            '</div>' +
            '<div class="stay-chips">' +
              h.chips.map(function (c) { return '<span class="stay-chip">' + esc(c) + '</span>'; }).join('') +
            '</div>' +
            '<p class="stay-highlight">' + esc(h.highlight) + '</p>' +
            '<ul class="stay-specs">' +
              '<li><strong>景觀：</strong>' + esc(h.view) + '</li>' +
              '<li><strong>泡湯：</strong>' + esc(h.onsen) + '</li>' +
            '</ul>' +
            '<p class="stay-caveat">小提醒：' + esc(h.caveat) + '</p>' +
            '<div class="stay-links">' +
              '<button type="button" class="' + (selected ? 'btn-accent' : 'btn-subtle') + ' btn-select-stay" data-select-stay="' + esc(h.id) + '" data-slot="' + slot.key + '">' +
                (selected ? '✓ 已選定這晚' : '選這間住宿') +
              '</button>' +
              '<a href="' + esc(h.hotelsUrl) + '" target="_blank" rel="noopener" class="btn-link">查 ' + slot.shortDate + ' 房價 ↗</a>' +
              (hasDistinctOfficial ? '<a href="' + esc(h.officialUrl) + '" target="_blank" rel="noopener" class="btn-link">官網房型照 ↗</a>' : '') +
              '<a href="' + esc(h.mapsUrl) + '" target="_blank" rel="noopener" class="btn-link">地圖 ↗</a>' +
            '</div>' +
          '</article>'
        );
      }).join('');

      return (
        '<div class="stay-slot-block">' +
          '<h3 class="stay-slot-title">' + esc(slot.title) + '</h3>' +
          '<div class="stay-grid">' + cards + '</div>' +
        '</div>'
      );
    }).join('');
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
            '<div>今晚住宿：<strong>' + esc(stay.name) + '</strong><br><span>' + esc(stay.area) + '・' + esc(stay.priceLabel) + '</span></div>' +
            '<a href="#stay">更換這晚飯店 →</a>' +
          '</div>';
      }

      var stopsHtml = d.stops.map(function (s) {
        var mapBtn = s.mapQuery
          ? '<a href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.mapQuery) + '" target="_blank" rel="noopener">開啟地圖 ↗</a>'
          : '';
        var telBtn = s.phone
          ? '<a href="tel:' + esc(s.phone.replace(/-/g, '')) + '">撥打訂位 ' + esc(s.phone) + '</a>'
          : '';
        var photoHtml = s.photo
          ? '<figure class="stop-photo"><img src="' + esc(s.photo) + '" alt="' + esc(s.photoCaption || s.name) + '" loading="lazy"><figcaption>' + esc(s.photoCaption || '') + '</figcaption></figure>'
          : '';
        var isSealTag = s.tag && /定案|猿燒|訂位|必預約/.test(s.tag);
        return (
          '<li class="stop">' +
            '<span class="stop-time tabular">' + esc(s.time) + '</span>' +
            '<div class="stop-content">' +
              '<div class="stop-head">' +
                '<h4>' + esc(s.name) + '</h4>' +
                (s.tag ? '<span class="stop-tag' + (isSealTag ? ' is-seal' : '') + '">' + esc(s.tag) + '</span>' : '') +
              '</div>' +
              '<p>' + esc(s.desc) + '</p>' +
              ((s.transit || mapBtn || telBtn)
                ? '<div class="stop-meta">' +
                    (s.transit ? '<span class="stop-transit">車程｜' + esc(s.transit) + '</span>' : '') +
                    telBtn +
                    mapBtn +
                  '</div>'
                : '') +
              (s.rainTip ? '<p class="stop-rain">雨天備案：' + esc(s.rainTip) + '</p>' : '') +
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
                '<span class="day-num tabular">DAY 0' + d.day + '</span>' +
                '<span class="day-date-pill tabular">' + esc(d.date + ' ' + d.weekday) + '</span>' +
              '</div>' +
              '<h3>' + esc(d.title) + '</h3>' +
            '</header>' +
            '<p class="day-lead">' + esc(d.lead) + '</p>' +
            stayStrip +
          '</aside>' +
          '<div class="day-main">' +
            '<div class="day-hero">' +
              '<img src="' + esc(d.photo) + '" alt="' + esc(d.photoAlt) + '" loading="lazy">' +
              '<span class="day-cap">' + esc(d.photoCaption) + '</span>' +
            '</div>' +
            '<ol class="stops">' + stopsHtml + '</ol>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  function renderSpots() {
    var wrap = document.getElementById('spots-grid');
    if (!wrap) return;

    document.querySelectorAll('[data-spot-filter]').forEach(function (btn) {
      var cat = btn.getAttribute('data-spot-filter');
      btn.setAttribute('aria-pressed', cat === state.spotFilter ? 'true' : 'false');
    });

    var list = DATA.SPOTS.filter(function (s) {
      return state.spotFilter === 'all' || s.cat === state.spotFilter;
    });

    var limit = (state.spotFilter === 'all' && !state.showAllSpots) ? 6 : list.length;
    var visibleList = list.slice(0, limit);

    wrap.innerHTML = visibleList.map(function (s) {
      var wished = state.wishes.indexOf(s.name) !== -1;
      return (
        '<article class="spot-card' + (wished ? ' is-wished' : '') + '">' +
          '<div class="spot-top">' +
            '<span class="spot-area">' + esc(s.catLabel + '・' + s.area) + '</span>' +
            '<button type="button" class="wish-btn" data-wish="' + esc(s.name) + '" aria-pressed="' + (wished ? 'true' : 'false') + '">' +
              (wished ? '★ 已標記' : '☆ 想去') +
            '</button>' +
          '</div>' +
          '<h4>' + esc(s.name) + '</h4>' +
          '<p>' + esc(s.desc) + '</p>' +
          (s.note ? '<p class="spot-note">備註：' + esc(s.note) + '</p>' : '') +
          '<div class="spot-foot">' +
            '<span>停車：' + esc(s.parking) + '</span>' +
            '<a href="' + esc(s.mapsUrl) + '" target="_blank" rel="noopener">地圖 ↗</a>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    var moreWrap = document.getElementById('spots-more-wrap');
    if (!moreWrap && wrap.parentNode) {
      moreWrap = document.createElement('div');
      moreWrap.id = 'spots-more-wrap';
      moreWrap.className = 'spots-more-wrap no-print';
      wrap.parentNode.insertBefore(moreWrap, wrap.nextSibling);
    }
    if (moreWrap) {
      if (state.spotFilter === 'all' && !state.showAllSpots && list.length > 6) {
        moreWrap.innerHTML = '<button type="button" class="btn-subtle" id="btn-show-all-spots">展開其餘 ' + (list.length - 6) + ' 間名單（共 ' + list.length + ' 間）</button>';
      } else {
        moreWrap.innerHTML = '';
      }
    }
  }

  function buildBookingSummary() {
    var pair = getSelectedPair();
    var stayMin = pair[0].priceMin + pair[1].priceMin;
    var stayMax = pair[0].priceMax + pair[1].priceMax;
    var lines = [
      '2/10–2/12 北海岸 × 宜蘭三日慢旅（正式版 alpha）',
      '2/10（三）北海岸：' + pair[0].name + '（' + pair[0].priceLabel + '）',
      '2/11（四）宜蘭：' + pair[1].name + '（' + pair[1].priceLabel + '）',
      '兩晚參考房費：約 ' + fmt(stayMin) + '–' + fmt(stayMax) + ' 元',
      '2/11 晚餐：' + DATA.YUANSHAO.name + '（' + DATA.YUANSHAO.phone + '）'
    ];
    if (state.wishes.length) {
      lines.push('想去的咖啡／午餐：' + state.wishes.join('、'));
    }
    if (state.note.trim()) {
      lines.push('備註：' + state.note.trim());
    }
    return lines.join('\n');
  }

  function renderBookingAndBudget() {
    var pair = getSelectedPair();
    var stayMin = pair[0].priceMin + pair[1].priceMin;
    var stayMax = pair[0].priceMax + pair[1].priceMax;
    var foodMin = 5000;
    var foodMax = 7500;
    var fuelMin = 700;
    var fuelMax = 1000;

    var tasks = [
      {
        id: 'book-n1',
        label: '訂 2/10（三）第 1 晚：' + pair[0].name,
        linkLabel: '查 2/10–11 房價 ↗',
        href: pair[0].hotelsUrl
      },
      {
        id: 'book-n2',
        label: '訂 2/11（四）第 2 晚：' + pair[1].name,
        linkLabel: '查 2/11–12 房價 ↗',
        href: pair[1].hotelsUrl
      },
      {
        id: 'book-yuanshao',
        label: '電話訂位 2/11 18:00 猿燒日本料理（宜蘭店）',
        linkLabel: '撥打 ' + DATA.YUANSHAO.phone,
        href: 'tel:' + DATA.YUANSHAO.phone.replace(/-/g, '')
      },
      {
        id: 'book-lunch',
        label: '預約 2/12 午餐「里海咖啡」與人氣海景咖啡',
        linkLabel: '看咖啡與午餐',
        href: '#spots'
      }
    ];

    var ckList = document.getElementById('ck-list');
    var ckProg = document.getElementById('ck-progress');
    if (ckList) {
      var doneCount = 0;
      ckList.innerHTML = tasks.map(function (t) {
        var done = Boolean(state.checks[t.id]);
        if (done) doneCount += 1;
        var isExt = /^https?:/.test(t.href);
        return (
          '<li class="ck-item' + (done ? ' is-done' : '') + '">' +
            '<label>' +
              '<input type="checkbox" data-ck="' + esc(t.id) + '"' + (done ? ' checked' : '') + '>' +
              '<span>' + esc(t.label) + '</span>' +
            '</label>' +
            '<a href="' + esc(t.href) + '"' + (isExt ? ' target="_blank" rel="noopener"' : '') + ' class="ck-link">' + esc(t.linkLabel) + '</a>' +
          '</li>'
        );
      }).join('');
      if (ckProg) ckProg.textContent = doneCount + ' / ' + tasks.length + ' 已完成';
    }

    var rowsEl = document.getElementById('budget-rows');
    var totalEl = document.getElementById('budget-total-val');
    if (rowsEl) {
      rowsEl.innerHTML =
        '<li><div>住宿 2 晚<span class="budget-label-sub">' + esc(pair[0].name + ' ＋ ' + pair[1].name) + '</span></div><strong class="tabular">' + fmt(stayMin) + '–' + fmt(stayMax) + ' 元</strong></li>' +
        '<li><div>餐飲與咖啡<span class="budget-label-sub">猿燒宜蘭店、現流海鮮、海景咖啡、2/12 午餐</span></div><strong class="tabular">' + fmt(foodMin) + '–' + fmt(foodMax) + ' 元</strong></li>' +
        '<li><div>自駕交通<span class="budget-label-sub">油資、國道通行費與停車</span></div><strong class="tabular">' + fmt(fuelMin) + '–' + fmt(fuelMax) + ' 元</strong></li>';
    }
    if (totalEl) {
      totalEl.textContent = fmt(stayMin + foodMin + fuelMin) + ' – ' + fmt(stayMax + foodMax + fuelMax) + ' 元';
    }

    var text = buildBookingSummary();
    var summaryBox = document.getElementById('decision-summary');
    if (summaryBox) summaryBox.textContent = text;
    var lineBtn = document.getElementById('btn-line-share');
    if (lineBtn) lineBtn.href = 'https://line.me/R/share?text=' + encodeURIComponent(text);
  }

  /* ---------- Leaflet Map（免金鑰 OpenStreetMap ＋ 柔和暖色濾鏡 ＋ 動態連線所選兩晚住宿） ---------- */
  var map = null;
  var routeLayer = null;
  var markerLayer = null;

  function kindColor(kind) {
    if (kind === 'start') return '#12313A';
    if (kind === 'dinner') return '#B5432E';
    if (kind === 'stay') return '#B87D2B';
    if (kind === 'cafe') return '#1F5C66';
    return '#2E7D8A';
  }

  function initOrUpdateMap() {
    var el = document.getElementById('route-map');
    if (!el || typeof window.L === 'undefined') return;

    if (!map) {
      map = window.L.map(el, { scrollWheelZoom: false }).setView([25.02, 121.74], 10);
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

    /* 依第 1 晚位置動態排好順路動線 */
    var coords = s1.lng > 121.75
      ? [
          [25.0478, 121.5170], // 台北
          [25.2913, 121.5476], // 石門咖啡
          [25.2286, 121.6481], // 金山
          [s1.lat, s1.lng],    // 第 1 晚（九份／金瓜石）
          [25.1282, 121.9234], // 鼻頭角
          [25.0072, 122.0022], // 三貂角
          [24.8726, 121.8409], // 頭城外澳
          [s2.lat, s2.lng],    // 第 2 晚宜蘭
          [DATA.YUANSHAO.lat, DATA.YUANSHAO.lng]
        ]
      : [
          [25.0478, 121.5170], // 台北
          [25.2913, 121.5476], // 石門咖啡
          [s1.lat, s1.lng],    // 第 1 晚（三芝／金山／萬里）
          [25.1282, 121.9234], // 鼻頭角
          [25.0072, 122.0022], // 三貂角
          [24.8726, 121.8409], // 頭城外澳
          [s2.lat, s2.lng],    // 第 2 晚宜蘭
          [DATA.YUANSHAO.lat, DATA.YUANSHAO.lng]
        ];

    var line = window.L.polyline(coords, {
      color: '#1F5C66',
      weight: 4,
      opacity: 0.88
    }).addTo(routeLayer);

    var points = DATA.STATIC_POINTS.concat([
      {
        name: '2/10 第 1 晚｜' + s1.name,
        lat: s1.lat,
        lng: s1.lng,
        kind: 'stay',
        desc: s1.area + '・' + s1.priceLabel
      },
      {
        name: '2/11 第 2 晚｜' + s2.name,
        lat: s2.lat,
        lng: s2.lng,
        kind: 'stay',
        desc: s2.area + '・' + s2.priceLabel
      }
    ]);

    points.forEach(function (pt) {
      var marker = window.L.circleMarker([pt.lat, pt.lng], {
        radius: pt.kind === 'dinner' || pt.kind === 'stay' ? 9 : 7,
        color: '#FFFFFF',
        weight: 2,
        fillColor: kindColor(pt.kind),
        fillOpacity: 0.96
      }).addTo(markerLayer);

      marker.bindPopup(
        '<strong>' + esc(pt.name) + '</strong><br>' +
        '<span style="font-size:13px;color:#556064">' + esc(pt.desc) + '</span>'
      );
    });

    map.fitBounds(line.getBounds().pad(0.16));
  }

  function renderAll() {
    renderSelectedBanner();
    renderStays();
    renderItinerary();
    renderSpots();
    renderBookingAndBudget();
    initOrUpdateMap();
  }

  function setupFabVisibility() {
    var dock = document.getElementById('fab-dock');
    var bookBtn = document.getElementById('fab-booking');
    var hero = document.querySelector('.hero');
    var booking = document.getElementById('booking');
    if (!dock) return;

    function update() {
      var y = window.scrollY || 0;
      var heroBottom = hero ? hero.offsetHeight * 0.65 : 320;
      dock.classList.toggle('is-hidden', y < heroBottom);
      if (bookBtn && booking) {
        var rect = booking.getBoundingClientRect();
        bookBtn.hidden = rect.top < window.innerHeight * 0.75;
      }
    }

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
  }

  function bindEvents() {
    document.addEventListener('click', function (e) {
      var stayBtn = e.target.closest('[data-select-stay]');
      if (stayBtn) {
        var sid = stayBtn.getAttribute('data-select-stay');
        var slot = stayBtn.getAttribute('data-slot');
        state[slot] = sid;
        saveState();
        renderAll();
        var list = slot === 'n1' ? DATA.NORTH_STAYS : DATA.YILAN_STAYS;
        showToast('已選定：' + findStay(list, sid).name);
        return;
      }

      var filterBtn = e.target.closest('[data-spot-filter]');
      if (filterBtn) {
        state.spotFilter = filterBtn.getAttribute('data-spot-filter');
        state.showAllSpots = false;
        renderSpots();
        return;
      }

      if (e.target.closest('#btn-show-all-spots')) {
        state.showAllSpots = true;
        renderSpots();
        return;
      }

      var wishBtn = e.target.closest('[data-wish]');
      if (wishBtn) {
        var name = wishBtn.getAttribute('data-wish');
        var idx = state.wishes.indexOf(name);
        if (idx === -1) {
          state.wishes.push(name);
          showToast('已標記想去：' + name);
        } else {
          state.wishes.splice(idx, 1);
          showToast('已取消標記：' + name);
        }
        saveState();
        renderSpots();
        renderBookingAndBudget();
      }
    });

    document.addEventListener('change', function (e) {
      var ck = e.target.closest('[data-ck]');
      if (!ck) return;
      state.checks[ck.getAttribute('data-ck')] = ck.checked;
      saveState();
      renderBookingAndBudget();
    });

    var noteEl = document.getElementById('trip-note');
    if (noteEl) {
      noteEl.value = state.note;
      noteEl.addEventListener('input', function () {
        state.note = noteEl.value;
        saveState();
        renderBookingAndBudget();
      });
    }

    var copyBtn = document.getElementById('btn-copy-decision');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var text = buildBookingSummary();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            showToast('已複製訂房摘要！');
          }).catch(function () {
            fallbackCopy(text);
          });
        } else {
          fallbackCopy(text);
        }
      });
    }

    var topBtn = document.getElementById('fab-top');
    if (topBtn) {
      topBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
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
      showToast('已複製訂房摘要！');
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
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    }
  }

  function init() {
    loadState();
    renderAll();
    bindEvents();
    setupFabVisibility();
    stampSeal();
    registerSW();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
