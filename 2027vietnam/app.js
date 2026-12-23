/* 北越九日漫旅｜雜誌跨頁、Z 字交錯圖文、輪播挑選與手繪圖示 */
(function () {
  'use strict';

  var D = window.VIETNAM_DATA;
  var ART = window.VN_ART;
  var LIVE = window.VN_LIVING;
  if (!D || !ART) return;

  var STORE_KEYS = {
    halongStay: 'nv3_hl_stay_id',
    cruiseCombo: 'nv3_hl_combo_id',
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
    selectedHalongStay: 'hyatt',
    selectedCruiseCombo: 'twin-secret',
    selectedStay: 'peaceful',
    selectedBoat: 'tamcoc',
    selectedMuseum: 'women',
    activeDay: 1,
    expandAllDays: false,
    guideCat: 'all',
    guideId: '',
    wishlist: [],
    checked: {},
    customItems: [],
    confirmReset: false
  };

  var deferredInstallPrompt = null;
  var charts = { radar: null, donut: null };
  var toastTimer = null;
  var supportsDisplayTransition;
  var carouselWired = {};

  try {
    var shs = localStorage.getItem(STORE_KEYS.halongStay);
    if (shs && D.HALONG_STAYS.some(function (h) { return h.id === shs; })) state.selectedHalongStay = shs;
    var scc = localStorage.getItem(STORE_KEYS.cruiseCombo);
    if (scc && D.HALONG_CRUISE_COMBOS.some(function (c) { return c.id === scc; })) state.selectedCruiseCombo = scc;
    var ss = localStorage.getItem(STORE_KEYS.stay);
    if (ss && D.NINH_BINH_STAYS.some(function (s) { return s.id === ss; })) state.selectedStay = ss;
    var sb = localStorage.getItem(STORE_KEYS.boat);
    if (sb && D.DAY2_BOATS.some(function (b) { return b.id === sb; })) state.selectedBoat = sb;
    var sm = localStorage.getItem(STORE_KEYS.museum);
    if (sm && D.DAY7_MUSEUMS.some(function (m) { return m.id === sm; })) state.selectedMuseum = sm;
    state.wishlist = JSON.parse(localStorage.getItem(STORE_KEYS.wish) || '[]').filter(function (id) {
      return D.VERIFIED_GUIDE.some(function (g) { return g.id === id; });
    });
    state.checked = JSON.parse(localStorage.getItem(STORE_KEYS.checked) || '{}');
    state.customItems = JSON.parse(localStorage.getItem(STORE_KEYS.custom) || '[]');
  } catch (err) {}

  var ICONS = {
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    heart: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 20s-7-4.4-7-9.8A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 7 3.2C19 15.6 12 20 12 20Z"/></svg>',
    heartFill: '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 20s-7-4.4-7-9.8A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 7 3.2C19 15.6 12 20 12 20Z"/></svg>',
    pin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.2"/></svg>',
    copy: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>',
    arrow: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
    swap: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" aria-hidden="true"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg>',
  };

  function persist() {
    try {
      localStorage.setItem(STORE_KEYS.halongStay, state.selectedHalongStay);
      localStorage.setItem(STORE_KEYS.cruiseCombo, state.selectedCruiseCombo);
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

  function getHalongStay() {
    return D.HALONG_STAYS.find(function (h) { return h.id === state.selectedHalongStay; }) || D.HALONG_STAYS[0];
  }

  function getCruiseCombo() {
    return D.HALONG_CRUISE_COMBOS.find(function (c) { return c.id === state.selectedCruiseCombo; }) || D.HALONG_CRUISE_COMBOS[0];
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

  /* 飯店全名寫成「中文名（原文名）」：中文當標題，原文供訂房與叫車對照 */
  function stayNameZh(s) {
    return s.name.split('（')[0];
  }

  function stayNameOriginal(s) {
    return s.name.slice(stayNameZh(s).length).replace(/^（|）$/g, '');
  }

  /* 地圖與複製地址都帶飯店原名，搜尋才會直接落在那間飯店 */
  function stayMapQuery(s) {
    return stayNameOriginal(s) + ', ' + s.address + ', Vietnam';
  }

  /* 原名、完整地址與電話，供訂房前複查 */
  function stayContactHtml(s) {
    return '<p class="picker-original" lang="en">' + escapeHtml(stayNameOriginal(s)) + '</p>' +
      '<div class="stay-contact">' +
        '<a href="' + mapsUrl(stayMapQuery(s)) + '" target="_blank" rel="noopener noreferrer" aria-label="在地圖開啟' + escapeHtml(stayNameZh(s)) + '">' + ICONS.pin + '<span lang="en">' + escapeHtml(s.address) + '</span></a>' +
        '<a href="tel:' + s.phone.replace(/\s/g, '') + '" aria-label="撥打' + escapeHtml(stayNameZh(s)) + '電話"><span class="tabular">' + escapeHtml(s.phone) + '</span></a>' +
      '</div>';
  }

  function stayTitleHtml(s) {
    return '<h3>' + escapeHtml(stayNameZh(s)) + '</h3>' + stayContactHtml(s);
  }

  /* 有實景照片就用照片；找不到可公開使用的照片時改用手繪插畫，不拿別處照片充數 */
  function stayVisual(s, cls) {
    if (s.photo) return '<div class="' + cls + '"><img src="' + s.photo + '" alt="' + escapeHtml(s.shortName) + '" loading="lazy"></div>';
    if (s.scene) return '<div class="' + cls + '">' + ART.scene(s.scene) + '</div>';
    return '';
  }

  function fmtTwd(n) {
    return 'NT$ ' + Math.round(n).toLocaleString('zh-TW');
  }

  /* 中文在詞與詞之間才換行，「飯店」「午後」不會被拆成兩行。瀏覽器不支援就照原本的方式斷行 */
  var segmenter = window.Intl && Intl.Segmenter ? new Intl.Segmenter('zh-Hant', { granularity: 'word' }) : null;
  var PHRASE_TARGETS = '.meta-val, .chapter-title, .chapter-stay, .chapter-lead, .chapter-drive, .day-title, .day-note, .tl-title, .tl-desc, .tl-cost, ' +
    '.decision-title, .decision-meta, .guide-meta, .guide-name, .guide-desc, .pick-summary-name, .picker-card h3, .picker-summary, .stay-features li, ' +
    '.quality-row strong, .quality-row p, .cash-note, .ck-item span, .today-title, .today-next span, .today-stay strong';
  /* 斷詞工具不認得的地名與慣用語，整組不拆 */
  var KEEP = /(拜子龍灣|下龍灣|蘭哈灣|還劍湖|聖約瑟夫|手搖船|一日船|一日郵輪|日式郵輪|防空洞|大教堂|博物館|纜車站|昇龍皇城|寧平|三谷|碧洞古寺|太微廟|發豔|白齋|老城|稻浪|水洞|白樓|河粉|米線|粉捲|草本洗頭)/;
  function wordsOf(text) {
    var out = [];
    text.replace(/(Day \d|US\$|NT\$|約) (?=\S)/g, '$1\u00a0').split(KEEP).forEach(function (part, i) {
      if (i % 2) out.push(part);
      else if (part) Array.from(segmenter.segment(part), function (s) { out.push(s.segment); });
    });
    return out;
  }
  function phrase(root) {
    if (!segmenter) return;
    (root || document).querySelectorAll(PHRASE_TARGETS).forEach(function (el) {
      if (el.classList.contains('phrase')) return;
      el.classList.add('phrase');
      var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function (node) {
        var words = wordsOf(node.data);
        if (words.length < 2) return;
        var out = document.createDocumentFragment(), prev = '';
        words.forEach(function (w) {
          var glued = !prev || /^[\s，。、；：！？）」』】〉》・…—–～％%／/.,)]/.test(w) || /[（「『【〈《(\s]$/.test(prev) ||
            (/[\d.,]$/.test(prev) && /^[\u4e00-\u9fff]/.test(w)) || /^[\u2060★]/.test(w) || /[\u2060]$/.test(prev) || (/[–—～]$/.test(prev) && /^\d/.test(w)) || (/[A-Za-z0-9’'&.\-]$/.test(prev) && /^[A-Za-z0-9’'&.\-]/.test(w));
          if (!glued) out.appendChild(document.createElement('wbr'));
          out.appendChild(document.createTextNode(w));
          prev = w;
        });
        node.replaceWith(out);
      });
    });
  }

  function mapsUrl(addr) {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(addr);
  }

  /* 店家地圖用「原名＋地址」搜尋，才會直接落在那家店，不是路口 */
  function guideMapQuery(g) {
    return (g.mapName || stayNameOriginal(g) || g.name) + ', ' + g.addr;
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

  /* ---------- Modern Web Guidance：<dialog> 退場動畫與 Light-dismiss ---------- */
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS || !CSS.supports || !CSS.supports('transition-behavior', 'allow-discrete') || !document.body) {
      return false;
    }
    var probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return Boolean(window.CSS && CSS.supports && CSS.supports('overlay', 'auto') && canTransitionDisplay());
  }

  function openDialog(id) {
    var dlg = document.getElementById(id);
    if (!dlg) return;
    dlg.removeAttribute('data-closing');
    if (typeof dlg.showModal === 'function') {
      if (!dlg.open) dlg.showModal();
    } else {
      dlg.setAttribute('open', '');
    }
    requestAnimationFrame(function () {
      var carousel = dlg.querySelector('.picker-carousel');
      if (carousel) alignCarouselToSelected(carousel, false);
    });
  }

  function closeDialog(id) {
    var dlg = document.getElementById(id);
    if (!dlg || (!dlg.open && !dlg.hasAttribute('open'))) return;
    if (typeof dlg.close !== 'function') {
      dlg.removeAttribute('open');
      return;
    }
    if (!supportsTopLayerExit()) {
      dlg.setAttribute('data-closing', '');
      var animations = dlg.getAnimations ? dlg.getAnimations({ subtree: true }) : [];
      if (animations.length > 0) {
        Promise.race([
          Promise.allSettled(animations.map(function (a) { return a.finished; })),
          new Promise(function (r) { setTimeout(r, 380); })
        ]).then(function () {
          if (!dlg.hasAttribute('data-closing')) return;
          dlg.removeAttribute('data-closing');
          if (dlg.open) dlg.close();
        });
        return;
      }
      dlg.removeAttribute('data-closing');
    }
    dlg.close();
  }

  function closeAllModals() {
    ['stay-modal', 'halong-stay-modal', 'cruise-modal', 'hanoi-stay-modal', 'boat-modal', 'museum-modal', 'install-modal', 'photo-viewer'].forEach(closeDialog);
  }

  /* ---------- 做法 A：單列橫滑吸附輪播與定位膠囊控制器 ---------- */
  function buildPillsHtml(items, activeId, shortKey) {
    return items.map(function (it, idx) {
      var label = it[shortKey] || it.shortName || it.name;
      var isCurrent = it.id === activeId;
      return (
        '<button type="button" class="picker-pill" data-slide-idx="' + idx + '" aria-current="' + (isCurrent ? 'true' : 'false') + '">' +
          '<span class="pill-dot" aria-hidden="true"></span>' +
          '<span>' + escapeHtml(label) + '</span>' +
        '</button>'
      );
    }).join('');
  }

  function getNearestSlideIndex(track) {
    var slides = Array.prototype.slice.call(track.children);
    if (!slides.length) return 0;
    var trRect = track.getBoundingClientRect();
    var trackCenter = trRect.left + trRect.width / 2;
    var bestIdx = 0;
    var bestDist = Infinity;
    slides.forEach(function (slide, idx) {
      var sr = slide.getBoundingClientRect();
      var slideCenter = sr.left + sr.width / 2;
      var dist = Math.abs(slideCenter - trackCenter);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    return bestIdx;
  }

  function setPillCurrent(carousel, activeIdx) {
    var pills = carousel.querySelectorAll('.picker-pill');
    for (var i = 0; i < pills.length; i++) {
      pills[i].setAttribute('aria-current', i === activeIdx ? 'true' : 'false');
    }
  }

  function scrollTrackToSlide(track, idx, smooth) {
    var slide = track.children[idx];
    if (!slide) return;
    var trRect = track.getBoundingClientRect();
    var sr = slide.getBoundingClientRect();
    var targetLeft = track.scrollLeft + (sr.left - trRect.left) - (trRect.width - sr.width) / 2;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (typeof track.scrollTo === 'function') {
      track.scrollTo({ left: Math.max(0, targetLeft), behavior: (smooth && !reduce) ? 'smooth' : 'auto' });
    } else {
      track.scrollLeft = Math.max(0, targetLeft);
    }
  }

  function alignCarouselToSelected(carousel, smooth) {
    var track = carousel.querySelector('.picker-track');
    if (!track || track.scrollWidth <= track.clientWidth + 4) return;
    var slides = Array.prototype.slice.call(track.children);
    var selIdx = slides.findIndex(function (el) {
      return el.classList.contains('is-selected') || el.getAttribute('aria-pressed') === 'true';
    });
    if (selIdx < 0) selIdx = 0;
    setPillCurrent(carousel, selIdx);
    scrollTrackToSlide(track, selIdx, smooth);
  }

  function wirePickerCarousel(carousel) {
    if (!carousel) return;
    var key = carousel.getAttribute('data-carousel');
    if (carouselWired[key]) return;
    carouselWired[key] = true;

    var track = carousel.querySelector('.picker-track');
    var statusEl = carousel.querySelector('[role="status"]');
    if (!track) return;

    var rafPending = false;
    var settleTimer = null;
    var pendingIdx = null;
    var lastSettledIdx = -1;

    function announceSettled() {
      var idx = pendingIdx !== null ? pendingIdx : getNearestSlideIndex(track);
      pendingIdx = null;
      setPillCurrent(carousel, idx);
      if (statusEl && idx !== lastSettledIdx) {
        lastSettledIdx = idx;
        statusEl.textContent = '目前顯示第 ' + (idx + 1) + ' 項，共 ' + track.children.length + ' 項';
      }
    }

    carousel.addEventListener('click', function (e) {
      var pill = e.target.closest('.picker-pill');
      if (!pill) return;
      var idx = parseInt(pill.getAttribute('data-slide-idx'), 10);
      if (isNaN(idx)) return;
      pendingIdx = idx;
      setPillCurrent(carousel, idx);
      scrollTrackToSlide(track, idx, true);
    });

    track.addEventListener('scroll', function () {
      if (pendingIdx === null && !rafPending) {
        rafPending = true;
        requestAnimationFrame(function () {
          rafPending = false;
          setPillCurrent(carousel, getNearestSlideIndex(track));
        });
      }
      if (!('onscrollend' in window)) {
        if (settleTimer) clearTimeout(settleTimer);
        settleTimer = setTimeout(announceSettled, 140);
      }
    }, { passive: true });

    if ('onscrollend' in window) {
      track.addEventListener('scrollend', announceSettled, { passive: true });
    }
  }

  /* ---------- 天數膠囊列 ---------- */
  function scrollActiveDayTabIntoView(behavior) {
    var tablist = document.getElementById('day-tablist');
    var activeEl = document.getElementById('tab-day-' + state.activeDay);
    if (!tablist || !activeEl) return;
    var tlRect = tablist.getBoundingClientRect();
    var elRect = activeEl.getBoundingClientRect();
    var left = tablist.scrollLeft + (elRect.left - tlRect.left) - (tlRect.width - elRect.width) / 2;
    if (typeof tablist.scrollTo === 'function') {
      tablist.scrollTo({ left: Math.max(0, left), behavior: behavior || 'smooth' });
    } else {
      tablist.scrollLeft = Math.max(0, left);
    }
    setTimeout(updateTabsScrollButtons, 180);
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

  function jumpToDay(dayNum, how) {
    state.activeDay = dayNum;
    state.expandAllDays = false;
    var toggleBtn = document.getElementById('toggle-all-days');
    if (toggleBtn) toggleBtn.textContent = '展開完整九日';
    renderItinerary();
    var target = document.getElementById('itinerary');
    if (target) target.scrollIntoView({ behavior: how || 'smooth' });
    requestAnimationFrame(function () {
      scrollActiveDayTabIntoView(how ? 'auto' : 'smooth');
    });
  }

  /* ---------- 1. 四章節視覺卡與互動路線圖 ---------- */
  function getStopStayText(stop) {
    if (stop.id === 'ninhbinh') return stayNameZh(getNbStay()) + '（2 晚）';
    if (stop.id === 'halong') return stayNameZh(getHalongStay()) + ' ＋ ' + getCruiseCombo().name;
    return stop.stayLabel;
  }

  function renderChapterCards() {
    var box = document.getElementById('chapter-cards');
    if (!box) return;
    box.innerHTML = D.ROUTE_STOPS.map(function (stop) {
      var active = stop.id === state.selectedStop;
      var pickBtn = '';
      if (stop.id === 'ninhbinh') {
        pickBtn = '<button type="button" class="chapter-btn-pick" data-open-stay-modal="1">切換住宿 ⇄</button>';
      } else if (stop.id === 'halong') {
        pickBtn =
          '<button type="button" class="chapter-btn-pick" data-open-halong-stay-modal="1">換飯店 ⇄</button>' +
          '<button type="button" class="chapter-btn-pick" data-open-cruise-modal="1">換雙船 ⇄</button>';
      } else {
        var hId = stop.id === 'metropole' ? 'metropole' : 'lasiesta';
        pickBtn = '<button type="button" class="chapter-btn-pick" data-open-hanoi-modal="' + hId + '">看飯店</button>';
      }
      return (
        '<article class="chapter-card' + (active ? ' is-active' : '') + '" data-card="' + stop.id + '">' +
          '<div class="chapter-photo">' +
            '<img src="' + stop.photo + '" alt="' + escapeHtml(stop.photoAlt) + '" loading="lazy">' +
            '<span class="chapter-num">' + stop.num + '</span>' +
            '<span class="chapter-days">' + stop.days + '</span>' +
          '</div>' +
          '<span class="chapter-stamp">' + ART.icon(stop.art) + '</span>' +
          '<div class="chapter-body">' +
            '<h3 class="chapter-title">' + escapeHtml(stop.shortLabel) + '</h3>' +
            '<p class="chapter-stay">' + escapeHtml(getStopStayText(stop)) + '</p>' +
            '<p class="chapter-lead">' + escapeHtml(stop.highlight) + '</p>' +
            '<p class="chapter-drive">' + ART.icon('suv') + '<span>' + escapeHtml(stop.drive) + '</span></p>' +
            '<div class="chapter-actions">' +
              '<button type="button" class="chapter-btn-main" data-jump-day="' + stop.jumpDay + '">看行程</button>' +
              pickBtn +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');
    phrase(box);
  }

  /* 地圖上的站、路線與卡片一起亮；不重畫，左右滑卡片時才不會跳動 */
  function selectStop(id) {
    state.selectedStop = id;
    document.querySelectorAll('[data-stop-id]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-stop-id') === id)); });
    document.querySelectorAll('[data-leg]').forEach(function (l) { l.classList.toggle('is-active', l.getAttribute('data-leg') === id); });
    document.querySelectorAll('[data-card]').forEach(function (c) { c.classList.toggle('is-active', c.getAttribute('data-card') === id); });
  }

  function renderRouteMap() {
    var pinsBox = document.getElementById('route-pins');
    pinsBox.innerHTML = D.ROUTE_STOPS.map(function (stop, idx) {
      var pressed = stop.id === state.selectedStop;
      return (
        '<button type="button" class="map-pin" data-stop-id="' + stop.id + '" aria-pressed="' + pressed + '" ' +
        'style="left:' + stop.x + '%; top:' + stop.y + '%;">' +
        ART.icon(stop.art, 'map-pin-art') +
        '<span>' + (idx + 1) + '. ' + stop.shortLabel + '</span>' +
        '</button>'
      );
    }).join('');

    renderChapterCards();
    selectStop(state.selectedStop);
  }

  /* ---------- 2. 各挑選視窗渲染（統一做法 A 結構） ---------- */
  function renderStayModal() {
    var grid = document.getElementById('stay-modal-grid');
    var pills = document.getElementById('stay-modal-pills');
    if (!grid) return;
    if (pills) pills.innerHTML = buildPillsHtml(D.NINH_BINH_STAYS, state.selectedStay, 'shortName');

    grid.innerHTML = D.NINH_BINH_STAYS.map(function (s, idx) {
      var active = s.id === state.selectedStay;
      return (
        '<article class="picker-card picker-card-btn' + (active ? ' is-selected' : '') + '" ' +
          'data-pick-stay-modal="' + s.id + '" ' +
          'role="group" aria-roledescription="slide" aria-label="第 ' + (idx + 1) + ' 項，共 ' + D.NINH_BINH_STAYS.length + ' 項">' +
          stayVisual(s, 'picker-card-photo') +
          '<div>' +
            '<span class="picker-badge">' + escapeHtml(s.tagLabel || s.style) + '</span>' +
            stayTitleHtml(s) +
            '<div class="picker-meta">' + escapeHtml(s.distance) + '</div>' +
            '<p class="picker-summary">' + escapeHtml(s.summary) + '</p>' +
            '<ul class="stay-features">' +
              s.features.map(function (f) { return '<li>' + ICONS.check + '<span>' + escapeHtml(f) + '</span></li>'; }).join('') +
            '</ul>' +
          '</div>' +
          '<div class="picker-foot">' +
            '<span class="stay-price tabular">' + escapeHtml(s.priceRangeTwd) + '</span>' +
            '<button type="button" class="stay-selected-label" aria-pressed="' + active + '">' + (active ? ICONS.check + '已選用' : '選擇這間住宿') + '</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');
    wirePickerCarousel(grid.closest('.picker-carousel'));
    phrase(document.getElementById('stay-modal'));
  }

  function renderHalongStayModal() {
    var grid = document.getElementById('halong-stay-modal-grid');
    var pills = document.getElementById('halong-stay-modal-pills');
    if (!grid) return;
    if (pills) pills.innerHTML = buildPillsHtml(D.HALONG_STAYS, state.selectedHalongStay, 'shortName');

    grid.innerHTML = D.HALONG_STAYS.map(function (h, idx) {
      var active = h.id === state.selectedHalongStay;
      return (
        '<article class="picker-card picker-card-btn' + (active ? ' is-selected' : '') + '" ' +
          'data-pick-halong-stay="' + h.id + '" ' +
          'role="group" aria-roledescription="slide" aria-label="第 ' + (idx + 1) + ' 項，共 ' + D.HALONG_STAYS.length + ' 項">' +
          stayVisual(h, 'picker-card-photo') +
          '<div>' +
            '<span class="picker-badge">' + escapeHtml(h.tagLabel) + '</span>' +
            stayTitleHtml(h) +
            '<div class="picker-meta">' + escapeHtml(h.distance) + '</div>' +
            '<p class="picker-summary">' + escapeHtml(h.summary) + '</p>' +
            '<ul class="stay-features">' +
              h.features.map(function (f) { return '<li>' + ICONS.check + '<span>' + escapeHtml(f) + '</span></li>'; }).join('') +
            '</ul>' +
          '</div>' +
          '<div class="picker-foot">' +
            '<span class="stay-price tabular">' + escapeHtml(h.priceRangeTwd) + '</span>' +
            '<button type="button" class="stay-selected-label" aria-pressed="' + active + '">' + (active ? ICONS.check + '已選用' : '選擇這間飯店') + '</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');
    wirePickerCarousel(grid.closest('.picker-carousel'));
    phrase(document.getElementById('halong-stay-modal'));
  }

  function renderCruiseModal() {
    var box = document.getElementById('cruise-cards');
    var pills = document.getElementById('cruise-modal-pills');
    if (!box) return;
    if (pills) pills.innerHTML = buildPillsHtml(D.HALONG_CRUISE_COMBOS, state.selectedCruiseCombo, 'name');

    box.innerHTML = D.HALONG_CRUISE_COMBOS.map(function (c, idx) {
      var active = c.id === state.selectedCruiseCombo;
      var twdLow = Math.round((c.priceLowUsd * D.FX_USD) / 100) * 100;
      var twdHigh = Math.round((c.priceHighUsd * D.FX_USD) / 100) * 100;
      return (
        '<button type="button" class="picker-card picker-card-btn' + (active ? ' is-selected' : '') + '" ' +
          'data-cruise-combo-id="' + c.id + '" aria-pressed="' + active + '" ' +
          'role="group" aria-roledescription="slide" aria-label="第 ' + (idx + 1) + ' 項，共 ' + D.HALONG_CRUISE_COMBOS.length + ' 項">' +
          '<div>' +
            '<span class="picker-badge">' + escapeHtml(c.tagLabel) + '</span>' +
            '<h3>' + escapeHtml(c.name) + '</h3>' +
            '<div class="picker-meta">' + escapeHtml(c.bay) + '・' + escapeHtml(c.cabins) + '</div>' +
            '<p class="picker-summary">' + escapeHtml(c.summary) + '</p>' +
          '</div>' +
          '<div class="picker-foot">' +
            '<div>' +
              '<div class="stay-price tabular">兩趟合計 US$ ' + c.priceLowUsd + '–' + c.priceHighUsd + '／人</div>' +
              '<div class="stay-price-sub tabular">約 NT$ ' + twdLow.toLocaleString('zh-TW') + '–' + twdHigh.toLocaleString('zh-TW') + '</div>' +
            '</div>' +
            '<span class="stay-selected-label">' + (active ? ICONS.check + '已選用' : '選擇這個組合') + '</span>' +
          '</div>' +
        '</button>'
      );
    }).join('');
    wirePickerCarousel(box.closest('.picker-carousel'));

    var sel = getCruiseCombo();
    document.getElementById('cruise-detail-copy').innerHTML =
      '<div class="picker-meta">' + escapeHtml(sel.crowdNote) + '</div>' +
      '<h3 class="sub-heading">' + escapeHtml(sel.name) + '</h3>' +
      '<ul class="feature-list">' +
        sel.highlights.map(function (h) { return '<li>' + ICONS.check + '<span>' + escapeHtml(h) + '</span></li>'; }).join('') +
      '</ul>' +
      '<p class="cruise-tip-note">預訂提醒：' + escapeHtml(sel.tip) + '</p>';

    renderCruiseRadar();
    phrase(document.getElementById('cruise-modal'));
  }

  function renderCruiseRadar() {
    var ctx = document.getElementById('cruise-radar');
    if (!ctx || typeof Chart === 'undefined') return;
    var dlg = document.getElementById('cruise-modal');
    if (dlg && !dlg.open) return;
    if (charts.radar) charts.radar.destroy();

    var datasets = D.HALONG_CRUISE_COMBOS.map(function (c) {
      var isSel = c.id === state.selectedCruiseCombo;
      return {
        label: c.name,
        data: c.scores,
        fill: isSel,
        backgroundColor: isSel ? 'rgba(184, 125, 43, 0.22)' : 'rgba(31, 92, 83, 0.04)',
        borderColor: isSel ? '#B87D2B' : 'rgba(31, 92, 83, 0.42)',
        borderWidth: isSel ? 2.6 : 1.5,
        pointRadius: isSel ? 4 : 2.5,
        pointBackgroundColor: isSel ? '#B87D2B' : 'rgba(31, 92, 83, 0.5)'
      };
    });

    charts.radar = new Chart(ctx, {
      type: 'radar',
      data: {
        labels: ['海景清澈度', '洞窟壯觀度', '非觀光感', '獨木舟深度', '靜謐私密'],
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
          tooltip: { backgroundColor: '#122E2A', padding: 10 }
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
    var pills = document.getElementById('hanoi-stay-modal-pills');
    if (!grid) return;
    if (pills) pills.innerHTML = buildPillsHtml(D.HANOI_STAYS, focusId || 'lasiesta', 'shortName');

    grid.innerHTML = D.HANOI_STAYS.map(function (s, idx) {
      var isFocus = s.id === focusId;
      var photoHtml = stayVisual(s, 'picker-card-photo');
      return (
        '<article class="picker-card' + (isFocus ? ' is-selected' : '') + '" role="group" aria-roledescription="slide" aria-label="第 ' + (idx + 1) + ' 項，共 ' + D.HANOI_STAYS.length + ' 項">' +
          photoHtml +
          '<div>' +
            '<span class="picker-badge">' + escapeHtml(s.stayDays) + '</span>' +
            stayTitleHtml(s) +
            '<div class="picker-meta">' + escapeHtml(s.distance) + '</div>' +
            '<p class="picker-summary">' + escapeHtml(s.summary) + '</p>' +
            '<ul class="stay-features">' +
              s.features.map(function (f) { return '<li>' + ICONS.check + '<span>' + escapeHtml(f) + '</span></li>'; }).join('') +
            '</ul>' +
          '</div>' +
          '<div class="picker-foot">' +
            '<span class="stay-price tabular">' + escapeHtml(s.priceRangeTwd) + '</span>' +
          '</div>' +
        '</article>'
      );
    }).join('');
    wirePickerCarousel(grid.closest('.picker-carousel'));
    phrase(document.getElementById('hanoi-stay-modal'));
  }

  function renderBoatModal() {
    var grid = document.getElementById('boat-modal-grid');
    var pills = document.getElementById('boat-modal-pills');
    if (!grid) return;
    if (pills) pills.innerHTML = buildPillsHtml(D.DAY2_BOATS, state.selectedBoat, 'shortName');

    grid.innerHTML = D.DAY2_BOATS.map(function (b, idx) {
      var active = b.id === state.selectedBoat;
      var photoHtml = stayVisual(b, 'picker-card-photo');
      return (
        '<button type="button" class="picker-card picker-card-btn' + (active ? ' is-selected' : '') + '" ' +
          'data-pick-boat-modal="' + b.id + '" aria-pressed="' + active + '" ' +
          'role="group" aria-roledescription="slide" aria-label="第 ' + (idx + 1) + ' 項，共 ' + D.DAY2_BOATS.length + ' 項">' +
          photoHtml +
          '<div>' +
            '<span class="picker-badge">' + escapeHtml(b.style) + '</span>' +
            '<h3>' + escapeHtml(b.name) + '</h3>' +
            '<div class="picker-meta">' + escapeHtml(b.duration) + '・' + escapeHtml(b.routeLeg || getNbStay().pierLeg) + '</div>' +
            '<p class="picker-summary">' + escapeHtml(b.summary) + '</p>' +
            '<ul class="stay-features">' +
              b.features.map(function (f) { return '<li>' + ICONS.check + '<span>' + escapeHtml(f) + '</span></li>'; }).join('') +
            '</ul>' +
          '</div>' +
          '<div class="picker-foot">' +
            '<span class="stay-price tabular">' + escapeHtml(b.cost) + '</span>' +
            '<span class="stay-selected-label">' + (active ? ICONS.check + '已選用' : '選擇這條遊船') + '</span>' +
          '</div>' +
        '</button>'
      );
    }).join('');
    wirePickerCarousel(grid.closest('.picker-carousel'));
    phrase(document.getElementById('boat-modal'));
  }

  function renderMuseumModal() {
    var grid = document.getElementById('museum-modal-grid');
    var pills = document.getElementById('museum-modal-pills');
    if (!grid) return;
    if (pills) pills.innerHTML = buildPillsHtml(D.DAY7_MUSEUMS, state.selectedMuseum, 'shortName');

    grid.innerHTML = D.DAY7_MUSEUMS.map(function (m, idx) {
      var active = m.id === state.selectedMuseum;
      return (
        '<button type="button" class="picker-card picker-card-btn' + (active ? ' is-selected' : '') + '" ' +
          'data-pick-museum-modal="' + m.id + '" aria-pressed="' + active + '" ' +
          'role="group" aria-roledescription="slide" aria-label="第 ' + (idx + 1) + ' 項，共 ' + D.DAY7_MUSEUMS.length + ' 項">' +
          stayVisual(m, 'picker-card-photo') +
          '<div>' +
            '<span class="picker-badge">' + escapeHtml(m.style) + '</span>' +
            '<h3>' + escapeHtml(m.name) + '</h3>' +
            '<div class="picker-meta">' + escapeHtml(m.duration) + '・' + escapeHtml(m.hours) + '</div>' +
            '<p class="picker-summary">' + escapeHtml(m.summary) + '</p>' +
            '<ul class="stay-features">' +
              m.features.map(function (f) { return '<li>' + ICONS.check + '<span>' + escapeHtml(f) + '</span></li>'; }).join('') +
            '</ul>' +
          '</div>' +
          '<div class="picker-foot">' +
            '<span class="stay-price tabular">' + escapeHtml(m.cost) + '</span>' +
            '<span class="stay-selected-label">' + (active ? ICONS.check + '已選用' : '選擇這間博物館') + '</span>' +
          '</div>' +
        '</button>'
      );
    }).join('');
    wirePickerCarousel(grid.closest('.picker-carousel'));
    phrase(document.getElementById('museum-modal'));
  }

  /* ---------- 3. 逐日雜誌跨頁＋顯眼決策卡＋Z 字圖文 ---------- */
  function resolveRouteNodes(d, boat, museum) {
    return (d.routeNodes || []).map(function (n) {
      var label = n.label;
      var sub = n.sub;
      var leg = n.leg;
      if (boat) {
        if (label === '__DAY2_BOAT_LABEL__') label = boat.routeLabel;
        if (sub === '__DAY2_BOAT_SUB__') sub = boat.routeSub;
        if (leg === '__DAY2_BOAT_LEG__') leg = boat.routeLeg || getNbStay().pierLeg;
        if (sub === '__DAY2_REST_SUB__') sub = boat.restSub;
      }
      if (label === '__DAY7_MUSEUM__' && museum) label = museum.shortName;
      if (leg === '__DAY7_LUNCH_LEG__' && museum) leg = museum.lunchLeg;
      return { label: label, sub: sub, leg: leg };
    });
  }

  function buildRouteStripHtml(nodes) {
    if (!nodes || !nodes.length) return '';
    return (
      '<div class="day-route-strip" aria-label="當日移動順序">' +
        '<div class="route-flow">' +
          nodes.map(function (n, idx) {
            var isLast = idx === nodes.length - 1;
            var arrow = isLast ? '' : (
              '<div class="route-arrow" aria-hidden="true">' +
                '<span>' + escapeHtml(n.leg || '→') + '</span>' +
                '<svg width="20" height="12" viewBox="0 0 24 12" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 6h20"/><path d="m17 2 4 4-4 4"/></svg>' +
              '</div>'
            );
            return (
              '<div class="route-node' + (isLast ? ' is-last' : '') + '">' +
                '<span class="route-step-num">' + (idx + 1) + '</span>' +
                '<div>' +
                  '<div class="route-node-label">' + escapeHtml(n.label) + '</div>' +
                  '<div class="route-node-sub">' + escapeHtml(n.sub) + '</div>' +
                '</div>' +
              '</div>' + arrow
            );
          }).join('') +
        '</div>' +
      '</div>'
    );
  }

  function buildResolvedItinerary() {
    var hlStay = getHalongStay();
    var combo = getCruiseCombo();
    var nbStay = getNbStay();
    var boat = getBoat();
    var museum = getMuseum();

    return D.BASE_ITINERARY.map(function (d) {
      var stay = d.stay;
      var short = d.short;
      var title = d.title;
      var items = d.items.slice();
      var routeNodes = d.routeNodes || [];

      if (d.day === 1) {
        stay = nbStay.name;
      } else if (d.day === 2) {
        stay = nbStay.name;
        title = boat.dayTitle;
      } else if (d.day === 3) {
        stay = hlStay.name;
      } else if (d.day === 4) {
        stay = hlStay.name;
        short = combo.id === 'twin-secret' ? '蘭哈灣船' : '下龍核心船';
        title = combo.day4Subtitle;
        routeNodes = combo.day4RouteNodes;
        items = combo.day4Items;
      } else if (d.day === 5) {
        short = '拜子龍灣';
        title = combo.day5Subtitle;
        routeNodes = combo.day5RouteNodes;
        items = combo.day5Items;
      }

      var resolvedItems = items.map(function (it) {
        if (it.isBoat) {
          return {
            time: boat.itemTime,
            kind: it.kind,
            art: 'sampan',
            isBoat: true,
            photo: boat.photo ? { src: boat.photo, alt: boat.photoAlt || boat.shortName, caption: boat.photoCaption || boat.shortName } : null,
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
            art: 'museum',
            isMuseum: true,
            photo: museum.photo ? { src: museum.photo, alt: museum.photoAlt || museum.shortName, caption: museum.shortName } : null,
            editorial: true,
            title: '深度博物館：' + museum.name,
            desc: museum.summary,
            cost: museum.cost,
            address: museum.address
          };
        }
        var addr = it.address;
        if (addr === '__NB_ADDR__') addr = stayMapQuery(nbStay);
        if (addr === '__HL_ADDR__') addr = stayMapQuery(hlStay);
        return {
          time: it.time === '__DAY2_REST_TIME__' ? boat.restTime : it.time,
          kind: it.kind,
          art: it.art,
          isNbStay: it.isNbStay,
          isHalongStay: it.isHalongStay,
          isCruise: it.isCruise,
          isHanoiStay: it.isHanoiStay,
          editorial: it.editorial,
          photo: it.photo || null,
          title: it.title,
          desc: it.desc,
          cost: it.cost,
          address: addr
        };
      });

      return {
        day: d.day,
        art: d.art,
        short: short,
        title: title,
        stay: stay,
        note: d.note,
        photo: d.photo,
        routeNodes: resolveRouteNodes({ routeNodes: routeNodes }, boat, museum),
        items: resolvedItems
      };
    });
  }

  function getDynamicNote(dayNum, baseNote) {
    var m = getDayMeta(dayNum);
    if (dayNum === 2 && m.dow === 0) {
      return { warn: true, text: '週日提醒：發豔大教堂有彌撒時可能無法入內，請住宿先確認當日開放時間，並穿著遮肩及膝衣物。' };
    }
    if (dayNum === 6 && m.dow === 1) {
      return { warn: true, text: '公休提醒：昇龍皇城於週一休館，請與其他天對調。' };
    }
    if (dayNum === 8 && m.dow === 1) {
      return { warn: true, text: '公休提醒：西湖永續品牌 Kilomet109 於週一公休，可調整順序或改訪其他工藝據點。' };
    }
    if (dayNum === 9 && (m.dow === 1 || m.dow === 4 || m.dow === 6)) {
      return { warn: true, text: '班機提醒：' + m.weekday + ' JX716 為 11:40 上午班機，改選週日或週三返台即享 15:40 午後班機。' };
    }
    return { warn: false, text: baseNote || '' };
  }

  function buildDecisionBanners(dayNum) {
    var nbStay = getNbStay();
    var hlStay = getHalongStay();
    var combo = getCruiseCombo();
    var boat = getBoat();
    var museum = getMuseum();
    var cards = [];

    if (dayNum === 1 || dayNum === 2) {
      cards.push({
        eyebrow: '今晚下榻（2 晚）',
        visual: stayVisual(nbStay, 'decision-thumb'),
        title: stayNameZh(nbStay),
        contact: stayContactHtml(nbStay),
        meta: nbStay.priceRangeTwd,
        btn: '<button type="button" class="btn-decision no-print" data-open-stay-modal="1">' + ICONS.swap + '<span>切換住宿（3 選 1）</span></button>'
      });
    }
    if (dayNum === 2) {
      cards.push({
        eyebrow: '本日晨光遊船',
        visual: ART.icon('sampan', 'decision-art'),
        title: boat.shortName,
        meta: boat.itemTime + '・' + boat.style,
        btn: '<button type="button" class="btn-decision-outline no-print" data-open-boat-modal="1">' + ICONS.swap + '<span>切換遊船（2 選 1）</span></button>'
      });
    }
    if (dayNum === 3 || dayNum === 4) {
      cards.push({
        eyebrow: '下龍灣岸邊連住（2 晚）',
        visual: stayVisual(hlStay, 'decision-thumb'),
        title: stayNameZh(hlStay),
        contact: stayContactHtml(hlStay),
        meta: hlStay.priceRangeTwd + '・' + hlStay.tagLabel,
        btn: '<button type="button" class="btn-decision no-print" data-open-halong-stay-modal="1">' + ICONS.swap + '<span>切換飯店（3 選 1）</span></button>'
      });
    }
    if (dayNum === 4 || dayNum === 5) {
      var ship = dayNum === 4 ? combo.day4Ship : combo.day5Ship;
      cards.push({
        eyebrow: 'Day ' + dayNum + ' 一日郵輪',
        visual: ART.icon('junk', 'decision-art'),
        title: ship.short,
        meta: ship.time + '・' + ship.capacity + '・' + ship.price,
        btn: '<button type="button" class="btn-decision-outline no-print" data-open-cruise-modal="1">' + ICONS.swap + '<span>切換雙船組合</span></button>'
      });
    }
    if (dayNum === 5 || dayNum === 6) {
      cards.push({
        eyebrow: '今晚下榻（2 晚）',
        visual: stayVisual(D.HANOI_STAYS[0], 'decision-thumb'),
        title: stayNameZh(D.HANOI_STAYS[0]),
        contact: stayContactHtml(D.HANOI_STAYS[0]),
        meta: '河內老城區 4 星・步行至還劍湖與大教堂',
        btn: '<button type="button" class="btn-decision-outline no-print" data-open-hanoi-modal="lasiesta">查看飯店詳情</button>'
      });
    }
    if (dayNum === 7 || dayNum === 8) {
      cards.push({
        eyebrow: '今晚下榻（2 晚）',
        visual: stayVisual(D.HANOI_STAYS[1], 'decision-thumb'),
        title: stayNameZh(D.HANOI_STAYS[1]),
        contact: stayContactHtml(D.HANOI_STAYS[1]),
        meta: '法國區百年傳奇 5 星・含住客專屬防空洞導覽',
        btn: '<button type="button" class="btn-decision-outline no-print" data-open-hanoi-modal="metropole">查看飯店詳情</button>'
      });
    }
    if (dayNum === 7) {
      cards.push({
        eyebrow: '本日深度博物館',
        visual: ART.icon('museum', 'decision-art'),
        title: museum.shortName,
        meta: museum.hours + '・' + museum.cost,
        btn: '<button type="button" class="btn-decision no-print" data-open-museum-modal="1">' + ICONS.swap + '<span>切換博物館（2 選 1）</span></button>'
      });
    }

    if (!cards.length) return '';
    return (
      '<div class="decision-grid">' +
        cards.map(function (c) {
          return (
            '<div class="decision-banner">' +
              c.visual +
              '<div class="decision-info">' +
                '<div class="decision-eyebrow">' + c.eyebrow + '</div>' +
                '<p class="decision-title">' + escapeHtml(c.title) + '</p>' +
                (c.contact || '') +
                '<p class="decision-meta tabular">' + escapeHtml(c.meta) + '</p>' +
              '</div>' +
              c.btn +
            '</div>'
          );
        }).join('') +
      '</div>'
    );
  }

  function renderItemActions(it) {
    var safeAddr = escapeHtml(it.address);
    var extra = '';
    if (it.isBoat) extra = '<button type="button" class="chapter-btn-pick" data-open-boat-modal="1">切換遊船 ⇄</button>';
    if (it.isMuseum) extra = '<button type="button" class="chapter-btn-pick" data-open-museum-modal="1">切換博物館 ⇄</button>';
    if (it.isCruise) extra = '<button type="button" class="chapter-btn-pick" data-open-cruise-modal="1">比較雙船組合 ⇄</button>';
    if (it.isHalongStay) extra = '<button type="button" class="chapter-btn-pick" data-open-halong-stay-modal="1">切換岸邊飯店 ⇄</button>';
    if (it.isNbStay) extra = '<button type="button" class="chapter-btn-pick" data-open-stay-modal="1">切換寧平住宿 ⇄</button>';

    return (
      '<span class="timeline-actions no-print">' +
        extra +
        '<button type="button" class="link-action copy-btn" data-addr="' + safeAddr + '">' + ICONS.copy + '<span>複製地址</span></button>' +
        '<a class="link-action" href="' + mapsUrl(it.address) + '" target="_blank" rel="noopener noreferrer">' + ICONS.pin + '<span>地圖</span></a>' +
      '</span>'
    );
  }

  /* 底色跟著旅程走：稻田的金 → 海灣的青 → 老城的暖紅 */
  var DAY_BG = ['#F7EDD0', '#F3EED6', '#E7EFE4', '#DDECE8', '#DFEAEC', '#F3EADB', '#F6E6D8', '#F7E0D5', '#F3E8E1'];

  /* 每日封面的水墨長卷（試作，前三天）：網址加 ?scroll=1 才會出現。
     三天是同一張畫，換到隔壁那天時畫面橫移過去；跳著看就直接淡入。 */
  /* 第 6 天走過還劍湖，行程末尾天色轉暗、燈逐盞亮起 */
  var NIGHT = (function () {
    var pic = function (cls, name, alt) {
      return '<picture' + (cls ? ' class="' + cls + '"' : '') + '>' +
        '<source media="(max-aspect-ratio: 4/5)" srcset="art/' + name + '-tall.webp?v=20261224c" width="900" height="1944">' +
        '<img src="art/' + name + '-wide.webp?v=20261224c" alt="' + alt + '" width="2000" height="1250" loading="lazy" decoding="async">' +
      '</picture>';
    };
    return '<figure class="day-night vista"><div class="vista-sheet">' +
      pic('', 'lake', '水墨：入夜的還劍湖，朱紅棲旭橋與湖心龜塔') +
      '<div class="peak-dusk"></div>' +
      pic('peak-lights', 'lake-lights', '') +
      '<p class="peak-word">夜色</p>' +
    '</div></figure>';
  })();

  var SCROLL_DAYS = /[?&]scroll=1/.test(location.search) ? 3 : 0;
  var scrollAt = 0;

  function turnDay(day, change) {
    if (!state.expandAllDays && state.activeDay <= SCROLL_DAYS && day <= SCROLL_DAYS) change(); else LIVE.wash(change);
  }

  function coverHtml(d) {
    if (d.day > SCROLL_DAYS) return '<div class="day-spread"><img src="' + d.photo.src + '" alt="' + escapeHtml(d.photo.alt) + '" loading="lazy">';
    var from = !state.expandAllDays && Math.abs(scrollAt - d.day) === 1 ? scrollAt : d.day;
    return '<div class="day-spread is-scroll' + (from === d.day && scrollAt !== d.day ? ' is-fade' : '') + '">' +
      '<img class="scroll-strip" src="art/scroll-1.webp?v=20261224c" alt="" style="--d:' + from + '" data-day-at="' + d.day + '">';
  }

  function panScroll() {
    document.querySelectorAll('.scroll-strip').forEach(function (el) {
      el.getBoundingClientRect();
      el.style.setProperty('--d', el.getAttribute('data-day-at'));
    });
    scrollAt = state.expandAllDays ? 0 : state.activeDay;
  }

  function renderItinerary() {
    document.getElementById('itinerary').style.setProperty('--day-bg', state.expandAllDays ? DAY_BG[0] : DAY_BG[state.activeDay - 1]);
    document.getElementById('itinerary-panels').classList.toggle('is-all', state.expandAllDays);
    var list = buildResolvedItinerary();
    var tablist = document.getElementById('day-tablist');
    var prevScrollLeft = tablist.scrollLeft;
    tablist.innerHTML = list.map(function (d) {
      var m = getDayMeta(d.day);
      var selected = !state.expandAllDays && state.activeDay === d.day;
      return (
        '<button type="button" role="tab" class="day-tab tabular" id="tab-day-' + d.day + '" ' +
          'data-day="' + d.day + '" aria-selected="' + selected + '" tabindex="' + (selected ? '0' : '-1') + '">' +
          ART.icon(d.art, 'day-tab-art') +
          '<span class="day-tab-text">' +
            '<span class="day-tab-main">D' + d.day + ' ' + escapeHtml(d.short) + '</span>' +
            '<span class="day-tab-sub">' + m.md + ' ' + m.weekday + '</span>' +
          '</span>' +
        '</button>'
      );
    }).join('');
    tablist.scrollLeft = prevScrollLeft;

    var visible = state.expandAllDays ? list : list.filter(function (d) { return d.day === state.activeDay; });
    var box = document.getElementById('itinerary-panels');

    box.innerHTML = visible.map(function (d) {
      var m = getDayMeta(d.day);
      var noteObj = getDynamicNote(d.day, d.note);
      var storyIdx = 0;

      var flowHtml = d.items.map(function (it, itemIdx) {
        var media = '';
        if (it.photo) {
          media =
            '<figure class="story-media">' +
              '<button type="button" class="story-zoom" data-zoom-src="' + it.photo.src + '" data-zoom-caption="' + escapeHtml(it.photo.caption) + '" aria-label="放大照片：' + escapeHtml(it.photo.caption) + '">' +
                '<img src="' + it.photo.src + '" alt="' + escapeHtml(it.photo.alt) + '" loading="lazy">' +
              '</button>' +
              '<figcaption>' + escapeHtml(it.photo.caption) + '</figcaption>' +
            '</figure>';
          storyIdx += 1;
        }
        var cls = 'tl-item' + (media ? ' has-photo' + (storyIdx % 2 === 0 ? ' is-flip' : '') : it.editorial ? ' is-feature' : '');
        return (
          '<li class="' + cls + '" data-item="' + d.day + '-' + itemIdx + '">' +
            '<div class="tl-time tabular">' + escapeHtml(it.time) + '</div>' +
            '<div class="tl-node">' + ART.icon(it.art) + '</div>' +
            '<div class="tl-card">' +
              media +
              '<div class="tl-copy">' +
                '<h4 class="tl-title">' + escapeHtml(it.title) + '</h4>' +
                '<p class="tl-desc">' + escapeHtml(it.desc) + '</p>' +
                '<div class="timeline-foot">' +
                  '<span class="tl-cost">' + escapeHtml(it.cost) + '</span>' +
                  renderItemActions(it) +
                '</div>' +
              '</div>' +
            '</div>' +
          '</li>'
        );
      }).join('');

      var pager = state.expandAllDays ? '' : (
        '<div class="day-pager no-print">' +
          (d.day > 1 ? '<button type="button" class="btn-subtle" data-jump-day="' + (d.day - 1) + '">← 上一天（D' + (d.day - 1) + '）</button>' : '<span></span>') +
          (d.day < 9 ? '<button type="button" class="btn-accent" data-jump-day="' + (d.day + 1) + '">下一天（D' + (d.day + 1) + '） ' + ICONS.arrow + '</button>' : '<span class="day-end-badge">圓滿返台</span>') +
        '</div>'
      );

      var dayPad = d.day < 10 ? '0' + d.day : String(d.day);
      return (
        '<article class="day-card" role="tabpanel" aria-labelledby="tab-day-' + d.day + '" style="--day-bg:' + DAY_BG[d.day - 1] + '">' +
          coverHtml(d) +
            '<span class="day-stamp">' + ART.icon(d.art) + '</span>' +
            '<div class="day-spread-overlay">' +
              '<div class="day-spread-kicker">' +
                '<span class="day-big-num">DAY ' + dayPad + '</span>' +
                '<span class="day-date-pill tabular">' + m.md + '（' + m.weekday + '）</span>' +
              '</div>' +
              '<h3 class="day-title">' + escapeHtml(d.title.replace(/(\d)–(\d)/g, '$1\u2060–\u2060$2').replace(/(\d)★/g, '$1\u2060★')) + '</h3>' +
            '</div>' +
          '</div>' +
          buildDecisionBanners(d.day) +
          buildRouteStripHtml(d.routeNodes) +
          (noteObj.text ? '<p class="day-note' + (noteObj.warn ? ' is-warn' : '') + '">' + escapeHtml(noteObj.text) + '</p>' : '') +
          '<ol class="itinerary-flow">' + flowHtml + '</ol>' +
          (d.day === 6 ? NIGHT : '') +
          pager +
        '</article>'
      );
    }).join('');

    phrase(box);
    panScroll();
    updateTabsScrollButtons();
    LIVE.scan();
    renderToday(list);
  }

  /* ---------- 旅途中：首頁換成今天的下一站 ----------
     一律用越南時間，手機還沒換時區也不會錯。
     出發前想先看效果，網址加 ?now=2027-05-24T13:20（越南時間）。 */
  var fakeNow = location.search.match(/[?&]now=(\d{4})-(\d\d)-(\d\d)T(\d\d):?(\d\d)/);
  var openedAt = Date.now();
  var lastToday = '';

  function vietnamNow() {
    var ms = fakeNow ? Date.UTC(+fakeNow[1], fakeNow[2] - 1, +fakeNow[3], +fakeNow[4], +fakeNow[5]) + Date.now() - openedAt : Date.now() + 7 * 3600000;
    var d = new Date(ms);
    var s = parseDate(state.startDate);
    var day = Math.round((Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - Date.UTC(s.getFullYear(), s.getMonth(), s.getDate())) / 86400000) + 1;
    return { day: day, min: d.getUTCHours() * 60 + d.getUTCMinutes() };
  }

  function minutesOf(time) {
    return (time.match(/\d\d:\d\d/g) || []).map(function (t) { return t.slice(0, 2) * 60 + +t.slice(3); });
  }

  /* 回傳現在或接下來要做的那一項；今天都結束了就給明天第一項，全程結束回傳 null */
  function findStop(list, now) {
    if (now.day < 1 || now.day > 9) return null;
    var items = list[now.day - 1].items;
    for (var i = 0; i < items.length; i++) {
      var t = minutesOf(items[i].time);
      if (!t.length) continue;
      var next = items[i + 1] ? minutesOf(items[i + 1].time)[0] : Infinity;
      var end = t.length > 1 ? t[t.length - 1] : Math.min(next, t[0] + 90);
      if (now.min < end) return { day: now.day, idx: i, label: now.min >= t[0] ? '現在' : '接下來' };
    }
    return now.day < 9 ? { day: now.day + 1, idx: 0, label: '明天' } : null;
  }

  function stayOfDay(day) {
    if (day <= 2) return getNbStay();
    if (day <= 4) return getHalongStay();
    if (day <= 8) return D.HANOI_STAYS[day <= 6 ? 0 : 1];
    return null;
  }

  function renderToday(list) {
    var now = vietnamNow();
    var at = findStop(list, now);
    var onTrip = Boolean(at);
    document.body.classList.toggle('is-on-trip', onTrip);
    document.querySelectorAll('.tl-item.is-now').forEach(function (el) { el.classList.remove('is-now'); });
    if (!onTrip) return;

    var li = document.querySelector('[data-item="' + at.day + '-' + at.idx + '"]');
    if (li && at.label !== '明天') li.classList.add('is-now');
    document.querySelectorAll('.day-tab').forEach(function (t) {
      if (+t.getAttribute('data-day') === now.day) t.setAttribute('aria-current', 'date'); else t.removeAttribute('aria-current');
    });

    var it = list[at.day - 1].items[at.idx];
    var after = list[at.day - 1].items.slice(at.idx + 1, at.idx + 3);
    var m = getDayMeta(now.day);
    var stay = stayOfDay(now.day);
    var html =
      '<p class="today-day"><span class="today-num">DAY 0' + now.day + '</span><span class="tabular">' + m.md + ' ' + m.weekday + '</span></p>' +
      '<p class="today-when tabular"><span class="today-label">' + at.label + '</span>' + escapeHtml(it.time) + '</p>' +
      '<h1 class="today-title">' + escapeHtml(it.title) + '</h1>' +
      '<div class="hero-actions">' +
        '<a class="btn-primary" href="' + mapsUrl(it.address) + '" target="_blank" rel="noopener noreferrer">' + ICONS.pin + '<span>地圖</span></a>' +
        '<button type="button" class="btn-hero-ghost" data-jump-day="' + at.day + '">' + (at.label === '明天' ? '明天' : '今天') + '全部行程</button>' +
      '</div>' +
      (after.length ? '<ol class="today-next">' + after.map(function (x) {
        return '<li><time class="tabular">' + escapeHtml(x.time.slice(0, 5)) + '</time><span>' + escapeHtml(x.title) + '</span></li>';
      }).join('') + '</ol>' : '') +
      (stay ? '<div class="today-stay"><p>今晚住<strong>' + escapeHtml(stayNameZh(stay)) + '</strong></p>' +
        '<a href="tel:' + stay.phone.replace(/\s/g, '') + '" aria-label="撥打' + escapeHtml(stayNameZh(stay)) + '電話">電話</a>' +
        '<a href="' + mapsUrl(stayMapQuery(stay)) + '" target="_blank" rel="noopener noreferrer" aria-label="在地圖開啟' + escapeHtml(stayNameZh(stay)) + '">地圖</a></div>' : '');
    if (html === lastToday) return;
    lastToday = html;
    var box = document.querySelector('.hero-content');
    box.innerHTML = html;
    phrase(box);
    var photo = document.querySelector('.hero-media');
    var p = list[now.day - 1].photo;
    if (!photo) {
      document.querySelector('.hero').insertAdjacentHTML('afterbegin', '<img class="hero-media" alt=""><div class="hero-scrim" aria-hidden="true"></div>');
      photo = document.querySelector('.hero-media');
    }
    if (photo.getAttribute('src') !== p.src) { photo.src = p.src; photo.alt = p.alt; }
  }

  function keepTodayFresh() {
    var shown = vietnamNow().day;
    function tick() {
      if (document.hidden) return;
      var day = vietnamNow().day;
      if (day !== shown && day >= 1 && day <= 9) {
        shown = day;
        state.activeDay = day;
        renderItinerary();
        scrollActiveDayTabIntoView('auto');
      } else {
        renderToday(buildResolvedItinerary());
      }
    }
    setInterval(tick, 30000);
    document.addEventListener('visibilitychange', tick);
  }

  /* ---------- 離線：第一次連網打開後，整頁與照片存進手機 ---------- */
  function setupOffline() {
    if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
    var status = document.getElementById('offline-status');
    navigator.serviceWorker.addEventListener('message', function (e) {
      var d = e.data || {};
      if (d.type !== 'offline') return;
      var ready = d.done === d.total;
      status.hidden = false;
      status.textContent = ready ? '已存到這支手機，沒有網路也能看。' : '正在存到這支手機… ' + d.done + '／' + d.total;
      if (!ready) return;
      try {
        if (localStorage.getItem('nv3_offline')) return;
        localStorage.setItem('nv3_offline', '1');
      } catch (err) { return; }
      showToast('已存好，沒有網路也能看');
    });
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').then(function () { return navigator.serviceWorker.ready; }).then(function (reg) {
        var cdn = performance.getEntriesByType('resource').map(function (r) { return r.name; }).filter(function (u) { return /^https:\/\/(fonts\.g|cdn\.jsdelivr)/.test(u); });
        reg.active.postMessage({ type: 'cdn', urls: cdn });
        var link = navigator.connection;
        if (!(link && link.saveData)) reg.active.postMessage({ type: 'photos' });
      }).catch(function () { /* 存不了就照一般網頁使用 */ });
    });
  }

  /* ---------- 4. 河內站點冊 ---------- */
  var GUIDE_CATS = [
    { id: 'craft', label: '漆器陶瓷', art: 'vase' },
    { id: 'textile', label: '織品刺繡', art: 'textile' },
    { id: 'cafe', label: '咖啡可可', art: 'phin' },
    { id: 'dining', label: '平價老店', art: 'dine' },
    { id: 'culture', label: '歷史場館', art: 'temple' },
    { id: 'gift', label: '質感好禮', art: 'gift' },
    { id: 'wellness', label: '舒壓洗頭', art: 'spa' }
  ];
  var guideItems = [];

  function guideShortName(g) { return stayNameZh(g); }

  function guideSorted() {
    var out = [];
    GUIDE_CATS.forEach(function (c) { out = out.concat(D.VERIFIED_GUIDE.filter(function (g) { return g.cat === c.id; })); });
    return out;
  }

  function wishButton(g) {
    var wished = state.wishlist.indexOf(g.id) !== -1;
    return '<button type="button" class="wish-btn no-print" data-wish="' + g.id + '" aria-pressed="' + wished + '" aria-label="' + (wished ? '取消收藏 ' : '收藏 ') + escapeHtml(g.name) + '">' + (wished ? ICONS.heartFill : ICONS.heart) + '</button>';
  }

  function renderGuide() {
    var all = guideSorted();
    guideItems = all.filter(function (g) {
      if (state.guideCat === 'wishlist') return state.wishlist.indexOf(g.id) !== -1;
      return state.guideCat === 'all' || g.cat === state.guideCat;
    });
    document.getElementById('guide-total').textContent = all.length;

    var chips = [{ id: 'all', label: '全部' }].concat(GUIDE_CATS, [{ id: 'wishlist', label: '收藏 ' + state.wishlist.length }]);
    document.getElementById('guide-filters').innerHTML = chips.map(function (c) {
      return '<button type="button" class="seg-btn" data-cat="' + c.id + '" aria-pressed="' + (c.id === state.guideCat) + '">' + (c.art ? '<span class="seg-art">' + ART.icon(c.art) + '</span>' : '') + c.label + '</button>';
    }).join('');

    document.getElementById('guide-index').innerHTML = GUIDE_CATS.map(function (c) {
      return '<div class="guide-group"><h3>' + ART.icon(c.art) + c.label + '</h3><ul>' +
        all.filter(function (g) { return g.cat === c.id; }).map(function (g) {
          var day = (g.day.match(/Day (\d)/) || [])[1];
          return '<li><button type="button" data-guide-go="' + g.id + '"><span class="guide-row-name">' + escapeHtml(guideShortName(g)) + '</span>' +
            (state.wishlist.indexOf(g.id) !== -1 ? '<span class="guide-row-heart" aria-label="已收藏">' + ICONS.heartFill + '</span>' : '') +
            (day ? '<span class="guide-row-day">D' + day + '</span>' : '') + '</button></li>';
        }).join('') + '</ul></div>';
    }).join('');

    var grid = document.getElementById('guide-grid');
    grid.innerHTML = guideItems.length ? guideItems.map(function (g) {
      return (
        '<article class="guide-item" data-guide-id="' + g.id + '">' +
          '<div class="guide-top">' +
            ART.mini(g.id, 'guide-art') +
            '<span class="guide-meta">' + escapeHtml(g.badge) + '・' + escapeHtml(g.day) + '</span>' +
            wishButton(g) +
          '</div>' +
          '<h3 class="guide-name">' + escapeHtml(g.name) + '</h3>' +
          '<p class="guide-desc">' + escapeHtml(g.desc) + '</p>' +
          '<div class="guide-foot">' +
            '<span>' + escapeHtml(g.hours) + '</span>' +
            '<span class="guide-links no-print">' +
              '<button type="button" class="link-action copy-btn" data-addr="' + escapeHtml(g.addr) + '">複製地址</button>' +
              '<a class="link-action" href="' + mapsUrl(guideMapQuery(g)) + '" target="_blank" rel="noopener noreferrer">地圖</a>' +
            '</span>' +
          '</div>' +
        '</article>'
      );
    }).join('') : '<p class="guide-empty">還沒有收藏的站點。</p>';

    var at = guideItems.findIndex(function (g) { return g.id === state.guideId; });
    phrase(grid);
    showGuide(Math.max(0, at), 'instant');

    var qGrid = document.getElementById('quality-grid');
    if (qGrid && qGrid.children.length === 0) {
      qGrid.innerHTML = D.QUALITY_CHOICES.map(function (item) {
        return (
          '<div class="quality-row">' +
            '<strong>' + escapeHtml(item.pick) + '</strong>' +
            '<p>' + escapeHtml(item.instead) + '</p>' +
          '</div>'
        );
      }).join('');
    }
  }

  /* 翻到第 i 站；how 不給就只更新目錄與背景（使用者自己滑的時候） */
  function showGuide(i, how) {
    var grid = document.getElementById('guide-grid');
    var g = guideItems[i];
    document.getElementById('guide-pos').textContent = guideItems.length ? (i + 1) + '／' + guideItems.length : '';
    document.querySelectorAll('[data-guide-step]').forEach(function (b) {
      var to = i + Number(b.getAttribute('data-guide-step'));
      b.disabled = to < 0 || to >= guideItems.length;
    });
    document.querySelectorAll('[data-guide-go]').forEach(function (b) {
      if (g && b.getAttribute('data-guide-go') === g.id) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    });
    if (how) grid.scrollTo({ left: i * grid.clientWidth, behavior: how });
    if (!g) return;
    state.guideId = g.id;
    var fig = document.getElementById('guide-scene');
    if (fig.getAttribute('data-scene') === g.id) return;
    fig.setAttribute('data-scene', g.id);
    var old = fig.querySelectorAll('img');
    fig.insertAdjacentHTML('afterbegin', ART.shop(g.id));
    old.forEach(function (o) { o.classList.add('is-leaving'); setTimeout(function () { o.remove(); }, 620); });
  }

  /* ---------- 5. 預算與即時切換列 ---------- */
  function computeBudget() {
    var grp = document.getElementById('calc-group').value;
    var tier = document.getElementById('calc-tier').value;
    var includeHangMua = document.getElementById('calc-hangmua').checked;

    var ppl = grp === '2' ? 2 : 4;
    var pick = function (low, high) {
      if (tier === 'low') return low;
      if (tier === 'high') return high;
      return (low + high) / 2;
    };
    var mult = tier === 'low' ? 0.9 : tier === 'high' ? 1.15 : 1.0;

    var combo = getCruiseCombo();
    var nbStay = getNbStay();
    var hlStay = getHalongStay();

    var flight = pick(10330, 13330);
    /* 雙人房 2 晚均攤每人 = pricePerNightTwd * 2 / 2 = pricePerNightTwd */
    var nbPerPerson = nbStay.pricePerNightTwd * mult;
    var hlHotelPerPerson = hlStay.pricePerNightTwd * mult;
    var cruisesPerPerson = pick(combo.priceLowUsd, combo.priceHighUsd) * D.FX_USD;
    var laSiestaPerPerson = pick(2480, 3805);
    var metropolePerPerson = pick(10590, 13900);
    var stayTotal = nbPerPerson + hlHotelPerPerson + laSiestaPerPerson + metropolePerPerson;

    var carGroupLow = (85 + 90 + 65 + 50) * D.FX_USD;
    var carGroupHigh = (95 + 100 + 85 + 65) * D.FX_USD;
    if (grp === '4-limo') {
      carGroupLow += 150 * D.FX_USD;
      carGroupHigh += 150 * D.FX_USD;
    }
    var car = pick(carGroupLow, carGroupHigh) / ppl;

    /* 低：Day 3 看博物館；高：Day 3 搭纜車。舞洞另加 150k VND */
    var tickets = pick(790, 1230) + (includeHangMua ? Math.round(0.15 * D.FX_VND_1M) : 0);

    /* 河內三晚改吃平價老店；含岸邊晚餐、D3 海鮮午餐、下午茶與越式洗頭 */
    var dining = pick(8900, 15300);

    var total = flight + stayTotal + cruisesPerPerson + car + tickets + dining;
    return {
      ppl: ppl,
      flight: flight,
      stayTotal: stayTotal,
      cruisesPerPerson: cruisesPerPerson,
      car: car,
      tickets: tickets,
      dining: dining,
      total: total,
      groupTotal: total * ppl,
      includeHangMua: includeHangMua
    };
  }

  function renderBudgetPicksBar() {
    var bar = document.getElementById('budget-picks-bar');
    if (!bar) return;
    bar.innerHTML =
      '<div class="pick-summary-card">' +
        stayVisual(getNbStay(), 'pick-thumb') +
        '<div class="pick-summary-text"><div class="pick-summary-lbl">寧平住宿（2 晚）</div><div class="pick-summary-name">' + escapeHtml(stayNameZh(getNbStay())) + '</div></div>' +
        '<button type="button" class="chapter-btn-pick" data-open-stay-modal="1">切換 ⇄</button>' +
      '</div>' +
      '<div class="pick-summary-card">' +
        stayVisual(getHalongStay(), 'pick-thumb') +
        '<div class="pick-summary-text"><div class="pick-summary-lbl">下龍灣岸邊飯店（2 晚）</div><div class="pick-summary-name">' + escapeHtml(stayNameZh(getHalongStay())) + '</div></div>' +
        '<button type="button" class="chapter-btn-pick" data-open-halong-stay-modal="1">切換 ⇄</button>' +
      '</div>' +
      '<div class="pick-summary-card">' +
        '<div class="pick-thumb pick-thumb-icon">' + ART.icon('junk') + '</div>' +
        '<div class="pick-summary-text"><div class="pick-summary-lbl">下龍灣一日郵輪（2 趟）</div><div class="pick-summary-name">' + escapeHtml(getCruiseCombo().name) + '</div></div>' +
        '<button type="button" class="chapter-btn-pick" data-open-cruise-modal="1">切換 ⇄</button>' +
      '</div>';
    phrase(document.getElementById('budget-picks-bar'));
  }

  function renderBudget() {
    renderBudgetPicksBar();
    var b = computeBudget();
    document.getElementById('budget-summary-strip').innerHTML =
      '<div><div class="metric-label">單人預估總費用</div><div class="metric-val is-accent">' + fmtTwd(b.total) + '</div></div>' +
      '<div><div class="metric-label">同行 ' + b.ppl + ' 人合計</div><div class="metric-val">' + fmtTwd(b.groupTotal) + '</div></div>' +
      '<div><div class="metric-label">平均每日每人</div><div class="metric-val">' + fmtTwd(b.total / 9) + '</div></div>';

    var cats = [
      { art: 'stay', label: '陸地精選住宿（8 晚）', val: b.stayTotal, color: '#1F5C53' },
      { art: 'pho', label: '餐飲、下午茶與洗頭', val: b.dining, color: '#B87D2B' },
      { art: 'plane', label: '機票與電子簽證', val: b.flight, color: '#4E6B64' },
      { art: 'junk', label: '下龍灣雙日一日郵輪（純登船）', val: b.cruisesPerPerson, color: '#2F7F72' },
      { art: 'suv', label: '跨城 SUV 與 Grab 車資均攤', val: b.car, color: '#D4A85F' },
      { art: 'ticket', label: '景點門票與手搖船', val: b.tickets, color: '#9EB3AA' }
    ];

    document.getElementById('donut-total').textContent = fmtTwd(b.total);
    document.getElementById('budget-breakdown').innerHTML = cats.map(function (c) {
      var pct = Math.round((c.val / b.total) * 100);
      return (
        '<div class="breakdown-row">' +
          '<span class="breakdown-label"><span class="swatch" style="background:' + c.color + '"></span>' + ART.icon(c.art, 'breakdown-art') + c.label + '</span>' +
          '<span class="tabular"><strong>' + fmtTwd(c.val) + '</strong>（' + pct + '%）</span>' +
        '</div>'
      );
    }).join('');

    var tip = Math.round(100000 / Math.min(2, b.ppl));
    var ticketVnd = 250000 + tip + (b.includeHangMua ? 150000 : 0) + 50000 + 70000 + 100000 + 380000 + 50000 + 500000;
    document.getElementById('cash-note').textContent =
      '現金小鈔參考：老店小吃與門票多半付現，Grab 可綁信用卡；建議每人備越盾現金約 ' + Math.round(ticketVnd / 1000) + 'k VND（約 ' + fmtTwd((ticketVnd / 1000000) * D.FX_VND_1M) + '）。';

    var ctx = document.getElementById('budget-donut');
    if (!ctx || typeof Chart === 'undefined') return;
    if (charts.donut) {
      charts.donut.data.labels = cats.map(function (c) { return c.label; });
      charts.donut.data.datasets[0].data = cats.map(function (c) { return Math.round(c.val); });
      charts.donut.data.datasets[0].backgroundColor = cats.map(function (c) { return c.color; });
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
            borderColor: '#F4EFE3'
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
              callbacks: { label: function (item) { return ' ' + fmtTwd(item.raw); } }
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
            ART.icon(g.art || 'note', 'ck-art') +
            '<h4 class="ck-group-title">' + escapeHtml(g.group) + '</h4>' +
            (due ? '<span class="ck-due tabular">' + due + '</span>' : '') +
          '</div>' +
          '<div class="ck-list">' + rows + '</div>' +
        '</div>'
      );
    }).join('');
    phrase(document.getElementById('checklist-grid'));
  }

  /* ---------- 照片放大檢視 ---------- */
  var viewer = { list: [], idx: 0 };

  function showViewerPhoto() {
    var cur = viewer.list[viewer.idx];
    if (!cur) return;
    var img = document.getElementById('viewer-img');
    img.src = cur.src;
    img.alt = cur.alt;
    document.getElementById('viewer-caption').textContent = cur.caption;
    var single = viewer.list.length < 2;
    document.getElementById('viewer-prev').hidden = single;
    document.getElementById('viewer-next').hidden = single;
  }

  function openPhotoViewer(btn) {
    var all = Array.prototype.slice.call(document.querySelectorAll('[data-zoom-src]'));
    viewer.list = all.map(function (el) {
      return { src: el.getAttribute('data-zoom-src'), caption: el.getAttribute('data-zoom-caption'), alt: el.querySelector('img').alt };
    });
    viewer.idx = Math.max(0, all.indexOf(btn));
    showViewerPhoto();
    openDialog('photo-viewer');
  }

  function stepPhotoViewer(delta) {
    var n = viewer.list.length;
    if (!n) return;
    viewer.idx = (viewer.idx + delta + n) % n;
    showViewerPhoto();
  }

  /* ---------- 捲動淡入與導覽列 ---------- */
  function setupScrollEffects() {
    var header = document.getElementById('site-header');
    var fabDock = document.getElementById('fab-dock');
    var lastY = window.scrollY;
    function onScroll() {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
      if (!fabDock) return;
      var y = window.scrollY, atEnd = y + window.innerHeight > document.documentElement.scrollHeight - 160;
      fabDock.classList.toggle('is-scrolled-far', y > 300);
      if (atEnd || y < lastY - 6) fabDock.classList.remove('is-away');
      else if (y > lastY + 6 && document.getElementById('fab-menu').hidden) fabDock.classList.add('is-away');
      if (Math.abs(y - lastY) > 6) lastY = y;
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* 導覽列標出目前讀到哪一段 */
    var navLinks = document.querySelectorAll('.nav-links a');
    if (typeof IntersectionObserver !== 'undefined') {
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          for (var i = 0; i < navLinks.length; i++) {
            if (navLinks[i].getAttribute('href') !== '#' + e.target.id) continue;
            if (e.isIntersecting) navLinks[i].setAttribute('aria-current', 'true');
            else navLinks[i].removeAttribute('aria-current');
          }
        });
      }, { rootMargin: '-45% 0px -54% 0px' });
      document.querySelectorAll('main > section[id]').forEach(function (el) { spy.observe(el); });
    }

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
    }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 事件綁定 ---------- */
  function bindEvents() {
    document.addEventListener('click', function (e) {
      var pin = e.target.closest('[data-stop-id]');
      if (pin) {
        selectStop(pin.getAttribute('data-stop-id'));
        var cards = document.getElementById('chapter-cards');
        var card = cards.querySelector('.is-active');
        cards.scrollTo({ left: card.offsetLeft - (cards.clientWidth - card.offsetWidth) / 2, behavior: 'smooth' });
        return;
      }

      if (e.target.closest('[data-open-stay-modal]')) {
        renderStayModal();
        openDialog('stay-modal');
        return;
      }

      if (e.target.closest('[data-open-halong-stay-modal]')) {
        renderHalongStayModal();
        openDialog('halong-stay-modal');
        return;
      }

      if (e.target.closest('[data-open-cruise-modal]')) {
        renderCruiseModal();
        openDialog('cruise-modal');
        requestAnimationFrame(renderCruiseRadar);
        return;
      }

      var openHanoi = e.target.closest('[data-open-hanoi-modal]');
      if (openHanoi) {
        renderHanoiStayModal(openHanoi.getAttribute('data-open-hanoi-modal'));
        openDialog('hanoi-stay-modal');
        return;
      }

      if (e.target.closest('[data-open-boat-modal]')) {
        renderBoatModal();
        openDialog('boat-modal');
        return;
      }

      if (e.target.closest('[data-open-museum-modal]')) {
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

      if (e.target.closest('.stay-contact a')) return;

      var pickHalongBtn = e.target.closest('[data-pick-halong-stay]');
      if (pickHalongBtn) {
        state.selectedHalongStay = pickHalongBtn.getAttribute('data-pick-halong-stay');
        persist();
        renderHalongStayModal();
        renderRouteMap();
        renderItinerary();
        renderBudget();
        showToast('已選用：' + stayNameZh(getHalongStay()));
        return;
      }

      var cruiseComboBtn = e.target.closest('[data-cruise-combo-id]');
      if (cruiseComboBtn) {
        state.selectedCruiseCombo = cruiseComboBtn.getAttribute('data-cruise-combo-id');
        persist();
        renderCruiseModal();
        renderRouteMap();
        renderItinerary();
        renderBudget();
        showToast('已選用：' + getCruiseCombo().name);
        return;
      }

      var pickStayBtn = e.target.closest('[data-pick-stay-modal]');
      if (pickStayBtn) {
        state.selectedStay = pickStayBtn.getAttribute('data-pick-stay-modal');
        persist();
        renderStayModal();
        renderBoatModal();
        renderRouteMap();
        renderItinerary();
        renderBudget();
        showToast('已選用：' + stayNameZh(getNbStay()));
        return;
      }

      var pickBoatBtn = e.target.closest('[data-pick-boat-modal]');
      if (pickBoatBtn) {
        state.selectedBoat = pickBoatBtn.getAttribute('data-pick-boat-modal');
        persist();
        renderBoatModal();
        renderRouteMap();
        renderItinerary();
        showToast('已選用：' + getBoat().shortName);
        return;
      }

      var pickMuseumBtn = e.target.closest('[data-pick-museum-modal]');
      if (pickMuseumBtn) {
        state.selectedMuseum = pickMuseumBtn.getAttribute('data-pick-museum-modal');
        persist();
        renderMuseumModal();
        renderItinerary();
        showToast('已選用：' + getMuseum().shortName);
        return;
      }

      var dayTab = e.target.closest('.day-tab');
      if (dayTab) {
        var toDay = parseInt(dayTab.getAttribute('data-day'), 10);
        turnDay(toDay, function () {
          state.activeDay = toDay;
          state.expandAllDays = false;
          document.getElementById('toggle-all-days').textContent = '展開完整九日';
          renderItinerary();
          updateTabsScrollButtons();
        });
        requestAnimationFrame(function () { scrollActiveDayTabIntoView('auto'); });
        return;
      }

      var jump = e.target.closest('[data-jump-day]');
      if (jump) {
        var goDay = parseInt(jump.getAttribute('data-jump-day'), 10);
        turnDay(goDay, function () { jumpToDay(goDay, LIVE.canWash ? 'instant' : ''); });
        return;
      }

      var zoom = e.target.closest('[data-zoom-src]');
      if (zoom) {
        openPhotoViewer(zoom);
        return;
      }

      var step = e.target.closest('[data-viewer-step]');
      if (step) {
        stepPhotoViewer(parseInt(step.getAttribute('data-viewer-step'), 10));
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
          showToast('已加入收藏');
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

    /* Modern Web Guidance：邊界比對 light-dismiss ＋ 動畫 cancel 接管 */
    var modalIds = ['stay-modal', 'halong-stay-modal', 'cruise-modal', 'hanoi-stay-modal', 'boat-modal', 'museum-modal', 'install-modal', 'photo-viewer'];
    modalIds.forEach(function (mid) {
      var dlg = document.getElementById(mid);
      if (!dlg) return;
      var pressedOutside = false;
      function isOutside(ev) {
        var r = dlg.getBoundingClientRect();
        return ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom;
      }
      dlg.addEventListener('pointerdown', function (ev) { pressedOutside = isOutside(ev); });
      dlg.addEventListener('pointerup', function (ev) {
        if (pressedOutside && isOutside(ev)) closeDialog(mid);
        pressedOutside = false;
      });
      dlg.addEventListener('cancel', function (ev) {
        if (!supportsTopLayerExit()) {
          ev.preventDefault();
          closeDialog(mid);
        }
      });
      var closeBtn = document.getElementById(mid + '-close');
      if (closeBtn) closeBtn.addEventListener('click', function () { closeDialog(mid); });
    });

    document.getElementById('photo-viewer').addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') stepPhotoViewer(1);
      if (e.key === 'ArrowLeft') stepPhotoViewer(-1);
    });

    /* 手機左右滑卡片時，地圖跟著亮到那一站 */
    var cardRow = document.getElementById('chapter-cards'), cardTimer = 0;
    cardRow.addEventListener('scroll', function () {
      clearTimeout(cardTimer);
      cardTimer = setTimeout(function () {
        if (cardRow.scrollWidth <= cardRow.clientWidth + 4) return;
        var mid = cardRow.scrollLeft + cardRow.clientWidth / 2, best = null, gap = Infinity;
        cardRow.querySelectorAll('[data-card]').forEach(function (c) {
          var g = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid);
          if (g < gap) { gap = g; best = c; }
        });
        if (best) selectStop(best.getAttribute('data-card'));
      }, 110);
    }, { passive: true });

    var dayTablist = document.getElementById('day-tablist');
    dayTablist.addEventListener('scroll', updateTabsScrollButtons, { passive: true });
    window.addEventListener('resize', updateTabsScrollButtons, { passive: true });

    var tabsPrev = document.getElementById('tabs-scroll-prev');
    var tabsNext = document.getElementById('tabs-scroll-next');
    if (tabsPrev) tabsPrev.addEventListener('click', function () { dayTablist.scrollBy({ left: -200, behavior: 'smooth' }); });
    if (tabsNext) tabsNext.addEventListener('click', function () { dayTablist.scrollBy({ left: 200, behavior: 'smooth' }); });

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

    document.getElementById('hanoi').addEventListener('click', function (e) {
      var chip = e.target.closest('[data-cat]');
      var go = e.target.closest('[data-guide-go]');
      var step = e.target.closest('[data-guide-step]');
      if (chip) {
        state.guideCat = chip.getAttribute('data-cat');
        state.guideId = '';
        renderGuide();
        var on = document.querySelector('#guide-filters [aria-pressed="true"]');
        on.focus({ preventScroll: true });
        on.parentNode.scrollTo({ left: on.offsetLeft - on.parentNode.clientWidth / 2 + on.offsetWidth / 2, behavior: 'instant' });
      } else if (go) {
        /* 目錄永遠列出全部，點到被篩掉的就先回到「全部」 */
        var find = function () { return guideItems.findIndex(function (g) { return g.id === go.getAttribute('data-guide-go'); }); };
        if (find() < 0) { state.guideCat = 'all'; renderGuide(); }
        showGuide(find(), 'instant');
      } else if (step) {
        showGuide(guideAt() + Number(step.getAttribute('data-guide-step')), 'smooth');
      }
    });

    var deck = document.getElementById('guide-grid'), deckTimer = 0;
    function guideAt() { return Math.round(deck.scrollLeft / Math.max(1, deck.clientWidth)); }
    deck.addEventListener('scroll', function () {
      clearTimeout(deckTimer);
      deckTimer = setTimeout(function () { showGuide(Math.min(guideItems.length - 1, Math.max(0, guideAt()))); }, 90);
    }, { passive: true });
    window.addEventListener('resize', function () {
      var i = guideItems.findIndex(function (g) { return g.id === state.guideId; });
      if (i >= 0) deck.scrollTo({ left: i * deck.clientWidth, behavior: 'instant' });
    });

    ['calc-group', 'calc-tier', 'calc-hangmua'].forEach(function (id) {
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
          deferredInstallPrompt.userChoice.finally(function () { deferredInstallPrompt = null; });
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
        if (e.target.closest('.fab-menu-item')) closeFabMenu();
      });
      document.addEventListener('click', function (e) {
        if (fabDock && !fabDock.contains(e.target)) closeFabMenu();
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
      window.addEventListener('load', renderBudget);
    }
  }

  function renderStaticArt() {
    document.querySelectorAll('[data-icon]').forEach(function (el) { el.innerHTML = ART.icon(el.getAttribute('data-icon')); });
  }

  /* 旅途中打開網頁，直接翻到當天 */
  (function openToday() {
    var n = vietnamNow().day;
    if (n >= 1 && n <= 9) state.activeDay = n;
  })();

  renderStaticArt();
  renderRouteMap();
  renderStayModal();
  renderHalongStayModal();
  renderCruiseModal();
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
  phrase(document);
  if (state.activeDay > 1) scrollActiveDayTabIntoView('auto');
  keepTodayFresh();
  setupOffline();
  LIVE.start(document.body.classList.contains('is-on-trip'));
})();
