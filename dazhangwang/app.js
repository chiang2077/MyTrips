(function(){
  const D = window.DZW;
  const byId = Object.fromEntries(D.photos.map(p => [p.i, p]));
  const sorted = [...D.photos].sort((a,b) => a.t.localeCompare(b.t));
  const fmt = t => { const [d, h] = t.split('T'); const [y,m,dd] = d.split('-'); return `${y}.${m}.${dd} ${h}`; };
  const yearOf = p => p.t.slice(0,4);
  const spotName = s => `近捷運${s.st}站`;
  const spotMeta = s => `約 ${s.m} 公尺（推估）`;

  // stats
  const years = [...new Set(sorted.map(yearOf))];
  document.getElementById('st-photos').textContent = D.photos.length;
  document.getElementById('st-spots').textContent = D.spots.length;
  document.getElementById('st-years').textContent = years.length;

  // ---------- map ----------
  const map = L.map('map', { scrollWheelZoom: false, zoomControl: true }).setView([25.043, 121.535], 14);
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    maxZoom: 19, subdomains: 'abcd',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> 貢獻者 &copy; <a href="https://carto.com/attributions">CARTO</a>'
  }).addTo(map);
  map.on('focus', () => map.scrollWheelZoom.enable());
  map.on('blur', () => map.scrollWheelZoom.disable());

  const blob = '<svg viewBox="0 0 200 200"><path d="M101 22c14 0 16 18 29 21 12 3 25-12 35-2 9 10-6 22-2 34 4 13 25 14 25 28 0 15-22 13-28 26-5 12 9 29-2 38-12 9-24-8-38-6-13 2-20 22-35 19-14-3-10-24-21-32-11-9-32-3-36-17-3-13 15-20 17-33 2-12-14-25-6-35 9-10 24 1 36-5 11-6 12-36 26-36z"/></svg>';
  const markers = D.spots.map((s, k) => {
    const n = s.p.length, size = 34 + Math.min(n, 6) * 7;
    const icon = L.divIcon({ className: '', iconSize: [size, size],
      html: `<div class="spot" style="width:${size}px;height:${size}px;transform:rotate(${(k*47)%60-30}deg)">${blob}<span style="transform:rotate(${-((k*47)%60-30)}deg)">${n}</span></div>` });
    const m = L.marker([s.lat, s.lon], { icon, title: `${spotName(s)}，${n} 張`, keyboard: true });
    m.bindPopup(() => popupHtml(s), { maxWidth: 340 });
    m.spot = s;
    return m;
  });
  const layer = L.featureGroup(markers).addTo(map);
  map.fitBounds(layer.getBounds().pad(0.12));

  function popupHtml(s){
    const ps = s.p.map(i => byId[i]).sort((a,b) => a.t.localeCompare(b.t));
    const first = fmt(ps[0].t).slice(0,10), last = fmt(ps[ps.length-1].t).slice(0,10);
    const range = first === last ? first : `${first} – ${last}`;
    const div = document.createElement('div'); div.className = 'pop';
    div.innerHTML = `<h3>${spotName(s)}</h3><p class="meta">${spotMeta(s)} · ${ps.length} 張 · ${range}</p>
      <div class="strip">${ps.map(p => `<button data-i="${p.i}" aria-label="放大 ${fmt(p.t)} 的照片"><img src="thumbs/${p.f}" alt="大腸王塗鴉，${fmt(p.t)}" loading="lazy"><small>${fmt(p.t).slice(0,10)}</small></button>`).join('')}</div>`;
    div.querySelectorAll('button').forEach(b => b.onclick = () => openLb(+b.dataset.i, s.p));
    return div;
  }

  // year filter
  const yearBox = document.getElementById('years');
  const active = new Set(years);
  const mk = (label, val) => { const b = document.createElement('button'); b.textContent = label; b.dataset.v = val; b.setAttribute('aria-pressed', String(val === 'all')); yearBox.appendChild(b); return b; };
  const allBtn = mk('全部', 'all');
  years.forEach(y => mk(y, y));
  yearBox.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.v === 'all') { years.forEach(y => active.add(y)); }
    else {
      if (active.size === years.length) { active.clear(); active.add(b.dataset.v); }
      else if (active.has(b.dataset.v)) { active.delete(b.dataset.v); if (!active.size) years.forEach(y => active.add(y)); }
      else active.add(b.dataset.v);
    }
    const all = active.size === years.length;
    yearBox.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.v === 'all' ? all : (!all && active.has(x.dataset.v)))));
    markers.forEach(m => {
      const show = m.spot.p.some(i => active.has(yearOf(byId[i])));
      if (show && !layer.hasLayer(m)) layer.addLayer(m);
      if (!show && layer.hasLayer(m)) layer.removeLayer(m);
    });
    if (layer.getLayers().length) map.flyToBounds(layer.getBounds().pad(0.15), { duration: .6 });
  });

  // ---------- wall ----------
  const wall = document.getElementById('wall'), lost = document.getElementById('lost');
  const located = sorted.filter(p => p.c !== null && p.c !== undefined);
  const unplaced = sorted.filter(p => p.c === null || p.c === undefined);
  const card = (p, k, list) => {
    const el = document.createElement('article'); el.className = 'card';
    el.style.setProperty('--r', `${((k*37)%7)-3}deg`); el.style.setProperty('--tr', `${((k*53)%9)-4}deg`);
    const s = p.c != null ? D.spots[p.c] : null;
    el.innerHTML = `<button class="ph" aria-label="放大照片"><img src="thumbs/${p.f}" width="${p.w}" height="${p.h}" alt="大腸王塗鴉，${fmt(p.t)}" loading="lazy"></button>
      <div class="cap"><div><time datetime="${p.t}">${fmt(p.t)}</time>${s ? `<div class="place">${spotName(s)}</div>` : '<div class="place">位置不明</div>'}</div>${s ? '<button class="go">地圖</button>' : ''}</div>`;
    el.querySelector('.ph').onclick = () => openLb(p.i, list.map(x => x.i));
    const go = el.querySelector('.go');
    if (go) go.onclick = () => { document.getElementById('map-sec').scrollIntoView({ behavior: 'smooth' }); const m = markers[p.c]; if (!layer.hasLayer(m)) layer.addLayer(m); setTimeout(() => { map.flyTo(m.getLatLng(), 17, { duration: .8 }); setTimeout(() => m.openPopup(), 850); }, 400); };
    return el;
  };
  located.forEach((p, k) => wall.appendChild(card(p, k, located)));
  unplaced.forEach((p, k) => lost.appendChild(card(p, k + 3, unplaced)));
  if (!unplaced.length) document.getElementById('lost-sec').remove();

  // ---------- lightbox ----------
  const lb = document.getElementById('lb'), img = document.getElementById('lb-img'), cap = document.getElementById('lb-cap');
  let seq = [], pos = 0, lastFocus = null;
  function show(){
    const p = byId[seq[pos]], s = p.c != null ? D.spots[p.c] : null;
    img.src = `photos/${p.f}`; img.alt = `大腸王塗鴉，${fmt(p.t)}`;
    cap.textContent = `${fmt(p.t)} · ${s ? spotName(s) : '位置不明'}${p.m ? ' · 入鏡者眼部已遮蔽' : ''} · ${pos+1}/${seq.length}`;
  }
  function openLb(i, list){ seq = list; pos = Math.max(0, list.indexOf(i)); lastFocus = document.activeElement; lb.hidden = false; show(); document.getElementById('lb-x').focus(); }
  function closeLb(){ lb.hidden = true; img.src = ''; if (lastFocus) lastFocus.focus(); }
  const step = d => { pos = (pos + d + seq.length) % seq.length; show(); };
  document.getElementById('lb-x').onclick = closeLb;
  document.getElementById('lb-prev').onclick = () => step(-1);
  document.getElementById('lb-next').onclick = () => step(1);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb(); else if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1);
  });
  // 頁尾落款：滑到時蓋下
  (function stamp(){
    const seal = document.getElementById('agency-seal');
    if (!seal || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    seal.classList.add('is-waiting');
    new IntersectionObserver((es, io) => {
      if (!es.some(e => e.isIntersecting)) return;
      io.disconnect();
      const press = () => seal.classList.replace('is-waiting', 'is-stamped');
      if (seal.complete) press(); else { seal.addEventListener('load', press, { once: true }); seal.addEventListener('error', press, { once: true }); }
    }, { threshold: .6 }).observe(seal);
  })();
})();
