/* 北越九日漫旅｜活的水墨
   1. 首頁：即時水墨（WebGL）。墨從右上淌下染成巨岩；流霧、水光、遠近分層。
   2. 照片現身與換日：墨漬暈開。
   3. 稻浪日出、海灣由畫變實景、第 6 天末尾的夜色逐盞亮燈，都跟著捲動走。
   4. 頁尾：滑到時蓋上「長肜旅行社」印章。
   瀏覽器不支援、使用者要求減少動態或節省流量時，全部退回靜態畫面，內容不受影響。 */
window.VN_LIVING = (function () {
  'use strict';

  var V = '?v=20261224c';
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var thrifty = navigator.connection && navigator.connection.saveData;
  var hasIO = typeof IntersectionObserver !== 'undefined';

  /* ---------- 首頁 ---------- */
  var VERT = 'attribute vec2 a;varying vec2 p;void main(){p=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';

  /* 首頁：墨從右上角淌下來，把白紙染成巨岩；山腳有霧在走、水面會動 */
  var SCENE = [
    'precision highp float;varying vec2 p;',
    'uniform sampler2D uPaint,uDepth;uniform vec2 uView;uniform float uAsp,uT,uGrow;',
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

    function texture(source) {
      var t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      ['MIN_FILTER', 'MAG_FILTER'].forEach(function (k) { gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_' + k], gl.LINEAR); });
      ['WRAP_S', 'WRAP_T'].forEach(function (k) { gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_' + k], gl.CLAMP_TO_EDGE); });
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, source);
      return t;
    }

    /* 畫縮到用得到的大小再上傳，手機記憶體才夠 */
    var small = document.createElement('canvas');
    var limit = Math.min(im[0].naturalWidth, window.innerWidth < 900 ? 900 : 2000);
    small.width = limit;
    small.height = Math.round(limit * im[0].naturalHeight / im[0].naturalWidth);
    small.getContext('2d').drawImage(im[0], 0, 0, small.width, small.height);

    var scene = program(SCENE.replace('FOGY', tall ? '.745' : '.80'));
    var tex = [texture(small), texture(im[1])];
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
      var sc = Math.min(1, Math.max(0, window.scrollY / Math.max(1, H)));
      var g = 1 - Math.pow(1 - Math.min(1, t / 4.6), 2.2);
      gl.viewport(0, 0, cv.width, cv.height);
      gl.useProgram(scene.p);
      tex.forEach(function (x, i) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); });
      ['uPaint', 'uDepth'].forEach(function (k, i) { gl.uniform1i(scene.u[k], i); });
      gl.uniform2f(scene.u.uView, Math.sin(t * .21) * .0022, -sc * .035);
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

  /* ---------- 隨捲動變化的畫，往回捲會變回去 ----------
     滿版段落先填滿整個螢幕、停一下才開始變；第 6 天末尾的夜色不加高，從露面到置中之間變完。 */
  var near = [], queued = false, watcher = null;
  function step() {
    queued = false;
    near = near.filter(function (el) { return el.isConnected; });
    near.forEach(function (el) {
      var r = el.getBoundingClientRect(), p;
      if (el.classList.contains('peak')) p = (-r.top / Math.max(1, r.height - el.firstElementChild.offsetHeight) - .10) / .74;
      else p = 1 - ((r.top + r.height / 2) / window.innerHeight - .5) / .38;
      p = Math.min(1, Math.max(0, p));
      el.style.setProperty('--p', p.toFixed(3));
      el.classList.toggle('is-done', p >= 1);
    });
  }
  function queue() { if (!queued && near.length) { queued = true; requestAnimationFrame(step); } }
  function scanScenes() {
    if (calm || thrifty || !hasIO || !window.CSS || !(CSS.supports('mask-size', '10%') || CSS.supports('-webkit-mask-size', '10%'))) return;
    if (!watcher) {
      watcher = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          near = near.filter(function (el) { return el !== e.target; });
          if (e.isIntersecting) near.push(e.target);
        });
        queue();
      }, { rootMargin: '20% 0px' });
      window.addEventListener('scroll', queue, { passive: true });
      window.addEventListener('resize', queue, { passive: true });
    }
    document.querySelectorAll('.peak:not(.is-live), .day-night:not(.is-live)').forEach(function (el) {
      el.classList.add('is-live');
      el.style.setProperty('--p', 0);
      watcher.observe(el);
    });
  }

  function scan() { scanPhotos(); scanScenes(); }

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
    scan();
    if (onTrip) return;
    inkTitle();
    startHero();
  }

  return { canWash: !calm && Boolean(document.startViewTransition), start: start, scan: scan, wash: wash };
})();
