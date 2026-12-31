// 2027 北海岸 × 宜蘭三日慢旅｜雜誌級版面、動態查價、猿燒連動與一鍵傳 LINE
(function () {
  'use strict';

  var DATA = window.YILAN_DATA;
  if (!DATA) return;

  var STORAGE_KEY = 'mytrips-2027yilan-v2';

  var state = {
    plan: 'B',
    staysA: { n1: 'greenbay', n2: 'justsleep' },
    stayB: 'justsleep',
    yuanshao: 'yilan',
    spotFilter: 'all',
    showAllSpots: false,
    wishes: [],
    note: ''
  };

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var saved = JSON.parse(raw);
      if (saved.plan === 'A' || saved.plan === 'B') state.plan = saved.plan;
      if (saved.staysA && DATA.STAYS[saved.staysA.n1] && DATA.STAYS[saved.staysA.n2]) {
        state.staysA = saved.staysA;
      }
      if (saved.stayB && DATA.STAYS[saved.stayB]) state.stayB = saved.stayB;
      if (saved.yuanshao && DATA.YUANSHAO[saved.yuanshao]) state.yuanshao = saved.yuanshao;
      if (Array.isArray(saved.wishes)) state.wishes = saved.wishes;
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

  function getSelectedStayForSlot(planId, slotKey) {
    if (planId === 'A') {
      return DATA.STAYS[state.staysA[slotKey]] || DATA.STAYS.greenbay;
    }
    return DATA.STAYS[state.stayB] || DATA.STAYS.justsleep;
  }

  function getNightStayPair(planId) {
    if (planId === 'A') {
      return [DATA.STAYS[state.staysA.n1], DATA.STAYS[state.staysA.n2]];
    }
    var s = DATA.STAYS[state.stayB];
    return [s, s];
  }

  /* 依當前方案與晚次計算精準入住／退房日期，修掉寫死兩晚的查價問題 */
  function getSlotDateRange(planId, slotKey) {
    if (planId === 'A' && slotKey === 'n1') {
      return { checkin: '2027-02-10', checkout: '2027-02-11', shortLabel: '2/10–11' };
    }
    if (planId === 'A' && slotKey === 'n2') {
      return { checkin: '2027-02-11', checkout: '2027-02-12', shortLabel: '2/11–12' };
    }
    return { checkin: '2027-02-10', checkout: '2027-02-12', shortLabel: '2/10–12' };
  }

  function buildStayChips(h) {
    var chips = [];
    if (/海景|龜山島|翡翠灣|野柳/.test(h.view)) chips.push('正面看海');
    if (/房內.*湯池|房內.*溫泉/.test(h.onsen)) chips.push('房內溫泉湯池');
    else if (/裸湯|露天風呂/.test(h.onsen)) chips.push('館內溫泉風呂');
    else if (/無溫泉/.test(h.onsen)) chips.push('設備新穎（無溫泉）');
    if (/免費停車|停車場/.test(h.parking)) chips.push('附停車場');
    return chips.slice(0, 3);
  }

  function renderPlanSwitchers() {
    document.documentElement.setAttribute('data-plan', state.plan);

    document.querySelectorAll('[data-switch-plan]').forEach(function (btn) {
      var target = btn.getAttribute('data-switch-plan');
      btn.setAttribute('aria-pressed', target === state.plan ? 'true' : 'false');
    });
  }

  function renderComparison() {
    var wrap = document.getElementById('compare-grid');
    if (!wrap) return;
    wrap.innerHTML = ['A', 'B'].map(function (pid) {
      var p = DATA.PLANS[pid];
      var selected = state.plan === pid;
      var pair = getNightStayPair(pid);
      var stayMin = pair[0].priceMin + pair[1].priceMin;
      var stayMax = pair[0].priceMax + pair[1].priceMax;

      var kpis = pid === 'A'
        ? [
            { val: '1 + 1 晚', label: '萬里＋宜蘭' },
            { val: '換房 1 次', label: '2/11 退房移動' },
            { val: '零回頭路', label: '環線順向' }
          ]
        : [
            { val: '連住 2 晚', label: '宜蘭定點慢活' },
            { val: '零換房', label: '行李放著就好' },
            { val: '雨天最穩', label: '隨時回房泡湯' }
          ];

      return (
        '<article class="plan-card' + (selected ? ' is-selected' : '') + '" data-plan-card="' + pid + '">' +
          '<div class="plan-card-top">' +
            '<span class="plan-badge">' + esc(p.badge) + '</span>' +
            '<span class="plan-state">' + (selected ? '● 目前預覽中' : '點下方切換預覽') + '</span>' +
          '</div>' +
          '<h3>' + esc(p.title) + '</h3>' +
          '<p class="plan-subtitle">' + esc(p.subtitle) + '</p>' +
          '<p class="plan-pitch">' + esc(p.pitch) + '</p>' +
          '<div class="plan-kpi-row">' +
            kpis.map(function (k) {
              return '<div class="plan-kpi-item"><strong>' + esc(k.val) + '</strong><span>' + esc(k.label) + '</span></div>';
            }).join('') +
          '</div>' +
          '<dl class="plan-metrics">' +
            '<div><dt>住宿安排</dt><dd>' + esc(p.nightsLabel) + '</dd></div>' +
            '<div><dt>行車節奏</dt><dd>' + esc(p.driveSummary) + '</dd></div>' +
            '<div><dt>雨天彈性</dt><dd>' + esc(p.rainSummary) + '</dd></div>' +
            '<div><dt>2 晚房費</dt><dd class="tabular">約 ' + fmt(stayMin) + '–' + fmt(stayMax) + ' 元（依目前選房）</dd></div>' +
          '</dl>' +
          '<div class="plan-lists">' +
            '<div class="plan-list-block">' +
              '<h4>這個方案最舒服的地方</h4>' +
              '<ul>' + p.pros.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
            '</div>' +
            '<div class="plan-list-block plan-tradeoff">' +
              '<h4>需要取捨的地方</h4>' +
              '<ul>' + p.tradeoffs.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
            '</div>' +
          '</div>' +
          '<div class="plan-card-actions">' +
            '<button type="button" class="' + (selected ? 'btn-accent' : 'btn-subtle') + ' btn-pick" data-pick-plan="' + pid + '">' +
              (selected ? '已選定此方案檢視中' : '切換預覽' + esc(p.badge)) +
            '</button>' +
            '<a href="#itinerary" class="btn-link" data-pick-plan="' + pid + '">看三天行程 →</a>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  function renderItinerary() {
    var wrap = document.getElementById('itinerary-list');
    var heading = document.getElementById('itinerary-heading');
    if (!wrap) return;
    var plan = DATA.PLANS[state.plan];
    var branch = DATA.YUANSHAO[state.yuanshao];
    if (heading) {
      heading.textContent = plan.badge + ' 逐日行程：' + plan.title;
    }

    wrap.innerHTML = plan.days.map(function (d) {
      var stayStrip = '';
      if (d.staySlot) {
        var stay = getSelectedStayForSlot(state.plan, d.staySlot);
        stayStrip =
          '<div class="day-stay-strip">' +
            '<div>今晚住宿：<strong>' + esc(stay.name) + '</strong><br><span>' + esc(stay.area) + '・約 ' + esc(stay.priceLabel) + '</span></div>' +
            '<a href="#stay">更換這晚飯店 →</a>' +
          '</div>';
      }

      var stopsHtml = d.stops.map(function (s) {
        /* 讓 Day 2 猿燒晚餐與目前選中的分店完全連動 */
        var isYuanshaoStop = d.day === 2 && /猿燒/.test(s.name);
        var stopName = isYuanshaoStop ? '重頭戲晚餐：' + branch.name : s.name;
        var stopDesc = isYuanshaoStop
          ? '2/11 週四正常營業（' + branch.driveFromJiaoxi + '）。招牌必點：' + branch.signature + '。' + branch.tip
          : s.desc;
        var mapUrl = isYuanshaoStop
          ? branch.mapsUrl
          : (s.mapQuery ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.mapQuery) : '');
        var mapBtn = mapUrl
          ? '<a href="' + esc(mapUrl) + '" target="_blank" rel="noopener">開啟地圖 ↗</a>'
          : '';
        var switchBranchLink = isYuanshaoStop
          ? '<a href="#yuanshao">切換猿燒分店 →</a>'
          : '';
        var photoHtml = s.photo
          ? '<figure class="stop-photo"><img src="' + esc(s.photo) + '" alt="' + esc(s.photoCaption || stopName) + '" loading="lazy"><figcaption>' + esc(s.photoCaption || '') + '</figcaption></figure>'
          : '';
        var isSealTag = s.tag && /猿燒|指定|晚餐|必預約/.test(s.tag);
        return (
          '<li class="stop">' +
            '<span class="stop-time tabular">' + esc(s.time) + '</span>' +
            '<div class="stop-content">' +
              '<div class="stop-head">' +
                '<h4>' + esc(stopName) + '</h4>' +
                (s.tag ? '<span class="stop-tag' + (isSealTag ? ' is-seal' : '') + '">' + esc(s.tag) + '</span>' : '') +
              '</div>' +
              '<p>' + esc(stopDesc) + '</p>' +
              ((s.transit || mapBtn || switchBranchLink)
                ? '<div class="stop-meta">' +
                    (s.transit ? '<span class="stop-transit">車程｜' + esc(s.transit) + '</span>' : '') +
                    mapBtn +
                    switchBranchLink +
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

  function renderYuanshao() {
    var wrap = document.getElementById('yuanshao-grid');
    if (!wrap) return;
    wrap.innerHTML = ['yilan', 'luodong'].map(function (bid) {
      var b = DATA.YUANSHAO[bid];
      var selected = state.yuanshao === bid;
      return (
        '<article class="branch-card' + (selected ? ' is-selected' : '') + '">' +
          '<h3>' + esc(b.name) + '</h3>' +
          '<p class="branch-aka">' + esc(b.aka) + '</p>' +
          '<ul class="branch-info">' +
            '<li><strong>地址：</strong>' + esc(b.address) + '</li>' +
            '<li><strong>電話：</strong><a href="tel:' + esc(b.phone.replace(/-/g, '')) + '">' + esc(b.phone) + '</a></li>' +
            '<li><strong>時間：</strong>' + esc(b.hours) + '</li>' +
            '<li><strong>車程：</strong>' + esc(b.driveFromJiaoxi) + '</li>' +
            '<li><strong>招牌：</strong>' + esc(b.signature) + '</li>' +
          '</ul>' +
          '<p class="branch-tip">' + esc(b.tip) + '</p>' +
          '<div class="branch-actions">' +
            '<button type="button" class="' + (selected ? 'btn-accent' : 'btn-subtle') + '" data-pick-yuanshao="' + bid + '">' +
              (selected ? '✓ 已選這間分店' : '2/11 晚上選這間') +
            '</button>' +
            '<a href="' + esc(b.mapsUrl) + '" target="_blank" rel="noopener" class="btn-link">Google 地圖 ↗</a>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  function renderStays() {
    var wrap = document.getElementById('stay-slots');
    if (!wrap) return;
    var plan = DATA.PLANS[state.plan];

    wrap.innerHTML = plan.staySlots.map(function (slot) {
      var currentId = state.plan === 'A' ? state.staysA[slot.key] : state.stayB;
      var range = getSlotDateRange(state.plan, slot.key);
      var cards = slot.options.map(function (sid) {
        var h = DATA.STAYS[sid];
        var selected = currentId === sid;
        var chips = buildStayChips(h);
        var dynamicHotelsUrl = typeof DATA.hotelsSearch === 'function'
          ? DATA.hotelsSearch(h.name, range.checkin, range.checkout)
          : h.hotelsUrl;
        return (
          '<article class="stay-card' + (selected ? ' is-selected' : '') + '">' +
            '<div class="stay-head">' +
              '<div>' +
                '<span class="stay-area">' + esc(h.area) + '</span>' +
                '<h4>' + esc(h.name) + '</h4>' +
              '</div>' +
              '<span class="stay-rating tabular">★ ' + esc(h.rating) + '</span>' +
            '</div>' +
            '<div class="stay-price">' +
              '<strong class="tabular">' + esc(h.priceLabel) + '</strong>' +
              '<span>' + esc(h.priceNote) + '</span>' +
            '</div>' +
            (chips.length
              ? '<div class="stay-chips">' + chips.map(function (c) { return '<span class="stay-chip">' + esc(c) + '</span>'; }).join('') + '</div>'
              : '') +
            '<p class="stay-highlight">' + esc(h.highlight) + '</p>' +
            '<ul class="stay-specs">' +
              '<li><strong>景觀：</strong>' + esc(h.view) + '</li>' +
              '<li><strong>泡湯：</strong>' + esc(h.onsen) + '</li>' +
            '</ul>' +
            '<p class="stay-caveat">小提醒：' + esc(h.caveat) + '</p>' +
            '<div class="stay-links">' +
              '<button type="button" class="' + (selected ? 'btn-accent' : 'btn-subtle') + ' btn-select-stay" data-select-stay="' + sid + '" data-slot="' + slot.key + '">' +
                (selected ? '✓ 已加入試算' : '選這間住宿') +
              '</button>' +
              '<a href="' + esc(dynamicHotelsUrl) + '" target="_blank" rel="noopener" class="btn-link">查 ' + esc(range.shortLabel) + ' 房價 ↗</a>' +
              '<a href="' + esc(h.officialUrl) + '" target="_blank" rel="noopener" class="btn-link">看官網房型照 ↗</a>' +
            '</div>' +
          '</article>'
        );
      }).join('');

      return (
        '<div class="stay-slot-block">' +
          '<h3 class="stay-slot-title">' + esc(slot.label) + '</h3>' +
          '<div class="stay-grid">' + cards + '</div>' +
        '</div>'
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
              (wished ? '★ 已許願' : '☆ 想去') +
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

  function buildDecisionText() {
    var plan = DATA.PLANS[state.plan];
    var pair = getNightStayPair(state.plan);
    var branch = DATA.YUANSHAO[state.yuanshao];
    var stayText = state.plan === 'A'
      ? '2/10 住「' + pair[0].name + '」＋ 2/11 住「' + pair[1].name + '」'
      : '2/10–2/11 連住「' + pair[0].name + '」（2 晚）';
    var stayMin = pair[0].priceMin + pair[1].priceMin;
    var stayMax = pair[0].priceMax + pair[1].priceMax;
    var lines = [
      '我選好 2/10–2/12 的北海岸 × 宜蘭小旅行囉！',
      '想走：' + plan.badge + '（' + plan.title + '）',
      '想住：' + stayText + '（2 晚參考約 ' + fmt(stayMin) + '–' + fmt(stayMax) + ' 元）',
      '2/11 晚餐：' + branch.name
    ];
    if (state.wishes.length) {
      lines.push('想順路去的咖啡／午餐：' + state.wishes.join('、'));
    }
    if (state.note.trim()) {
      lines.push('補充：' + state.note.trim());
    }
    return lines.join('\n');
  }

  function renderBudgetAndDecision() {
    var pair = getNightStayPair(state.plan);
    var stayMin = pair[0].priceMin + pair[1].priceMin;
    var stayMax = pair[0].priceMax + pair[1].priceMax;
    var foodMin = 5000;
    var foodMax = 7500;
    var fuelMin = 700;
    var fuelMax = 1000;

    var rowsEl = document.getElementById('budget-rows');
    var totalEl = document.getElementById('budget-total-val');
    if (rowsEl) {
      var staySub = state.plan === 'A'
        ? pair[0].name + ' ＋ ' + pair[1].name
        : pair[0].name + '（連住 2 晚）';
      rowsEl.innerHTML =
        '<li><div>住宿 2 晚<span class="budget-label-sub">' + esc(staySub) + '</span></div><strong class="tabular">' + fmt(stayMin) + '–' + fmt(stayMax) + ' 元</strong></li>' +
        '<li><div>餐飲與咖啡<span class="budget-label-sub">猿燒、現流海鮮、海景咖啡、2/12 午餐</span></div><strong class="tabular">' + fmt(foodMin) + '–' + fmt(foodMax) + ' 元</strong></li>' +
        '<li><div>自駕交通<span class="budget-label-sub">油資、國道通行費與停車</span></div><strong class="tabular">' + fmt(fuelMin) + '–' + fmt(fuelMax) + ' 元</strong></li>';
    }
    if (totalEl) {
      totalEl.textContent = fmt(stayMin + foodMin + fuelMin) + ' – ' + fmt(stayMax + foodMax + fuelMax) + ' 元';
    }

    var text = buildDecisionText();
    var summaryBox = document.getElementById('decision-summary');
    if (summaryBox) {
      summaryBox.textContent = text;
    }
    var lineBtn = document.getElementById('btn-line-share');
    if (lineBtn) {
      lineBtn.href = 'https://line.me/R/share?text=' + encodeURIComponent(text);
    }
  }

  /* ---------- Leaflet Map（CartoDB Voyager 柔和底圖＋猿燒分店連動） ---------- */
  var map = null;
  var routeLayer = null;
  var markerLayer = null;

  function kindColor(kind) {
    if (kind === 'start') return '#12313A';
    if (kind === 'dinner') return '#B5432E';
    if (kind === 'stay' || kind === 'stayA') return '#B87D2B';
    if (kind === 'cafe') return '#1F5C66';
    return '#2E7D8A';
  }

  function initOrUpdateMap() {
    var el = document.getElementById('route-map');
    if (!el || typeof window.L === 'undefined') return;

    if (!map) {
      map = window.L.map(el, { scrollWheelZoom: false }).setView([25.02, 121.74], 10);
      window.L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        maxZoom: 18,
        subdomains: 'abcd',
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
      }).addTo(map);
      routeLayer = window.L.layerGroup().addTo(map);
      markerLayer = window.L.layerGroup().addTo(map);
    }

    routeLayer.clearLayers();
    markerLayer.clearLayers();

    var plan = DATA.PLANS[state.plan];
    var branch = DATA.YUANSHAO[state.yuanshao];
    var coords = plan.routeCoords.slice(0, -1).concat([[branch.lat, branch.lng]]);

    var line = window.L.polyline(coords, {
      color: state.plan === 'A' ? '#1F5C66' : '#8F5B18',
      weight: 4,
      opacity: 0.88,
      dashArray: state.plan === 'B' ? '8 6' : null
    }).addTo(routeLayer);

    DATA.MAP_POINTS.forEach(function (pt) {
      if (pt.plans.indexOf(state.plan) === -1) return;
      /* 只凸顯目前選中的猿燒分店，另一間改較淡小點 */
      var isOtherBranch = (pt.id === 'yuanshao-yl' && state.yuanshao !== 'yilan') ||
                          (pt.id === 'yuanshao-ld' && state.yuanshao !== 'luodong');
      var marker = window.L.circleMarker([pt.lat, pt.lng], {
        radius: isOtherBranch ? 5 : (pt.kind === 'dinner' || pt.kind === 'stay' ? 8 : 7),
        color: '#FFFFFF',
        weight: 2,
        fillColor: isOtherBranch ? '#9AA5A8' : kindColor(pt.kind),
        fillOpacity: isOtherBranch ? 0.65 : 0.96
      }).addTo(markerLayer);

      marker.bindPopup(
        '<strong>' + esc(pt.name) + '</strong><br>' +
        '<span style="font-size:13px;color:#556064">' + esc(pt.desc) + '</span>'
      );
    });

    map.fitBounds(line.getBounds().pad(0.16));
  }

  function renderAll() {
    renderPlanSwitchers();
    renderComparison();
    renderItinerary();
    renderYuanshao();
    renderStays();
    renderSpots();
    renderBudgetAndDecision();
    initOrUpdateMap();
  }

  function setPlan(pid) {
    if (pid !== 'A' && pid !== 'B') return;
    if (state.plan === pid) return;
    state.plan = pid;
    saveState();
    renderAll();
    showToast('已切換為「' + DATA.PLANS[pid].badge + '｜' + DATA.PLANS[pid].title + '」');
  }

  /* 智慧控制 FAB：封面區隱藏不遮字，進到決定區時藏起「看我的選擇」只留回頂 */
  function setupFabVisibility() {
    var dock = document.getElementById('fab-dock');
    var decideBtn = document.getElementById('fab-decide');
    var hero = document.querySelector('.hero');
    var decide = document.getElementById('decide');
    if (!dock) return;

    function update() {
      var y = window.scrollY || 0;
      var heroBottom = hero ? hero.offsetHeight * 0.65 : 320;
      dock.classList.toggle('is-hidden', y < heroBottom);
      if (decideBtn && decide) {
        var rect = decide.getBoundingClientRect();
        decideBtn.hidden = rect.top < window.innerHeight * 0.75;
      }
    }

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
  }

  function bindEvents() {
    document.addEventListener('click', function (e) {
      var sw = e.target.closest('[data-switch-plan], [data-pick-plan]');
      if (sw) {
        var pid = sw.getAttribute('data-switch-plan') || sw.getAttribute('data-pick-plan');
        setPlan(pid);
        return;
      }

      var stayBtn = e.target.closest('[data-select-stay]');
      if (stayBtn) {
        var sid = stayBtn.getAttribute('data-select-stay');
        var slot = stayBtn.getAttribute('data-slot');
        if (state.plan === 'A') {
          state.staysA[slot] = sid;
        } else {
          state.stayB = sid;
        }
        saveState();
        renderComparison();
        renderItinerary();
        renderStays();
        renderBudgetAndDecision();
        showToast('已選擇住宿：' + DATA.STAYS[sid].name);
        return;
      }

      var ysBtn = e.target.closest('[data-pick-yuanshao]');
      if (ysBtn) {
        var bid = ysBtn.getAttribute('data-pick-yuanshao');
        state.yuanshao = bid;
        saveState();
        renderItinerary();
        renderYuanshao();
        renderBudgetAndDecision();
        initOrUpdateMap();
        showToast('2/11 晚餐已選：' + DATA.YUANSHAO[bid].name);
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
          showToast('已加入許願清單：' + name);
        } else {
          state.wishes.splice(idx, 1);
          showToast('已從許願清單移除：' + name);
        }
        saveState();
        renderSpots();
        renderBudgetAndDecision();
      }
    });

    var noteEl = document.getElementById('wife-note');
    if (noteEl) {
      noteEl.value = state.note;
      noteEl.addEventListener('input', function () {
        state.note = noteEl.value;
        saveState();
        renderBudgetAndDecision();
      });
    }

    var copyBtn = document.getElementById('btn-copy-decision');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var text = buildDecisionText();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            showToast('已複製文字！直接貼到 LINE 即可');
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
      showToast('已複製文字！直接貼到 LINE 即可');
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
