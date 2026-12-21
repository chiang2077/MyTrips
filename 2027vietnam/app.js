/* 北越九日漫旅｜互動邏輯、懸浮卡片與每日路線示意圖 */
(function () {
  'use strict';

  var D = window.VIETNAM_DATA;
  if (!D) return;

  var STORE_KEYS = {
    cruise: 'nv2_cruise_id',
    stay: 'nv2_nb_stay_id',
    boat: 'nv2_boat_id',
    museum: 'nv2_museum_id',
    wish: 'nv2_wishlist',
    checked: 'nv2_checklist',
    custom: 'nv2_custom_ck'
  };

  var state = {
    startDate: '2027-05-22',
    selectedStop: 'ninhbinh',
    selectedCruise: 'ylang',
    selectedStay: 'lalita',
    selectedBoat: 'tamcoc',
    selectedMuseum: 'women',
    activeDay: 1,
    expandAllDays: false,
    guideCat: 'all',
    guideQuery: '',
    wishlist: [],
    checked: {},
    customItems: [],
    confirmReset: false
  };

  var deferredInstallPrompt = null;

  try {
    var sc = localStorage.getItem(STORE_KEYS.cruise);
    if (sc && D.CRUISES.some(function (c) { return c.id === sc; })) {
      state.selectedCruise = sc;
    }
    var ss = localStorage.getItem(STORE_KEYS.stay);
    if (ss && D.NINH_BINH_STAYS.some(function (s) { return s.id === ss; })) state.selectedStay = ss;
    var sb = localStorage.getItem(STORE_KEYS.boat);
    if (sb && D.DAY2_BOATS && D.DAY2_BOATS.some(function (b) { return b.id === sb; })) state.selectedBoat = sb;
    var sm = localStorage.getItem(STORE_KEYS.museum);
    if (sm && D.DAY7_MUSEUMS && D.DAY7_MUSEUMS.some(function (m) { return m.id === sm; })) state.selectedMuseum = sm;
    state.wishlist = JSON.parse(localStorage.getItem(STORE_KEYS.wish) || '[]');
    state.checked = JSON.parse(localStorage.getItem(STORE_KEYS.checked) || '{}');
    state.customItems = JSON.parse(localStorage.getItem(STORE_KEYS.custom) || '[]');
  } catch (err) {}

  var charts = { radar: null, donut: null };
  var toastTimer = null;

  var ICONS = {
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    heart: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 20s-7-4.4-7-9.8A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 7 3.2C19 15.6 12 20 12 20Z"/></svg>',
    heartFill: '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 20s-7-4.4-7-9.8A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 7 3.2C19 15.6 12 20 12 20Z"/></svg>',
    pin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.2"/></svg>',
    copy: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>',
    arrow: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>'
  };

  function persist() {
    try {
      localStorage.setItem(STORE_KEYS.cruise, state.selectedCruise);
      localStorage.setItem(STORE_KEYS.stay, state.selectedStay);
      localStorage.setItem(STORE_KEYS.boat, state.selectedBoat);
      localStorage.setItem(STORE_KEYS.museum, state.selectedMuseum);
      localStorage.setItem(STORE_KEYS.wish, JSON.stringify(state.wishlist));
      localStorage.setItem(STORE_KEYS.checked, JSON.stringify(state.checked));
      localStorage.setItem(STORE_KEYS.custom, JSON.stringify(state.customItems));
    } catch (err) {}
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function parseDate(str) {
    var p = str.split('-');
    return new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10));
  }

  function addDays(str, offset) {
    var d = parseDate(str);
    d.setDate(d.getDate() + offset);
    return d;
  }

  function fmtMD(d) {
    var m = d.getMonth() + 1;
    var day = d.getDate();
    return (m < 10 ? '0' + m : m) + '/' + (day < 10 ? '0' + day : day);
  }

  function fmtYMD(d) {
    return d.getFullYear() + '/' + fmtMD(d);
  }

  function getDayMeta(dayNum) {
    var d = addDays(state.startDate, dayNum - 1);
    return {
      md: fmtMD(d),
      dow: d.getDay(),
      weekday: D.WEEKDAY_ZH[d.getDay()],
      month: d.getMonth() + 1,
      date: d.getDate()
    };
  }

  function getCruise() {
    return D.CRUISES.find(function (c) { return c.id === state.selectedCruise; }) || D.CRUISES[0];
  }

  function getNbStay() {
    return D.NINH_BINH_STAYS.find(function (s) { return s.id === state.selectedStay; }) || D.NINH_BINH_STAYS[0];
  }

  function getBoat() {
    return D.DAY2_BOATS.find(function (b) { return b.id === state.selectedBoat; }) || D.DAY2_BOATS[0];
  }

  function getMuseum() {
    return D.DAY7_MUSEUMS.find(function (m) { return m.id === state.selectedMuseum; }) || D.DAY7_MUSEUMS[0];
  }

  function fmtTwd(n) {
    return 'NT$ ' + Math.round(n).toLocaleString('zh-TW');
  }

  function mapsUrl(addr) {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(addr);
  }

  function showToast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('is-visible');
    }, 2400);
  }

  function copyAddress(addr) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(addr).then(function () {
        showToast('已複製地址，可直接貼入 Grab');
      }).catch(function () {
        showToast('地址：' + addr);
      });
    } else {
      showToast('地址：' + addr);
    }
  }

  function scrollActiveDayTabIntoView(behavior) {
    var tablist = document.getElementById('day-tablist');
    var activeEl = document.getElementById('tab-day-' + state.activeDay);
    if (!tablist || !activeEl) return;
    var left = activeEl.offsetLeft - (tablist.clientWidth - activeEl.offsetWidth) / 2;
    if (typeof tablist.scrollTo === 'function') {
      tablist.scrollTo({ left: Math.max(0, left), behavior: behavior || 'smooth' });
    } else {
      tablist.scrollLeft = Math.max(0, left);
    }
    setTimeout(updateTabsScrollButtons, 280);
  }

  function updateTabsScrollButtons() {
    var tablist = document.getElementById('day-tablist');
    var prevBtn = document.getElementById('tabs-scroll-prev');
    var nextBtn = document.getElementById('tabs-scroll-next');
    if (!tablist || !prevBtn || !nextBtn) return;
    var maxScroll = tablist.scrollWidth - tablist.clientWidth;
    if (maxScroll <= 4) {
      prevBtn.hidden = true;
      nextBtn.hidden = true;
      return;
    }
    prevBtn.hidden = tablist.scrollLeft <= 4;
    nextBtn.hidden = tablist.scrollLeft >= maxScroll - 4;
  }

  function jumpToDay(dayNum) {
    state.activeDay = dayNum;
    state.expandAllDays = false;
    document.getElementById('toggle-all-days').textContent = '展開完整九日';
    renderItinerary();
    var target = document.getElementById('itinerary');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
    requestAnimationFrame(function () {
      scrollActiveDayTabIntoView('smooth');
    });
  }

  function openDialog(id) {
    var dlg = document.getElementById(id);
    if (!dlg) return;
    if (typeof dlg.showModal === 'function') {
      if (!dlg.open) dlg.showModal();
    } else {
      dlg.setAttribute('open', '');
    }
  }

  function closeDialog(id) {
    var dlg = document.getElementById(id);
    if (!dlg) return;
    if (typeof dlg.close === 'function') {
      if (dlg.open) dlg.close();
    } else {
      dlg.removeAttribute('open');
    }
  }

  function closeAllModals() {
    closeDialog('stay-modal');
    closeDialog('cruise-modal');
    closeDialog('hanoi-stay-modal');
    closeDialog('boat-modal');
    closeDialog('museum-modal');
    closeDialog('install-modal');
  }

  /* ---------- 1. 慢旅動線地圖與雙按鈕面板 ---------- */
  function renderRouteMap() {
    var pinsBox = document.getElementById('route-pins');
    pinsBox.innerHTML = D.ROUTE_STOPS.map(function (stop, idx) {
      var pressed = stop.id === state.selectedStop;
      return (
        '<button type="button" class="map-pin" data-stop-id="' + stop.id + '" aria-pressed="' + pressed + '" ' +
        'style="left:' + stop.x + '%; top:' + stop.y + '%;">' +
        '<span class="map-pin-dot" aria-hidden="true"></span>' +
        '<span>' + (idx + 1) + '. ' + stop.shortLabel + '</span>' +
        '</button>'
      );
    }).join('');

    var stop = D.ROUTE_STOPS.find(function (s) { return s.id === state.selectedStop; }) || D.ROUTE_STOPS[0];
    var cruise = getCruise();
    var nbStay = getNbStay();
    var stayText = stop.stayLabel;
    if (stop.id === 'halong') stayText = cruise.shortName + ' 2 晚';
    if (stop.id === 'ninhbinh') stayText = nbStay.shortName + ' 2 晚';

    var secondBtn = '';
    if (stop.id === 'ninhbinh') {
      secondBtn = '<button type="button" class="btn-subtle" data-open-stay-modal="1">挑選住宿</button>';
    } else if (stop.id === 'halong') {
      secondBtn = '<button type="button" class="btn-subtle" data-open-cruise-modal="1">挑選郵輪</button>';
    } else {
      var hId = stop.id === 'metropole' ? 'metropole' : 'lasiesta';
      secondBtn = '<button type="button" class="btn-subtle" data-open-hanoi-modal="' + hId + '">查看住宿</button>';
    }

    document.getElementById('stop-detail-panel').innerHTML =
      '<div class="stop-meta">' + stop.days + '</div>' +
      '<h3 class="stop-title">' + stop.name + '</h3>' +
      '<p class="section-lead">' + stop.highlight + '</p>' +
      '<div class="stop-list">' +
        '<div class="stop-row"><span class="stop-row-label">交通銜接</span><span class="stop-row-val">' + stop.drive + '</span></div>' +
        '<div class="stop-row"><span class="stop-row-label">精選下榻</span><span class="stop-row-val">' + stayText + '</span></div>' +
      '</div>' +
      '<div style="margin-top:24px;display:flex;flex-wrap:wrap;align-items:center;gap:12px;">' +
        '<button type="button" class="btn-accent" data-jump-day="' + stop.jumpDay + '">查看這一段行程 ' + ICONS.arrow + '</button>' +
        secondBtn +
      '</div>';
  }

  /* ---------- 2. 懸浮視窗：寧平住宿 / 郵輪挑選 / 河內飯店 / 博物館挑選 ---------- */
  function renderStayModal() {
    var grid = document.getElementById('stay-modal-grid');
    if (!grid) return;
    grid.innerHTML = D.NINH_BINH_STAYS.map(function (s) {
      var active = s.id === state.selectedStay;
      return (
        '<button type="button" class="stay-modal-card stay-modal-card-interactive' + (active ? ' is-selected' : '') + '" data-pick-stay-modal="' + s.id + '" aria-pressed="' + active + '">' +
          '<div>' +
            '<div class="stay-style">' + s.style + '</div>' +
            '<h4 lang="en">' + s.name + '</h4>' +
            '<div class="stay-modal-meta">' + s.distance + '</div>' +
            '<p>' + s.summary + '</p>' +
            '<ul class="stay-features">' +
              s.features.map(function (f) { return '<li>' + ICONS.check + '<span>' + f + '</span></li>'; }).join('') +
            '</ul>' +
          '</div>' +
          '<div class="stay-modal-actions">' +
            '<span class="stay-price tabular">' + s.priceRangeTwd + '</span>' +
            '<span class="stay-selected-label" style="' + (active ? 'background:var(--gold);border-color:var(--gold);color:#fff;' : '') + '">' +
              (active ? ICONS.check + '已選用' : '選擇這間住宿') +
            '</span>' +
          '</div>' +
        '</button>'
      );
    }).join('');
  }

  function renderCruiseModal() {
    var box = document.getElementById('cruise-cards');
    if (!box) return;
    box.innerHTML = D.CRUISES.map(function (c) {
      var active = c.id === state.selectedCruise;
      var twdLow = Math.round((c.priceLowUsd * D.FX_USD) / 100) * 100;
      return (
        '<button type="button" class="cruise-option" data-cruise-id="' + c.id + '" aria-pressed="' + active + '">' +
          '<div>' +
            '<div class="cruise-bay">' + c.bay + '・' + c.tagLabel + '</div>' +
            '<h3 class="cruise-name" lang="en">' + c.name + '</h3>' +
            '<p class="cruise-desc">' + c.summary + '</p>' +
          '</div>' +
          '<div class="cruise-price-row">' +
            '<div>' +
              '<div class="cruise-price tabular">US$ ' + c.priceLowUsd + ' 起／人</div>' +
              '<div class="cruise-price-sub tabular">約 NT$ ' + twdLow.toLocaleString('zh-TW') + ' 起</div>' +
            '</div>' +
            '<span class="stay-selected-label">' + (active ? ICONS.check + '已選用' : '選擇這艘郵輪') + '</span>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    var sel = getCruise();
    document.getElementById('cruise-detail-copy').innerHTML =
      '<div class="cruise-bay">' + sel.cabins + '｜' + sel.crowdNote + '</div>' +
      '<h3 class="cruise-name" style="font-size:1.65rem;" lang="en">' + sel.name + '</h3>' +
      '<ul class="feature-list">' +
        sel.highlights.map(function (h) { return '<li>' + ICONS.check + '<span>' + h + '</span></li>'; }).join('') +
      '</ul>' +
      '<p class="cruise-tip-note">預訂提醒：' + sel.tip + '</p>';

    renderCruiseRadar();
  }

  function renderCruiseRadar() {
    var ctx = document.getElementById('cruise-radar');
    if (!ctx || typeof Chart === 'undefined') return;
    var dlg = document.getElementById('cruise-modal');
    if (dlg && !dlg.open) return;
    if (charts.radar) charts.radar.destroy();

    var datasets = D.CRUISES.map(function (c) {
      var isSel = c.id === state.selectedCruise;
      return {
        label: c.shortName,
        data: c.scores,
        fill: isSel,
        backgroundColor: isSel ? 'rgba(184, 125, 43, 0.20)' : 'rgba(31, 92, 83, 0)',
        borderColor: isSel ? '#B87D2B' : 'rgba(31, 92, 83, 0.32)',
        borderWidth: isSel ? 2.6 : 1.4,
        pointRadius: isSel ? 4 : 2.5,
        pointBackgroundColor: isSel ? '#B87D2B' : 'rgba(31, 92, 83, 0.45)'
      };
    });

    charts.radar = new Chart(ctx, {
      type: 'radar',
      data: {
        labels: ['海景清澈度', '鐘乳石洞窟', '非觀光文化', '獨木舟深度', '靜謐私密感'],
        datasets: datasets
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { color: '#1C1F1E', boxWidth: 12, font: { family: '"Plus Jakarta Sans","Noto Sans TC",sans-serif', size: 12 } }
          },
          tooltip: {
            backgroundColor: '#122E2A',
            padding: 10
          }
        },
        scales: {
          r: {
            min: 0,
            max: 5,
            ticks: { display: false, stepSize: 1 },
            grid: { color: 'rgba(28, 31, 30, 0.12)' },
            angleLines: { color: 'rgba(28, 31, 30, 0.12)' },
            pointLabels: { color: '#1C1F1E', font: { family: '"Plus Jakarta Sans","Noto Sans TC",sans-serif', size: 12, weight: '600' } }
          }
        }
      }
    });
  }

  function renderHanoiStayModal(focusId) {
    var grid = document.getElementById('hanoi-stay-modal-grid');
    if (!grid || !D.HANOI_STAYS) return;
    grid.innerHTML = D.HANOI_STAYS.map(function (s) {
      var isFocus = s.id === focusId;
      return (
        '<article class="stay-modal-card' + (isFocus ? ' is-selected' : '') + '">' +
          '<div>' +
            '<div class="stay-style">' + s.stayDays + '・' + s.style + '</div>' +
            '<h4 lang="en">' + s.name + '</h4>' +
            '<div class="stay-modal-meta">' + s.distance + '</div>' +
            '<p>' + s.summary + '</p>' +
            '<ul class="stay-features">' +
              s.features.map(function (f) { return '<li>' + ICONS.check + '<span>' + f + '</span></li>'; }).join('') +
            '</ul>' +
          '</div>' +
          '<div class="stay-modal-actions">' +
            '<span class="stay-price tabular">' + s.priceRangeTwd + '</span>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  function renderBoatModal() {
    var grid = document.getElementById('boat-modal-grid');
    if (!grid || !D.DAY2_BOATS) return;
    grid.innerHTML = D.DAY2_BOATS.map(function (b) {
      var active = b.id === state.selectedBoat;
      return (
        '<button type="button" class="stay-modal-card stay-modal-card-interactive' + (active ? ' is-selected' : '') + '" data-pick-boat-modal="' + b.id + '" aria-pressed="' + active + '">' +
          '<div>' +
            '<div class="stay-style">' + b.style + '</div>' +
            '<h4>' + b.name + '</h4>' +
            '<div class="stay-modal-meta">' + b.duration + '・' + b.routeLeg + '</div>' +
            '<p>' + b.summary + '</p>' +
            '<ul class="stay-features">' +
              b.features.map(function (f) { return '<li>' + ICONS.check + '<span>' + f + '</span></li>'; }).join('') +
            '</ul>' +
          '</div>' +
          '<div class="stay-modal-actions">' +
            '<span class="stay-price tabular">' + b.cost + '</span>' +
            '<span class="stay-selected-label" style="' + (active ? 'background:var(--gold);border-color:var(--gold);color:#fff;' : '') + '">' +
              (active ? ICONS.check + '已選用' : '選擇這條遊船') +
            '</span>' +
          '</div>' +
        '</button>'
      );
    }).join('');
  }

  function renderMuseumModal() {
    var grid = document.getElementById('museum-modal-grid');
    if (!grid || !D.DAY7_MUSEUMS) return;
    grid.innerHTML = D.DAY7_MUSEUMS.map(function (m) {
      var active = m.id === state.selectedMuseum;
      return (
        '<button type="button" class="stay-modal-card stay-modal-card-interactive' + (active ? ' is-selected' : '') + '" data-pick-museum-modal="' + m.id + '" aria-pressed="' + active + '">' +
          '<div>' +
            '<div class="stay-style">' + m.style + '</div>' +
            '<h4>' + m.name + '</h4>' +
            '<div class="stay-modal-meta">' + m.duration + '・' + m.hours + '</div>' +
            '<p>' + m.summary + '</p>' +
            '<ul class="stay-features">' +
              m.features.map(function (f) { return '<li>' + ICONS.check + '<span>' + f + '</span></li>'; }).join('') +
            '</ul>' +
          '</div>' +
          '<div class="stay-modal-actions">' +
            '<span class="stay-price tabular">' + m.cost + '</span>' +
            '<span class="stay-selected-label" style="' + (active ? 'background:var(--gold);border-color:var(--gold);color:#fff;' : '') + '">' +
              (active ? ICONS.check + '已選用' : '選擇這間博物館') +
            '</span>' +
          '</div>' +
        '</button>'
      );
    }).join('');
  }

  /* ---------- 3. 逐日行程：60% 實景照 + 40% 當日移動地圖 SVG ---------- */
  function resolveRouteNodes(d, cruise, boat, museum) {
    return (d.routeNodes || []).map(function (n) {
      var label = n.label;
      var sub = n.sub;
      var leg = n.leg;
      if (label === '__CRUISE_BAY__') label = cruise.bay;
      if (label === '__CRUISE_D2_A__') {
        label = cruise.id === 'dragon' ? '無人沙灘與水洞' : '越海村單車慢旅';
      }
      if (label === '__CRUISE_D2_B__') {
        label = cruise.id === 'dragon' ? '翁翁海上浮村' : '三桃秘境白沙灘';
      }
      if (boat) {
        if (label === '__DAY2_BOAT_LABEL__') label = boat.routeLabel;
        if (sub === '__DAY2_BOAT_SUB__') sub = boat.routeSub;
        if (leg === '__DAY2_BOAT_LEG__') leg = boat.routeLeg;
        if (sub === '__DAY2_REST_SUB__') sub = boat.restSub;
      }
      if (label === '__DAY7_MUSEUM__' && museum) {
        label = museum.shortName;
      }
      return { label: label, sub: sub, leg: leg };
    });
  }

  function buildDayMapSvg(nodes, dayNum) {
    var count = nodes.length;
    if (count === 0) return '';
    var spineX = 36;
    var startY = 34;
    var stepY = count === 3 ? 98 : 82;

    var pts = nodes.map(function (n, i) {
      return { x: spineX, y: startY + i * stepY, label: n.label, sub: n.sub, leg: n.leg };
    });

    var paths = '';
    var badges = '';
    for (var i = 0; i < pts.length - 1; i++) {
      var a = pts[i];
      var b = pts[i + 1];
      paths += '<line x1="' + spineX + '" y1="' + (a.y + 14) + '" x2="' + spineX + '" y2="' + (b.y - 16) + '" stroke="#1F5C53" stroke-width="2" stroke-dasharray="4 4" marker-end="url(#dm-arrow-' + dayNum + ')" opacity="0.78"/>';
      if (a.leg) {
        var my = (a.y + b.y) / 2;
        var lw = Math.max(58, a.leg.length * 8.5 + 16);
        badges +=
          '<g transform="translate(66,' + my + ')">' +
            '<rect x="0" y="-10" width="' + lw + '" height="20" rx="10" fill="#FFFDF8" stroke="#D9CFBC" stroke-width="1"/>' +
            '<text x="' + (lw / 2) + '" y="4" text-anchor="middle" font-size="10.5" font-weight="600" fill="#B87D2B" font-family="Plus Jakarta Sans, Noto Sans TC, sans-serif">' + escapeHtml(a.leg) + '</text>' +
          '</g>';
      }
    }

    var markers = pts.map(function (p, i) {
      return (
        '<g>' +
          '<circle cx="' + p.x + '" cy="' + p.y + '" r="13" fill="' + (i === pts.length - 1 ? '#B87D2B' : '#1F5C53') + '" stroke="#FFFFFF" stroke-width="2.5"/>' +
          '<text x="' + p.x + '" y="' + (p.y + 4) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif">' + (i + 1) + '</text>' +
          '<text x="66" y="' + (p.y - 3) + '" text-anchor="start" font-size="13.5" font-weight="700" fill="#1C1F1E" font-family="Plus Jakarta Sans, Noto Sans TC, sans-serif">' + escapeHtml(p.label) + '</text>' +
          '<text x="66" y="' + (p.y + 13) + '" text-anchor="start" font-size="11" fill="#545B57" font-family="Plus Jakarta Sans, Noto Sans TC, sans-serif">' + escapeHtml(p.sub) + '</text>' +
        '</g>'
      );
    }).join('');

    var h = startY + (count - 1) * stepY + 34;
    return (
      '<svg class="day-map-svg" viewBox="0 0 300 ' + h + '" role="img" aria-label="Day ' + dayNum + ' 移動順序示意圖">' +
        '<defs>' +
          '<marker id="dm-arrow-' + dayNum + '" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
            '<path d="M 0 1 L 10 5 L 0 9 z" fill="#1F5C53"/>' +
          '</marker>' +
        '</defs>' +
        paths +
        badges +
        markers +
      '</svg>'
    );
  }

  function buildResolvedItinerary() {
    var cruise = getCruise();
    var nbStay = getNbStay();
    var boat = getBoat();
    var museum = getMuseum();

    return D.BASE_ITINERARY.map(function (d) {
      var stay = d.stay;
      var title = d.title;
      var items = d.items.slice();

      if (d.day === 1) {
        stay = nbStay.name;
      } else if (d.day === 2) {
        stay = nbStay.name;
        title = boat.dayTitle;
      } else if (d.day === 3) {
        stay = cruise.name + '（' + cruise.bay + '）';
        title = cruise.day1Subtitle;
        items = cruise.day1Items;
      } else if (d.day === 4) {
        stay = cruise.name + '（' + cruise.bay + '）';
        title = cruise.day2Subtitle;
        items = cruise.day2Items;
      } else if (d.day === 5) {
        items = [cruise.day3MorningItem].concat(items);
      }

      var resolvedItems = items.map(function (it) {
        if (it.isBoat) {
          return {
            time: boat.itemTime,
            kind: it.kind,
            isBoat: true,
            title: '晨光遊船：' + boat.name,
            desc: boat.summary,
            cost: boat.cost,
            address: boat.address
          };
        }
        if (it.isMuseum) {
          return {
            time: it.time,
            kind: it.kind,
            isMuseum: true,
            title: '深度博物館：' + museum.name,
            desc: museum.summary,
            cost: museum.cost,
            address: museum.address
          };
        }
        return {
          time: it.time === '__DAY2_REST_TIME__' ? boat.restTime : it.time,
          kind: it.kind,
          title: it.title,
          desc: it.desc,
          cost: it.cost,
          address: it.address === '__NB_ADDR__' ? nbStay.address : it.address
        };
      });

      return {
        day: d.day,
        short: d.short,
        title: title,
        stay: stay,
        note: d.note,
        photo: d.photo,
        routeNodes: resolveRouteNodes(d, cruise, boat, museum),
        items: resolvedItems
      };
    });
  }

  function getDynamicNote(dayNum, baseNote) {
    var m = getDayMeta(dayNum);
    if (dayNum === 2 && m.dow === 0) {
      return { warn: true, text: '週日貼心提醒：發豔大教堂於 16:30 舉行彌撒，請提前於 16:00 前結束內部參觀並穿著遮肩及膝衣物。' };
    }
    if (dayNum === 6 && (m.dow === 0 || m.dow === 1)) {
      return { warn: true, text: '營業日提醒：米其林一星 Nhà hàng Gia 於' + m.weekday + '公休' + (m.dow === 1 ? '，昇龍皇城亦於週一休館' : '') + '，建議將出發日調整為週六即可無縫銜接。' };
    }
    if (dayNum === 8 && m.dow === 1) {
      return { warn: true, text: '營業日提醒：西湖永續品牌 Kilomet109 於週一公休，可調整行程順序或改訪其他工藝據點。' };
    }
    if (dayNum === 9 && (m.dow === 1 || m.dow === 4 || m.dow === 6)) {
      return { warn: true, text: '班機提醒：' + m.weekday + ' JX716 為 11:40 上午航班，若改選週日或週三返台即可悠閒享受 15:40 午後班機。' };
    }
    return { warn: false, text: baseNote || '' };
  }

  function renderItinerary() {
    var list = buildResolvedItinerary();
    var tablist = document.getElementById('day-tablist');
    tablist.innerHTML = list.map(function (d) {
      var m = getDayMeta(d.day);
      var selected = !state.expandAllDays && state.activeDay === d.day;
      return (
        '<button type="button" role="tab" class="day-tab tabular" id="tab-day-' + d.day + '" ' +
        'data-day="' + d.day + '" aria-selected="' + selected + '" tabindex="' + (selected ? '0' : '-1') + '">' +
        'D' + d.day + ' ' + m.md + ' ' + m.weekday +
        '</button>'
      );
    }).join('');

    var visible = state.expandAllDays ? list : list.filter(function (d) { return d.day === state.activeDay; });
    var box = document.getElementById('itinerary-panels');

    box.innerHTML = visible.map(function (d) {
      var m = getDayMeta(d.day);
      var noteObj = getDynamicNote(d.day, d.note);
      var rows = d.items.map(function (it) {
        var safeAddr = escapeHtml(it.address);
        return (
          '<div class="timeline-row">' +
            '<div class="timeline-time">' + it.time + '</div>' +
            '<div>' +
              '<h4 class="timeline-title">' + it.title + '</h4>' +
              '<p class="timeline-desc">' + it.desc + '</p>' +
              '<div class="timeline-foot">' +
                '<span class="timeline-cost">' + it.cost + '</span>' +
                '<span class="timeline-actions no-print">' +
                  (it.isBoat ? '<button type="button" class="link-action" style="text-decoration:underline;text-underline-offset:3px;" data-open-boat-modal="1">挑選遊船</button>' : '') +
                  (it.isMuseum ? '<button type="button" class="link-action" style="text-decoration:underline;text-underline-offset:3px;" data-open-museum-modal="1">挑選博物館</button>' : '') +
                  '<button type="button" class="link-action copy-btn" data-addr="' + safeAddr + '">' + ICONS.copy + '<span>複製地址</span></button>' +
                  '<a class="link-action" href="' + mapsUrl(it.address) + '" target="_blank" rel="noopener noreferrer">' + ICONS.pin + '<span>地圖</span></a>' +
                '</span>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      var stayLinks = '';
      if (d.day === 1) {
        stayLinks = '<button type="button" class="link-action no-print" style="text-decoration:underline;text-underline-offset:3px;" data-open-stay-modal="1">挑選住宿</button>';
      } else if (d.day === 2) {
        stayLinks =
          '<button type="button" class="link-action no-print" style="text-decoration:underline;text-underline-offset:3px;" data-open-stay-modal="1">挑選住宿</button>' +
          '<button type="button" class="link-action no-print" style="text-decoration:underline;text-underline-offset:3px;" data-open-boat-modal="1">挑選遊船</button>';
      } else if (d.day === 3 || d.day === 4) {
        stayLinks = '<button type="button" class="link-action no-print" style="text-decoration:underline;text-underline-offset:3px;" data-open-cruise-modal="1">挑選郵輪</button>';
      } else if (d.day === 5) {
        stayLinks =
          '<button type="button" class="link-action no-print" style="text-decoration:underline;text-underline-offset:3px;" data-open-cruise-modal="1">挑選郵輪</button>' +
          '<button type="button" class="link-action no-print" style="text-decoration:underline;text-underline-offset:3px;" data-open-hanoi-modal="lasiesta">查看住宿</button>';
      } else if (d.day === 7) {
        stayLinks =
          '<button type="button" class="link-action no-print" style="text-decoration:underline;text-underline-offset:3px;" data-open-hanoi-modal="metropole">查看住宿</button>' +
          '<button type="button" class="link-action no-print" style="text-decoration:underline;text-underline-offset:3px;" data-open-museum-modal="1">挑選博物館</button>';
      } else if (d.day === 6 || d.day === 8) {
        var hFocus = d.day === 6 ? 'lasiesta' : 'metropole';
        stayLinks = '<button type="button" class="link-action no-print" style="text-decoration:underline;text-underline-offset:3px;" data-open-hanoi-modal="' + hFocus + '">查看住宿</button>';
      }

      var visualHtml = d.photo
        ? (
          '<div class="day-visual-grid">' +
            '<figure class="day-photo-box">' +
              '<img src="' + d.photo.src + '" alt="' + escapeHtml(d.photo.alt) + '" loading="lazy">' +
              '<figcaption class="day-photo-cap">' + escapeHtml(d.photo.caption) + '</figcaption>' +
            '</figure>' +
            '<div class="day-map-box">' +
              '<p class="day-map-title">當日移動順序</p>' +
              buildDayMapSvg(d.routeNodes, d.day) +
            '</div>' +
          '</div>'
        )
        : '';

      var pager = state.expandAllDays ? '' : (
        '<div class="day-pager no-print">' +
          (d.day > 1 ? '<button type="button" class="btn-subtle" data-jump-day="' + (d.day - 1) + '">上一天（Day ' + (d.day - 1) + '）</button>' : '<span></span>') +
          (d.day < 9 ? '<button type="button" class="btn-accent" data-jump-day="' + (d.day + 1) + '">下一天（Day ' + (d.day + 1) + '） ' + ICONS.arrow + '</button>' : '<span class="day-stay">圓滿返台</span>') +
        '</div>'
      );

      return (
        '<article class="day-card" role="tabpanel" aria-labelledby="tab-day-' + d.day + '">' +
          '<div class="day-header">' +
            '<div>' +
              '<div class="day-kicker tabular">Day ' + d.day + '｜' + m.md + '（' + m.weekday + '）</div>' +
              '<h3 class="day-title">' + d.title + '</h3>' +
            '</div>' +
            '<div class="day-stay">' +
              '<span>下榻：' + d.stay + '</span>' +
              (stayLinks ? '<span class="day-stay-links">' + stayLinks + '</span>' : '') +
            '</div>' +
          '</div>' +
          visualHtml +
          (noteObj.text ? '<p class="day-note' + (noteObj.warn ? ' is-warn' : '') + '">' + noteObj.text + '</p>' : '') +
          '<div class="timeline">' + rows + '</div>' +
          pager +
        '</article>'
      );
    }).join('');

    updateTabsScrollButtons();
  }

  /* ---------- 4. 河內工藝與品質把關 ---------- */
  function renderGuide() {
    document.getElementById('wish-count').textContent = state.wishlist.length;
    var q = state.guideQuery.trim().toLowerCase();

    var items = D.VERIFIED_GUIDE.filter(function (g) {
      if (state.guideCat === 'wishlist' && state.wishlist.indexOf(g.id) === -1) return false;
      if (state.guideCat !== 'all' && state.guideCat !== 'wishlist' && g.cat !== state.guideCat) return false;
      if (q) {
        var blob = (g.name + g.badge + g.desc + g.addr + g.day).toLowerCase();
        return blob.indexOf(q) !== -1;
      }
      return true;
    });

    var grid = document.getElementById('guide-grid');
    if (items.length === 0) {
      grid.innerHTML = '<p class="section-lead" style="grid-column:1/-1;">目前沒有符合條件的項目，可切換分類或點選愛心加入您喜歡的工藝與餐廳。</p>';
    } else {
      grid.innerHTML = items.map(function (g) {
        var wished = state.wishlist.indexOf(g.id) !== -1;
        return (
          '<article class="guide-item">' +
            '<div>' +
              '<div class="guide-top">' +
                '<span class="guide-meta">' + g.badge + '・' + g.day + '</span>' +
                '<button type="button" class="wish-btn no-print" data-wish="' + g.id + '" aria-pressed="' + wished + '" aria-label="' + (wished ? '取消收藏 ' : '收藏 ') + g.name + '">' +
                  (wished ? ICONS.heartFill : ICONS.heart) +
                '</button>' +
              '</div>' +
              '<h3 class="guide-name">' + g.name + '</h3>' +
              '<p class="guide-desc">' + g.desc + '</p>' +
            '</div>' +
            '<div class="guide-foot">' +
              '<span>' + g.hours + '</span>' +
              '<span class="no-print" style="display:inline-flex; gap:12px;">' +
                '<button type="button" class="link-action copy-btn" data-addr="' + escapeHtml(g.addr) + '">複製</button>' +
                '<a class="link-action" href="' + mapsUrl(g.addr) + '" target="_blank" rel="noopener noreferrer">地圖</a>' +
              '</span>' +
            '</div>' +
          '</article>'
        );
      }).join('');
    }

    var qGrid = document.getElementById('quality-grid');
    if (qGrid && qGrid.children.length === 0) {
      qGrid.innerHTML = D.QUALITY_CHOICES.map(function (item) {
        return (
          '<div class="quality-row">' +
            '<strong>' + item.pick + '</strong>' +
            '<p>' + item.instead + '</p>' +
          '</div>'
        );
      }).join('');
    }
  }

  /* ---------- 5. 透明預算與匯率 ---------- */
  function computeBudget() {
    var grp = document.getElementById('calc-group').value;
    var tier = document.getElementById('calc-tier').value;
    var pairing = document.getElementById('calc-pairing').value;
    var includeHangMua = document.getElementById('calc-hangmua').checked;

    var ppl = grp === '2' ? 2 : 4;
    var pick = function (low, high) {
      if (tier === 'low') return low;
      if (tier === 'high') return high;
      return (low + high) / 2;
    };

    var cruise = getCruise();
    var nbStay = getNbStay();

    var flight = pick(10330, 13330);
    var nbPerPerson = nbStay.pricePerNightTwd * (tier === 'low' ? 0.9 : tier === 'high' ? 1.15 : 1.0);
    var cruisePerPerson = pick(cruise.priceLowUsd, cruise.priceHighUsd) * D.FX_USD;
    var laSiestaPerPerson = pick(2480, 3805);
    var metropolePerPerson = pick(10590, 13900);
    var stay = nbPerPerson + cruisePerPerson + laSiestaPerPerson + metropolePerPerson;

    var carGroupLow = (85 + 90 + 65 + 50) * D.FX_USD;
    var carGroupHigh = (95 + 100 + 85 + 65) * D.FX_USD;
    if (grp === '4-limo') {
      carGroupLow += 150 * D.FX_USD;
      carGroupHigh += 150 * D.FX_USD;
    }
    var car = pick(carGroupLow, carGroupHigh) / ppl;

    var ticketsBase = pick(750, 1000);
    var tickets = includeHangMua ? ticketsBase : Math.max(0, ticketsBase - Math.round(0.15 * D.FX_VND_1M));

    var pairMap = {
      none: 0,
      nonalc: Math.round(1.79 * 1.07 * D.FX_VND_1M),
      alc: Math.round(2.29 * 1.07 * D.FX_VND_1M),
      wine: Math.round(2.79 * 1.07 * D.FX_VND_1M)
    };
    var dining = pick(14000, 21000) + pairMap[pairing];

    var total = flight + stay + car + tickets + dining;
    return {
      ppl: ppl,
      flight: flight,
      stay: stay,
      car: car,
      tickets: tickets,
      dining: dining,
      total: total,
      groupTotal: total * ppl,
      includeHangMua: includeHangMua
    };
  }

  function renderBudget() {
    var b = computeBudget();
    document.getElementById('budget-summary-strip').innerHTML =
      '<div><div class="metric-label">單人預估總費用</div><div class="metric-val is-accent">' + fmtTwd(b.total) + '</div></div>' +
      '<div><div class="metric-label">同行 ' + b.ppl + ' 人合計</div><div class="metric-val">' + fmtTwd(b.groupTotal) + '</div></div>' +
      '<div><div class="metric-label">平均每日每人</div><div class="metric-val">' + fmtTwd(b.total / 9) + '</div></div>';

    var cats = [
      { label: '住宿與遊輪（8 晚）', val: b.stay, color: '#1F5C53' },
      { label: '餐飲、米其林與水療', val: b.dining, color: '#B87D2B' },
      { label: '機票與電子簽證', val: b.flight, color: '#4E6B64' },
      { label: '跨城 SUV 與 Grab 車資均攤', val: b.car, color: '#D4A85F' },
      { label: '景點門票與手搖船', val: b.tickets, color: '#9EB3AA' }
    ];

    document.getElementById('budget-breakdown').innerHTML = cats.map(function (c) {
      var pct = Math.round((c.val / b.total) * 100);
      return (
        '<div class="breakdown-row">' +
          '<span class="breakdown-label"><span class="swatch" style="background:' + c.color + '"></span>' + c.label + '</span>' +
          '<span class="tabular"><strong>' + fmtTwd(c.val) + '</strong>（' + pct + '%）</span>' +
        '</div>'
      );
    }).join('');

    var tip = Math.round(100000 / Math.min(2, b.ppl));
    var ticketVnd = 250000 + tip + (b.includeHangMua ? 150000 : 0) + 50000 + 70000 + 100000 + 40000 + 40000;
    document.getElementById('cash-note').textContent =
      '現金小鈔參考：多數餐館與 Grab 均可刷卡；建議每人預備越盾現金約 ' + Math.round(ticketVnd / 1000) + 'k VND（約 ' + fmtTwd((ticketVnd / 1000000) * D.FX_VND_1M) + '）用於手搖船、小費與古蹟門票。';

    var ctx = document.getElementById('budget-donut');
    if (!ctx || typeof Chart === 'undefined') return;
    if (charts.donut) {
      charts.donut.data.datasets[0].data = cats.map(function (c) { return Math.round(c.val); });
      charts.donut.update();
    } else {
      charts.donut = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: cats.map(function (c) { return c.label; }),
          datasets: [{
            data: cats.map(function (c) { return Math.round(c.val); }),
            backgroundColor: cats.map(function (c) { return c.color; }),
            borderWidth: 2,
            borderColor: '#F1EDE4'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '64%',
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#122E2A',
              padding: 10,
              callbacks: {
                label: function (item) {
                  return ' ' + fmtTwd(item.raw);
                }
              }
            }
          }
        }
      });
    }
  }

  function syncFx(source, val) {
    var num = parseFloat(val);
    if (isNaN(num) || num < 0) return;
    var twd = source === 'vnd' ? (num / 1000000) * D.FX_VND_1M : source === 'usd' ? num * D.FX_USD : num;
    if (source !== 'vnd') document.getElementById('fx-vnd').value = Math.round((twd / D.FX_VND_1M) * 1000000);
    if (source !== 'twd') document.getElementById('fx-twd').value = Math.round(twd);
    if (source !== 'usd') document.getElementById('fx-usd').value = Math.round((twd / D.FX_USD) * 10) / 10;
  }

  /* ---------- 6. 行前清單 ---------- */
  function renderChecklist() {
    var groups = D.CHECKLIST_DATA.slice();
    if (state.customItems.length > 0) {
      groups.push({ id: 'custom', group: '我的自訂備忘', startRel: null, endRel: null, isCustom: true, items: state.customItems });
    }

    var total = 0;
    var done = 0;
    groups.forEach(function (g) {
      g.items.forEach(function (it) {
        total += 1;
        if (state.checked[it.id]) done += 1;
      });
    });

    var pct = total > 0 ? Math.round((done / total) * 100) : 0;
    document.getElementById('ck-progress-text').textContent = done + ' / ' + total + '（' + pct + '%）';
    document.getElementById('ck-progress-fill').style.width = pct + '%';

    document.getElementById('checklist-grid').innerHTML = groups.map(function (g) {
      var due = g.startRel === null ? '' : fmtYMD(addDays(state.startDate, g.startRel)) + ' 至 ' + fmtMD(addDays(state.startDate, g.endRel));
      var rows = g.items.map(function (it) {
        var isDone = !!state.checked[it.id];
        return (
          '<label class="ck-item' + (isDone ? ' is-done' : '') + '">' +
            '<input type="checkbox" data-ck="' + it.id + '"' + (isDone ? ' checked' : '') + '>' +
            '<span>' + escapeHtml(it.text) + '</span>' +
            (g.isCustom ? '<button type="button" class="link-action no-print" style="margin-left:auto;color:var(--warn-ink);" data-del-ck="' + it.id + '">移除</button>' : '') +
          '</label>'
        );
      }).join('');
      return (
        '<div class="ck-group">' +
          '<div class="ck-group-head">' +
            '<h4 class="ck-group-title">' + g.group + '</h4>' +
            (due ? '<span class="ck-due tabular">' + due + '</span>' : '') +
          '</div>' +
          '<div class="ck-list">' + rows + '</div>' +
        '</div>'
      );
    }).join('');
  }

  /* ---------- 捲動淡入與導覽列 ---------- */
  function setupScrollEffects() {
    var header = document.getElementById('site-header');
    var fabDock = document.getElementById('fab-dock');
    function onScroll() {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
      if (fabDock) fabDock.classList.toggle('is-scrolled-far', window.scrollY > 300);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    var reveals = document.querySelectorAll('.reveal');
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      reveals.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 事件綁定 ---------- */
  function bindEvents() {
    document.addEventListener('click', function (e) {
      var pin = e.target.closest('[data-stop-id]');
      if (pin) {
        state.selectedStop = pin.getAttribute('data-stop-id');
        renderRouteMap();
        return;
      }

      var openStay = e.target.closest('[data-open-stay-modal]');
      if (openStay) {
        renderStayModal();
        openDialog('stay-modal');
        return;
      }

      var openCruise = e.target.closest('[data-open-cruise-modal]');
      if (openCruise) {
        openDialog('cruise-modal');
        renderCruiseModal();
        return;
      }

      var openHanoi = e.target.closest('[data-open-hanoi-modal]');
      if (openHanoi) {
        renderHanoiStayModal(openHanoi.getAttribute('data-open-hanoi-modal'));
        openDialog('hanoi-stay-modal');
        return;
      }

      var openBoat = e.target.closest('[data-open-boat-modal]');
      if (openBoat) {
        renderBoatModal();
        openDialog('boat-modal');
        return;
      }

      var openMuseum = e.target.closest('[data-open-museum-modal]');
      if (openMuseum) {
        renderMuseumModal();
        openDialog('museum-modal');
        return;
      }

      var modalJump = e.target.closest('[data-modal-jump-day]');
      if (modalJump) {
        var targetDay = parseInt(modalJump.getAttribute('data-modal-jump-day'), 10);
        closeAllModals();
        jumpToDay(targetDay);
        return;
      }

      var cruiseBtn = e.target.closest('[data-cruise-id]');
      if (cruiseBtn) {
        state.selectedCruise = cruiseBtn.getAttribute('data-cruise-id');
        persist();
        renderCruiseModal();
        renderRouteMap();
        renderItinerary();
        renderBudget();
        showToast('已選擇：' + getCruise().shortName);
        return;
      }

      var pickStayBtn = e.target.closest('[data-pick-stay-modal]');
      if (pickStayBtn) {
        state.selectedStay = pickStayBtn.getAttribute('data-pick-stay-modal');
        persist();
        renderStayModal();
        renderRouteMap();
        renderItinerary();
        renderBudget();
        showToast('已選擇：' + getNbStay().shortName);
        return;
      }

      var pickBoatBtn = e.target.closest('[data-pick-boat-modal]');
      if (pickBoatBtn) {
        state.selectedBoat = pickBoatBtn.getAttribute('data-pick-boat-modal');
        persist();
        renderBoatModal();
        renderRouteMap();
        renderItinerary();
        showToast('已選擇：' + getBoat().shortName);
        return;
      }

      var pickMuseumBtn = e.target.closest('[data-pick-museum-modal]');
      if (pickMuseumBtn) {
        state.selectedMuseum = pickMuseumBtn.getAttribute('data-pick-museum-modal');
        persist();
        renderMuseumModal();
        renderItinerary();
        showToast('已選擇：' + getMuseum().shortName);
        return;
      }

      var dayTab = e.target.closest('.day-tab');
      if (dayTab) {
        state.activeDay = parseInt(dayTab.getAttribute('data-day'), 10);
        state.expandAllDays = false;
        document.getElementById('toggle-all-days').textContent = '展開完整九日';
        renderItinerary();
        requestAnimationFrame(function () {
          scrollActiveDayTabIntoView('smooth');
        });
        return;
      }

      var jump = e.target.closest('[data-jump-day]');
      if (jump) {
        jumpToDay(parseInt(jump.getAttribute('data-jump-day'), 10));
        return;
      }

      var copy = e.target.closest('.copy-btn');
      if (copy) {
        copyAddress(copy.getAttribute('data-addr'));
        return;
      }

      var wish = e.target.closest('[data-wish]');
      if (wish) {
        var wid = wish.getAttribute('data-wish');
        var idx = state.wishlist.indexOf(wid);
        if (idx === -1) {
          state.wishlist.push(wid);
          showToast('已加入我的收藏');
        } else {
          state.wishlist.splice(idx, 1);
          showToast('已從收藏移除');
        }
        persist();
        renderGuide();
        return;
      }

      var delCk = e.target.closest('[data-del-ck]');
      if (delCk) {
        e.preventDefault();
        var id = delCk.getAttribute('data-del-ck');
        state.customItems = state.customItems.filter(function (x) { return x.id !== id; });
        delete state.checked[id];
        persist();
        renderChecklist();
      }
    });

    ['stay-modal', 'cruise-modal', 'hanoi-stay-modal', 'boat-modal', 'museum-modal', 'install-modal'].forEach(function (mid) {
      var dlg = document.getElementById(mid);
      if (!dlg) return;
      dlg.addEventListener('click', function (e) {
        if (e.target === dlg) closeDialog(mid);
      });
    });

    var stayClose = document.getElementById('stay-modal-close');
    if (stayClose) stayClose.addEventListener('click', function () { closeDialog('stay-modal'); });
    var cruiseClose = document.getElementById('cruise-modal-close');
    if (cruiseClose) cruiseClose.addEventListener('click', function () { closeDialog('cruise-modal'); });
    var hanoiClose = document.getElementById('hanoi-stay-modal-close');
    if (hanoiClose) hanoiClose.addEventListener('click', function () { closeDialog('hanoi-stay-modal'); });
    var boatClose = document.getElementById('boat-modal-close');
    if (boatClose) boatClose.addEventListener('click', function () { closeDialog('boat-modal'); });
    var museumClose = document.getElementById('museum-modal-close');
    if (museumClose) museumClose.addEventListener('click', function () { closeDialog('museum-modal'); });
    var installClose = document.getElementById('install-modal-close');
    if (installClose) installClose.addEventListener('click', function () { closeDialog('install-modal'); });

    var dayTablist = document.getElementById('day-tablist');
    dayTablist.addEventListener('scroll', updateTabsScrollButtons, { passive: true });
    window.addEventListener('resize', updateTabsScrollButtons, { passive: true });

    var tabsPrev = document.getElementById('tabs-scroll-prev');
    var tabsNext = document.getElementById('tabs-scroll-next');
    if (tabsPrev) {
      tabsPrev.addEventListener('click', function () {
        dayTablist.scrollBy({ left: -180, behavior: 'smooth' });
      });
    }
    if (tabsNext) {
      tabsNext.addEventListener('click', function () {
        dayTablist.scrollBy({ left: 180, behavior: 'smooth' });
      });
    }

    dayTablist.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      var next = state.activeDay + (e.key === 'ArrowRight' ? 1 : -1);
      if (next < 1) next = 9;
      if (next > 9) next = 1;
      state.activeDay = next;
      state.expandAllDays = false;
      renderItinerary();
      var target = document.getElementById('tab-day-' + next);
      if (target) {
        target.focus();
        scrollActiveDayTabIntoView('smooth');
      }
    });

    document.getElementById('toggle-all-days').addEventListener('click', function () {
      state.expandAllDays = !state.expandAllDays;
      this.textContent = state.expandAllDays ? '切回單日檢視' : '展開完整九日';
      renderItinerary();
    });

    var gBtns = document.querySelectorAll('#guide-filters .seg-btn');
    for (var j = 0; j < gBtns.length; j++) {
      gBtns[j].addEventListener('click', function () {
        state.guideCat = this.getAttribute('data-cat');
        for (var k = 0; k < gBtns.length; k++) {
          gBtns[k].setAttribute('aria-pressed', gBtns[k].getAttribute('data-cat') === state.guideCat ? 'true' : 'false');
        }
        renderGuide();
      });
    }

    document.getElementById('guide-search').addEventListener('input', function () {
      state.guideQuery = this.value;
      renderGuide();
    });

    ['calc-group', 'calc-tier', 'calc-pairing', 'calc-hangmua'].forEach(function (id) {
      document.getElementById(id).addEventListener('change', renderBudget);
    });

    document.getElementById('fx-vnd').addEventListener('input', function () { syncFx('vnd', this.value); });
    document.getElementById('fx-twd').addEventListener('input', function () { syncFx('twd', this.value); });
    document.getElementById('fx-usd').addEventListener('input', function () { syncFx('usd', this.value); });

    document.getElementById('checklist-grid').addEventListener('change', function (e) {
      if (e.target.hasAttribute('data-ck')) {
        state.checked[e.target.getAttribute('data-ck')] = e.target.checked;
        persist();
        renderChecklist();
      }
    });

    document.getElementById('ck-add-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var input = document.getElementById('ck-custom-input');
      var txt = input.value.trim();
      if (!txt) return;
      state.customItems.push({ id: 'u_' + Date.now(), text: txt });
      input.value = '';
      persist();
      renderChecklist();
      showToast('已加入行前清單');
    });

    document.getElementById('ck-reset-btn').addEventListener('click', function () {
      if (!state.confirmReset) {
        state.confirmReset = true;
        this.textContent = '再按一次確認清除';
        var btn = this;
        setTimeout(function () {
          state.confirmReset = false;
          btn.textContent = '清除勾選紀錄';
        }, 3000);
        return;
      }
      state.confirmReset = false;
      state.checked = {};
      this.textContent = '清除勾選紀錄';
      persist();
      renderChecklist();
      showToast('已重置勾選狀態');
    });

    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferredInstallPrompt = e;
    });

    var installBtn = document.getElementById('btn-install');
    if (installBtn) {
      installBtn.addEventListener('click', function () {
        if (deferredInstallPrompt) {
          deferredInstallPrompt.prompt();
          deferredInstallPrompt.userChoice.finally(function () {
            deferredInstallPrompt = null;
          });
        } else {
          openDialog('install-modal');
        }
      });
    }

    var fabDock = document.getElementById('fab-dock');
    var fabMenu = document.getElementById('fab-menu');
    var fabMenuBtn = document.getElementById('fab-menu-btn');
    var fabTopBtn = document.getElementById('fab-top-btn');

    function closeFabMenu() {
      if (!fabMenu || !fabMenuBtn) return;
      fabMenu.hidden = true;
      fabMenuBtn.setAttribute('aria-expanded', 'false');
    }

    if (fabMenuBtn && fabMenu) {
      fabMenuBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var nextHidden = !fabMenu.hidden;
        fabMenu.hidden = nextHidden;
        fabMenuBtn.setAttribute('aria-expanded', String(!nextHidden));
      });
      fabMenu.addEventListener('click', function (e) {
        if (e.target.closest('.fab-menu-item')) {
          closeFabMenu();
        }
      });
      document.addEventListener('click', function (e) {
        if (fabDock && !fabDock.contains(e.target)) {
          closeFabMenu();
        }
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeFabMenu();
      });
    }

    if (fabTopBtn) {
      fabTopBtn.addEventListener('click', function () {
        closeFabMenu();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function initChartsWhenReady() {
    if (typeof Chart !== 'undefined') {
      renderBudget();
    } else {
      window.addEventListener('load', function () {
        renderBudget();
      });
    }
  }

  renderRouteMap();
  renderStayModal();
  renderHanoiStayModal('lasiesta');
  renderBoatModal();
  renderMuseumModal();
  renderItinerary();
  renderGuide();
  renderBudget();
  renderChecklist();
  bindEvents();
  setupScrollEffects();
  initChartsWhenReady();
})();
