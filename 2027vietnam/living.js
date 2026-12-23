/* 北越九日漫旅｜活的水墨
   1. 首屏：照片與水墨版即時交融（WebGL）。墨從水面往上暈，手指或滑鼠劃過的地方化成畫；遠近分層、流霧、水光。
   2. 照片現身與換日：墨漬暈開。
   3. 滿版段落：水墨畫隨捲動暈成實景。
   4. 頁尾：滑到時蓋上「長肜旅行社」印章。
   瀏覽器不支援、使用者要求減少動態或節省流量時，全部退回靜態畫面，內容不受影響。 */
window.VN_LIVING = (function () {
  'use strict';

  var V = '?v=20261223f';
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var thrifty = navigator.connection && navigator.connection.saveData;
  var hasIO = typeof IntersectionObserver !== 'undefined';

  /* ---------- 首屏 ---------- */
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

  var SCENE = [
    'precision highp float;varying vec2 p;',
    'uniform sampler2D uPhoto,uPaint,uDepth,uTrail;uniform vec2 uRes,uView;uniform float uAsp,uT,uGrow,uScroll;',
    'float m(float x){return abs(mod(x,2.)-1.);}',
    'float n(vec2 q){return texture2D(uDepth,vec2(m(q.x),m(q.y))).b;}',
    'void main(){',
    /* 與 CSS 的 object-fit:cover、object-position:center 56% 同一個裁切 */
    'float ca=uRes.x/uRes.y;vec2 s=ca>uAsp?vec2(1.,uAsp/ca):vec2(ca/uAsp,1.);',
    'vec2 uv=p*s+(1.-s)*vec2(.5,.56);',
    'vec2 z=(uv-vec2(.5,.7))*.968+vec2(.5,.7);',
    /* 遠近視差：近山動得多、遠山動得少 */
    'float d=texture2D(uDepth,z).r;vec2 q=z-uView*(d-.25);d=texture2D(uDepth,q).r;q=z-uView*(d-.25);',
    'vec4 g=texture2D(uDepth,q);float w=smoothstep(.3,.9,g.g);float near=clamp((q.y-.757)/.243,0.,1.);',
    /* 水光 */
    'float r1=n(vec2(q.x*3.+uT*.010,q.y*26.-uT*.045)),r2=n(vec2(q.x*5.-uT*.014,q.y*41.+uT*.036));',
    'vec2 rip=vec2((r1-.5)*.010,(r2-.5)*.006)*w*(.25+near);',
    'vec3 photo=texture2D(uPhoto,q+rip).rgb,paint=texture2D(uPaint,q+rip*.8).rgb;',
    'photo+=w*pow(max(0.,r1*r2*2.4-.62),2.)*(1.4-near)*vec3(1.,.86,.6);',
    /* 流霧：只在山間，被近山擋住 */
    'float f=n(vec2(q.x*1.15-uT*.0065,q.y*2.4+uT*.0018))*.6+n(vec2(q.x*2.6+uT*.0095,q.y*4.8))*.4;',
    'float band=exp(-pow((q.y-.70)/.135,2.));',
    'float fog=smoothstep(.38,.78,f)*band*(1.-w*.75)*(1.-smoothstep(.45,1.,g.r)*.72);',
    'photo=mix(photo,vec3(.95,.90,.76),fog*.62);paint=mix(paint,vec3(.985,.955,.88),fog*.74);',
    /* 墨從下往上暈，邊緣積墨 */
    'float ns=n(p*vec2(1.3*ca,1.3))*.62+n(p*vec2(4.1*ca,4.1)+.37)*.27+n(p*vec2(11.*ca,11.))*.11;',
    'float t=texture2D(uTrail,vec2(p.x,1.-p.y)).r;',
    'float e=max(uGrow*1.55-(1.-p.y)*1.02-ns*.58,t*1.25-ns*.62);',
    'float k=smoothstep(-.02,.17,e);float rim=smoothstep(-.03,.045,e)*(1.-smoothstep(.045,.24,e));',
    'vec3 c=mix(photo,paint,k);c*=1.-rim*vec3(.34,.25,.2)*(1.-w*.4);',
    'c=mix(c,vec3(.98,.972,.957),smoothstep(.35,1.,uScroll)*.55*smoothstep(.2,1.,p.y));',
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
    var photo = hero && hero.querySelector('.hero-media');
    if (!photo || calm || thrifty) return;
    var cv = document.createElement('canvas');
    cv.className = 'hero-living';
    cv.setAttribute('aria-hidden', 'true');
    var gl = cv.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' });
    if (!gl) return;
    /* 沒有顯示卡、靠處理器硬算的電腦會很卡，直接用靜態照片 */
    var info = gl.getExtension('WEBGL_debug_renderer_info');
    if (info && /swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL) || '') && !/[?&]ink=1/.test(location.search)) return;

    Promise.all([
      photo.complete ? photo : new Promise(function (ok, no) { photo.addEventListener('load', function () { ok(photo); }); photo.addEventListener('error', no); }),
      loadImage('art/hero-ink.webp' + V),
      loadImage('art/hero-depth.webp' + V)
    ]).then(function (im) { runHero(hero, photo, cv, gl, im); }).catch(function () { /* 素材沒載到就維持靜態照片 */ });
  }

  function runHero(hero, photo, cv, gl, im) {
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

    /* 照片縮到用得到的大小再上傳，手機記憶體才夠 */
    var small = document.createElement('canvas');
    var limit = Math.min(im[0].naturalWidth, window.innerWidth < 900 ? 1600 : 2048);
    small.width = limit;
    small.height = Math.round(limit * im[0].naturalHeight / im[0].naturalWidth);
    small.getContext('2d').drawImage(im[0], 0, 0, small.width, small.height);

    var trail = program(TRAIL), scene = program(SCENE);
    var tex = [texture(small), texture(im[1]), texture(im[2])];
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

    var quality = Math.min(window.devicePixelRatio || 1, window.innerWidth < 900 ? 1.5 : 1.25);
    var W = 0, H = 0;
    function resize() {
      var r = hero.getBoundingClientRect();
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
      /* 沒人碰的時候，自己先揮一筆 */
      if (!touched && t > 1.5 && t < 4.1) {
        var a = (t - 1.5) / 2.6;
        tip.x = .58 + .46 * a; tip.y = .30 + .20 * Math.sin(a * 5.4) - .10 * a;
        if (t < 1.56) { last.x = tip.x; last.y = tip.y; }
        ink = Math.min(1, a * 6, (1 - a) * 5);
      }
      view.x += (aim.x - view.x) * .045; view.y += (aim.y - view.y) * .045;

      gl.viewport(0, 0, TW, TH);
      gl.useProgram(trail.p);
      gl.bindFramebuffer(gl.FRAMEBUFFER, pair[1].f);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, pair[0].t);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tex[2]);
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
      var g = 1 - Math.pow(1 - Math.min(1, t / 5), 3);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, cv.width, cv.height);
      gl.useProgram(scene.p);
      [tex[0], tex[1], tex[2], pair[0].t].forEach(function (x, i) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); });
      ['uPhoto', 'uPaint', 'uDepth', 'uTrail'].forEach(function (k, i) { gl.uniform1i(scene.u[k], i); });
      gl.uniform2f(scene.u.uRes, cv.width, cv.height);
      gl.uniform2f(scene.u.uView, view.x * .030 + Math.sin(t * .21) * .0045, view.y * .012 - sc * .03);
      gl.uniform1f(scene.u.uAsp, small.width / small.height);
      gl.uniform1f(scene.u.uT, t);
      gl.uniform1f(scene.u.uGrow, g * (.54 + .012 * Math.sin(t * .4)) + sc * 1.05);
      gl.uniform1f(scene.u.uScroll, sc);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!cv.classList.contains('is-on')) cv.classList.add('is-on');
    }
    function go() {
      if (running || !seen || document.hidden) return;
      running = true; prev = performance.now();
      requestAnimationFrame(draw);
    }

    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); running = false; seen = false; cv.remove(); });
    photo.insertAdjacentElement('afterend', cv);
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

  /* ---------- 滿版段落：先看到畫，捲到中間時實景從墨裡暈出來 ---------- */
  function peaks() {
    var list = Array.prototype.slice.call(document.querySelectorAll('.peak[data-paint]'));
    if (calm || thrifty || !hasIO || !window.CSS || !(CSS.supports('mask-size', '10%') || CSS.supports('-webkit-mask-size', '10%'))) return;
    var near = [], queued = false;
    function step() {
      queued = false;
      var vh = window.innerHeight;
      near = near.filter(function (el) {
        var r = el.getBoundingClientRect(), from = vh * .62, to = Math.min((vh - r.height) / 2, vh * .1);
        var p = Math.min(1, Math.max(0, (from - r.top) / (from - to)));
        if (p >= 1) { el.classList.remove('is-painted'); return false; }
        el.style.setProperty('--p', Math.max(p, +el.style.getPropertyValue('--p') || 0).toFixed(3));
        return true;
      });
    }
    function queue() { if (!queued && near.length) { queued = true; requestAnimationFrame(step); } }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        var el = e.target;
        if (el.getBoundingClientRect().top < window.innerHeight * .1) return;
        loadImage('art/paint-' + el.getAttribute('data-paint') + '.webp' + V).then(function (im) {
          im.className = 'peak-paint';
          im.alt = '';
          el.insertBefore(im, el.firstChild);
          el.classList.add('is-painted');
          near.push(el);
          queue();
        }).catch(function () { /* 畫沒載到就直接看照片 */ });
      });
    }, { rootMargin: '80% 0px' });
    list.forEach(function (el) { io.observe(el); });
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue, { passive: true });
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

  /* 旅途中首屏是當天資訊，不跑即時水墨，省電也省流量 */
  function start(onTrip) {
    stamp();
    peaks();
    scanPhotos();
    if (onTrip) return;
    inkTitle();
    startHero();
  }

  return { canWash: !calm && Boolean(document.startViewTransition), start: start, scan: scanPhotos, wash: wash };
})();
