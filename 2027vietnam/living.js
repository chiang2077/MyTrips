/* 北越九日漫旅｜活的水墨
   1. 首頁：即時水墨（WebGL）。墨從右上淌下染成巨岩；流霧、水光、遠近分層；手指或滑鼠劃過留下淡墨。
   2. 照片現身與換日：墨漬暈開。
   3. 滿版段落：稻浪由墨染金、海灣由畫變實景、夜色逐盞亮燈，都跟著捲動走。
   4. 頁尾：滑到時蓋上「長肜旅行社」印章。
   瀏覽器不支援、使用者要求減少動態或節省流量時，全部退回靜態畫面，內容不受影響。 */
window.VN_LIVING = (function () {
  'use strict';

  var V = '?v=20261223j';
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var thrifty = navigator.connection && navigator.connection.saveData;
  var hasIO = typeof IntersectionObserver !== 'undefined';

  /* ---------- 首頁 ---------- */
  var VERT = 'attribute vec2 a;varying vec2 p;void main(){p=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';

  /* 筆跡：上一格的墨慢慢化開、變淡，再加上這一格的新筆 */
  var TRAIL = [
    'precision highp float;varying vec2 p;uniform sampler2D uPrev,uDepth;uniform vec2 uA,uB,uPx;uniform float uInk,uAsp,uT,uR;',
    'float m(float x){return abs(mod(x,2.)-1.);}',
    'float n(vec2 q){return texture2D(uDepth,vec2(m(q.x),m(q.y))).b;}',
    'void main(){vec2 q=vec2(p.x,1.-p.y);',
    'vec2 f=vec2(n(p*2.1+uT*.013),n(p*2.3+4.7-uT*.011))-.5;vec2 o=q+f*uPx*2.2;',
    'float c=texture2D(uPrev,o).r;',
    'float s=max(max(texture2D(uPrev,o+vec2(uPx.x,0.)).r,texture2D(uPrev,o-vec2(uPx.x,0.)).r),max(texture2D(uPrev,o+vec2(0.,uPx.y)).r,texture2D(uPrev,o-vec2(0.,uPx.y)).r));',
    'float v=mix(c,s,.16)*.994-.0021;',
    'vec2 k=vec2(uAsp,1.);vec2 pa=(p-uA)*k,ba=(uB-uA)*k;float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-6),0.,1.);',
    'float d=length(pa-ba*h)*(1.+(n(p*5.)-.5)*1.1);',
    'v=max(v,uInk*smoothstep(uR,uR*.25,d));gl_FragColor=vec4(clamp(v,0.,1.),0.,0.,1.);}'
  ].join('\n');

  /* 首頁：墨從右上角淌下來，把白紙染成巨岩；山腳有霧在走、水面會動；手指劃過的地方留下一抹淡墨，慢慢化掉 */
  var SCENE = [
    'precision highp float;varying vec2 p;',
    'uniform sampler2D uPaint,uDepth,uTrail;uniform vec2 uView;uniform float uAsp,uT,uGrow;',
    'const vec3 PAPER=vec3(.976,.961,.914);',
    'float m(float x){return abs(mod(x,2.)-1.);}',
    'float n(vec2 q){return texture2D(uDepth,vec2(m(q.x),m(q.y))).b;}',
    'void main(){',
    'vec2 z=(p-vec2(1.,.8))*.985+vec2(1.,.8);',
    /* 近岩動得多、遠山動得少 */
    'float d=texture2D(uDepth,z).r;vec2 q=z-uView*(d-.2);',
    'vec4 g=texture2D(uDepth,q);float w=g.g;',
    'float r1=n(vec2(q.x*2.*uAsp+uT*.012,q.y*22.-uT*.05)),r2=n(vec2(q.x*3.4*uAsp-uT*.016,q.y*35.+uT*.04));',
    'vec2 rip=vec2((r1-.5)*.013,(r2-.5)*.005)*w;',
    'vec3 paint=texture2D(uPaint,q+rip).rgb;',
    /* 流霧：貼著水面，被近岩擋住一半 */
    'float f=n(vec2(q.x*.9*uAsp-uT*.010,q.y*2.6+uT*.003))*.62+n(vec2(q.x*2.1*uAsp+uT*.014,q.y*5.))*.38;',
    'float band=exp(-pow((q.y-FOGY)/.085,2.));',
    'paint=mix(paint,PAPER,smoothstep(.34,.80,f)*band*(.86-g.r*.42));',
    /* 墨往下淌：直的紋路走得快，邊緣積墨 */
    'float ns=n(p*vec2(5.*uAsp,.9))*.52+n(p*vec2(1.7*uAsp,1.7)+.37)*.33+n(p*vec2(13.*uAsp,9.))*.15;',
    'float e=uGrow*2.05-p.y*.92-(1.-p.x)*.46-ns*.50;',
    'float k=smoothstep(0.,.16,e);float rim=smoothstep(-.02,.05,e)*(1.-smoothstep(.05,.30,e));',
    'vec3 c=mix(PAPER,paint,k);c*=1.-rim*(.03+.6*g.r)*vec3(1.,.93,.88);',
    /* 筆跡 */
    'float t=texture2D(uTrail,vec2(p.x,1.-p.y)).r;float te=t*1.2-n(p*vec2(3.*uAsp,3.))*.46-n(p*vec2(11.*uAsp,11.))*.18;',
    'float tk=smoothstep(0.,.5,te);float tr=smoothstep(0.,.07,te)*(1.-smoothstep(.07,.26,te));',
    'c=mix(c*(1.-(tk*.30+tr*.20)*vec3(1.,.90,.84)),mix(c,PAPER,tk*.34),g.r);',
    'gl_FragColor=vec4(c,1.);}'
  ].join('\n');

  function loadImage(src) {
    return new Promise(function (ok, no) {
      var im = new Image();
      im.onload = function () { ok(im); };
      im.onerror = no;
      im.src = src;
    });
  }

  function startHero() {
    var hero = document.querySelector('.hero');
    var sheet = document.getElementById('hero-sheet');
    var art = document.getElementById('hero-art');
    if (!art || calm || thrifty) return;
    var cv = document.createElement('canvas');
    cv.className = 'hero-living';
    cv.setAttribute('aria-hidden', 'true');
    var gl = cv.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' });
    if (!gl) return;
    /* 沒有顯示卡、靠處理器硬算的電腦會很卡，直接用靜態的畫 */
    var info = gl.getExtension('WEBGL_debug_renderer_info');
    if (info && /swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL) || '') && !/[?&]ink=1/.test(location.search)) return;

    /* 先把靜態的畫藏起來，墨才能從白紙開始淌；素材遲遲不到或失敗就還原 */
    var back = function () { hero.classList.remove('is-living'); cv.remove(); };
    hero.classList.add('is-living');
    var tall = window.matchMedia('(max-aspect-ratio: 4/5)');
    var late = setTimeout(function () { hero.classList.remove('is-living'); }, 4000);
    var map = loadImage('art/hero-map-' + (tall.matches ? 'tall' : 'wide') + '.webp' + V);
    var ready = art.complete && art.naturalWidth ? Promise.resolve(art) : new Promise(function (ok, no) {
      art.addEventListener('load', function () { ok(art); }, { once: true });
      art.addEventListener('error', no, { once: true });
    });
    Promise.all([ready, map]).then(function (im) {
      clearTimeout(late);
      hero.classList.add('is-living');
      runHero(hero, sheet, cv, gl, im, tall.matches);
      /* 轉向時畫會換一張，直接退回靜態版 */
      tall.addEventListener('change', back, { once: true });
    }).catch(function () { clearTimeout(late); back(); });
  }

  function runHero(hero, sheet, cv, gl, im, tall) {
    function program(fs) {
      var pr = gl.createProgram();
      [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, fs]].forEach(function (s) {
        var sh = gl.createShader(s[0]);
        gl.shaderSource(sh, s[1]);
        gl.compileShader(sh);
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
        gl.attachShader(pr, sh);
      });
      gl.bindAttribLocation(pr, 0, 'a');
      gl.linkProgram(pr);
      var u = {};
      for (var i = 0, n = gl.getProgramParameter(pr, gl.ACTIVE_UNIFORMS); i < n; i++) {
        var name = gl.getActiveUniform(pr, i).name;
        u[name] = gl.getUniformLocation(pr, name);
      }
      return { p: pr, u: u };
    }

    function texture(source, w, h) {
      var t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      ['MIN_FILTER', 'MAG_FILTER'].forEach(function (k) { gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_' + k], gl.LINEAR); });
      ['WRAP_S', 'WRAP_T'].forEach(function (k) { gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_' + k], gl.CLAMP_TO_EDGE); });
      if (source) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, source);
      else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      return t;
    }

    /* 畫縮到用得到的大小再上傳，手機記憶體才夠 */
    var small = document.createElement('canvas');
    var limit = Math.min(im[0].naturalWidth, window.innerWidth < 900 ? 900 : 2000);
    small.width = limit;
    small.height = Math.round(limit * im[0].naturalHeight / im[0].naturalWidth);
    small.getContext('2d').drawImage(im[0], 0, 0, small.width, small.height);

    var trail = program(TRAIL), scene = program(SCENE.replace('FOGY', tall ? '.745' : '.80'));
    var tex = [texture(small), texture(im[1])];
    var TW = 256, TH = 160, pair = [0, 1].map(function () {
      var t = texture(null, TW, TH), f = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, f);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      return { t: t, f: f };
    });
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    var quality = Math.min(window.devicePixelRatio || 1, window.innerWidth < 900 ? 2 : 1.25);
    var W = 0, H = 0;
    function resize() {
      var r = sheet.getBoundingClientRect();
      W = r.width; H = r.height;
      var w = Math.round(W * quality), h = Math.round(H * quality);
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    }

    var tip = { x: .8, y: .5 }, last = { x: .8, y: .5 }, ink = 0, touched = false;
    var view = { x: 0, y: 0 }, aim = { x: 0, y: 0 };
    function move(x, y) {
      var r = cv.getBoundingClientRect();
      var nx = (x - r.left) / r.width, ny = (y - r.top) / r.height;
      if (!touched) { last.x = nx; last.y = ny; }
      touched = true;
      tip.x = nx; tip.y = ny;
      ink = 1;
      aim.x = nx - .5; aim.y = ny - .5;
    }
    hero.addEventListener('pointermove', function (e) { if (e.pointerType !== 'touch') move(e.clientX, e.clientY); }, { passive: true });
    hero.addEventListener('touchstart', function (e) {
      var r = cv.getBoundingClientRect(), t = e.touches[0];
      last.x = tip.x = (t.clientX - r.left) / r.width;
      last.y = tip.y = (t.clientY - r.top) / r.height;
      touched = true;
    }, { passive: true });
    hero.addEventListener('touchmove', function (e) { move(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });

    var seen = true, running = false, born = 0, prev = 0, slow = 0, frames = 0;
    function draw(now) {
      if (!running) return;
      if (!seen || document.hidden) { running = false; return; }
      requestAnimationFrame(draw);
      if (!born) born = now;
      var t = (now - born) / 1000, dt = now - prev;
      prev = now;
      /* 跑不順就降解析度，再不行就停在當下那一格 */
      if (++frames > 30 && dt < 400) {
        slow = slow * .95 + dt * .05;
        if (slow > 34 && frames > 90) {
          frames = 0; slow = 0;
          if (quality > .7) { quality *= .72; resize(); } else { running = false; seen = false; return; }
        }
      }
      /* 沒人碰的時候，墨淌完後在水面上自己掃一筆 */
      if (!touched && t > 3.2 && t < 5.2) {
        var a = (t - 3.2) / 2;
        tip.x = .10 + .40 * a; tip.y = (tall ? .86 : .93) - .012 * Math.sin(a * 6);
        if (t < 3.26) { last.x = tip.x; last.y = tip.y; }
        ink = Math.min(1, a * 6, (1 - a) * 5);
      }
      view.x += (aim.x - view.x) * .045; view.y += (aim.y - view.y) * .045;

      gl.viewport(0, 0, TW, TH);
      gl.useProgram(trail.p);
      gl.bindFramebuffer(gl.FRAMEBUFFER, pair[1].f);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, pair[0].t);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tex[1]);
      gl.uniform1i(trail.u.uPrev, 0); gl.uniform1i(trail.u.uDepth, 1);
      gl.uniform2f(trail.u.uA, last.x, last.y); gl.uniform2f(trail.u.uB, tip.x, tip.y);
      gl.uniform2f(trail.u.uPx, 1 / TW, 1 / TH);
      gl.uniform1f(trail.u.uInk, ink); gl.uniform1f(trail.u.uAsp, W / H); gl.uniform1f(trail.u.uT, t);
      gl.uniform1f(trail.u.uR, W < 720 ? .075 : .1);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      pair.reverse();
      last.x = tip.x; last.y = tip.y;
      ink *= .8;

      var sc = Math.min(1, Math.max(0, window.scrollY / Math.max(1, H)));
      var g = 1 - Math.pow(1 - Math.min(1, t / 4.6), 2.2);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, cv.width, cv.height);
      gl.useProgram(scene.p);
      [tex[0], tex[1], pair[0].t].forEach(function (x, i) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); });
      ['uPaint', 'uDepth', 'uTrail'].forEach(function (k, i) { gl.uniform1i(scene.u[k], i); });
      gl.uniform2f(scene.u.uView, view.x * .016 + Math.sin(t * .21) * .0022, view.y * .007 - sc * .035);
      gl.uniform1f(scene.u.uAsp, small.width / small.height);
      gl.uniform1f(scene.u.uT, t);
      gl.uniform1f(scene.u.uGrow, g);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function go() {
      if (running || !seen || document.hidden) return;
      running = true; prev = performance.now();
      requestAnimationFrame(draw);
    }

    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); running = false; seen = false; hero.classList.remove('is-living'); cv.remove(); });
    sheet.appendChild(cv);
    resize();
    window.addEventListener('resize', resize, { passive: true });
    if (hasIO) new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; go(); }).observe(hero);
    document.addEventListener('visibilitychange', go);
    go();
  }

  /* 主標題一個字一個字暈出來；標點跟著前一個字，換行才不會跑到行首 */
  function inkTitle() {
    var h = document.querySelector('.hero-title');
    if (!h || calm) return;
    var text = h.textContent.trim();
    h.setAttribute('aria-label', text);
    h.innerHTML = (text.match(/.[、，。]?/g) || []).map(function (c, i) {
      return '<span class="ink-char" aria-hidden="true" style="--i:' + i + '">' + c + '</span>';
    }).join('');
  }

  /* ---------- 照片墨暈現身 ---------- */
  var bloom = null;
  function scanPhotos() {
    if (calm || !hasIO || !window.CSS || !(CSS.supports('mask-size', '10%') || CSS.supports('-webkit-mask-size', '10%'))) return;
    if (!bloom) {
      bloom = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          var el = e.target;
          bloom.unobserve(el);
          var show = function () { el.classList.add('is-bloom'); };
          if (el.complete) show(); else { el.addEventListener('load', show, { once: true }); el.addEventListener('error', show, { once: true }); }
          el.addEventListener('animationend', function () { el.classList.remove('ink-photo', 'is-bloom'); }, { once: true });
        });
      }, { threshold: .12 });
    }
    document.querySelectorAll('.chapter-photo img, .story-media img').forEach(function (el) {
      if (el.dataset.ink) return;
      el.dataset.ink = '1';
      /* 已經在畫面裡的不要再閃一次 */
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) return;
      el.classList.add('ink-photo');
      bloom.observe(el);
    });
  }

  /* ---------- 滿版段落：先填滿整個螢幕、停一下，再隨捲動變化；往回捲會變回去 ---------- */
  function peaks() {
    var list = Array.prototype.slice.call(document.querySelectorAll('.peak'));
    if (calm || thrifty || !hasIO || !window.CSS || !(CSS.supports('mask-size', '10%') || CSS.supports('-webkit-mask-size', '10%'))) return;
    var near = [], queued = false;
    function step() {
      queued = false;
      near.forEach(function (el) {
        var r = el.getBoundingClientRect(), go = r.height - el.firstElementChild.offsetHeight;
        var p = Math.min(1, Math.max(0, (-r.top / Math.max(1, go) - .10) / .74));
        el.style.setProperty('--p', p.toFixed(3));
        el.classList.toggle('is-done', p >= 1);
      });
    }
    function queue() { if (!queued && near.length) { queued = true; requestAnimationFrame(step); } }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        near = near.filter(function (el) { return el !== e.target; });
        if (e.isIntersecting) near.push(e.target);
      });
      queue();
    }, { rootMargin: '20% 0px' });
    list.forEach(function (el) { el.classList.add('is-live'); el.style.setProperty('--p', 0); io.observe(el); });
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue, { passive: true });
  }

  /* ---------- 路線：地圖進入畫面時畫一遍 ---------- */
  function route() {
    var stage = document.querySelector('.map-stage');
    if (!stage || calm || !hasIO) return;
    stage.classList.add('is-waiting');
    var io = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      stage.classList.add('is-drawing');
      stage.classList.remove('is-waiting');
    }, { threshold: .45 });
    io.observe(stage);
  }

  /* ---------- 換頁墨暈：新的一天從手指按下的地方暈開 ---------- */
  var from = null;
  document.addEventListener('pointerdown', function (e) { from = { x: e.clientX, y: e.clientY, t: Date.now() }; }, { passive: true, capture: true });
  function wash(change) {
    if (calm || !document.startViewTransition || document.hidden) { change(); return; }
    var w = window.innerWidth, h = window.innerHeight;
    var o = from && Date.now() - from.t < 900 ? from : { x: w / 2, y: h / 2 };
    var r = Math.hypot(Math.max(o.x, w - o.x), Math.max(o.y, h - o.y));
    var root = document.documentElement;
    root.style.setProperty('--wash-x', o.x + 'px');
    root.style.setProperty('--wash-y', o.y + 'px');
    root.style.setProperty('--wash-s', Math.ceil(r * 2.75) + 'px');
    root.classList.add('is-washing');
    /* 內容一定要換到：瀏覽器太忙、遲遲不開始轉場時，不等動畫直接換 */
    var changed = false;
    var once = function () { if (!changed) { changed = true; change(); } };
    var tr = document.startViewTransition(once);
    var late = setTimeout(function () { if (!changed) { once(); tr.skipTransition(); } }, 500);
    var done = function () { clearTimeout(late); root.classList.remove('is-washing'); };
    tr.finished.then(done, done);
    tr.ready.catch(function () { });
  }

  /* ---------- 頁尾落款 ---------- */
  function stamp() {
    var seal = document.getElementById('agency-seal');
    if (!seal || calm || !hasIO) return;
    seal.classList.add('is-waiting');
    new IntersectionObserver(function (es, io) {
      if (!es.some(function (e) { return e.isIntersecting; })) return;
      io.disconnect();
      var press = function () { seal.classList.replace('is-waiting', 'is-stamped'); };
      if (seal.complete) press(); else { seal.addEventListener('load', press, { once: true }); seal.addEventListener('error', press, { once: true }); }
    }, { threshold: .6 }).observe(seal);
  }

  /* 旅途中首頁是當天資訊，不跑即時水墨，省電也省流量 */
  function start(onTrip) {
    stamp();
    peaks();
    route();
    scanPhotos();
    if (onTrip) return;
    inkTitle();
    startHero();
  }

  return { canWash: !calm && Boolean(document.startViewTransition), start: start, scan: scanPhotos, wash: wash };
})();
