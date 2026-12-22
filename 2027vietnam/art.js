/* 北越九日漫旅｜彩色水墨圖庫
   圖檔在 art/，由 tools/vietnam_ink/ 的繪圖程式產生（要改圖就改那裡再重畫，不要手改圖檔）。
   VN_ART.icon(名稱)     小圖示
   VN_ART.scene(名稱)    旅宿情境插畫（沒有可公開使用照片的飯店用這個，不冒充實景）
   VN_ART.band(名稱)     1440 寬的章節分隔長景 */
window.VN_ART = (function () {
  'use strict';

  var V = '?v=20261223a';
  var ICONS = ['sampan', 'junk', 'oldtown', 'palace', 'plane', 'suv', 'stay', 'temple', 'kayak', 'hat', 'pho', 'phin', 'vase', 'textile',
    'spa', 'museum', 'cable', 'cave', 'gift', 'dine', 'passport', 'rice', 'suitcase', 'ticket', 'note'];
  var SCENES = ['hyatt', 'vinpearl', 'wyndham', 'peaceful', 'chezcao', 'passion', 'lasiesta'];
  /* 高度；boats 是首屏會輕輕搖晃的小船 [x, y, 邊長] */
  var BANDS = {
    karst: { h: 150, boats: [[930, 72, 82], [160, 86, 60]] },
    rice: { h: 84 },
    hanoi: { h: 132 },
    night: { h: 170 }
  };

  function src(name) { return 'art/' + name + '.webp' + V; }

  function icon(name, cls) {
    if (ICONS.indexOf(name) < 0) name = 'hat';
    return '<img class="art-icon' + (cls ? ' ' + cls : '') + '" src="' + src('icon-' + name) + '" width="224" height="224" alt="" decoding="async" loading="lazy" />';
  }

  function hasScene(name) { return SCENES.indexOf(name) >= 0; }

  function scene(name) {
    if (!hasScene(name)) return '';
    return '<img class="art-scene" src="' + src('scene-' + name) + '" width="960" height="540" alt="" decoding="async" loading="lazy" />';
  }

  function band(name) {
    var b = BANDS[name];
    return '<svg viewBox="0 0 1440 ' + b.h + '" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">' +
      '<image href="' + src('band-' + name) + '" width="1440" height="' + b.h + '" preserveAspectRatio="none"/>' +
      (b.boats || []).map(function (o) {
        return '<g transform="translate(' + o[0] + ' ' + o[1] + ')"><image class="art-bob" href="' + src('icon-boat') + '" width="' + o[2] + '" height="' + o[2] + '"/></g>';
      }).join('') +
      '</svg>';
  }

  /* 「長肜」的筆順：[路徑, 遮罩粗細, 長度]。由 tools/vietnam_ink/agency_logo.py 印出 */
  var SIGN = [
    ['M226 40L242 77L238 119L235 161L232 203L229 246L226 290', 78, 256],
    ['M232 92L270 80L309 70L348 60L386 48L422 56L400 86L367 108L330 128', 78, 322],
    ['M238 158L281 147L324 137L367 126L371 152L333 174L292 192', 61, 266],
    ['M236 222L281 211L327 199L372 187L412 194', 69, 187],
    ['M18 322L55 316L94 306L130 296L169 287L205 279L244 271L283 262L319 253L358 243L394 233L433 223L470 217L509 212L540 232', 110, 543],
    ['M206 296L212 333L207 373L200 410L192 449L188 486L206 513L237 492L270 469L299 445L330 420', 94, 388],
    ['M446 276L415 319L372 356L326 388', 78, 166],
    ['M262 280L285 310L310 341L334 373L359 401L386 430L415 458L444 481L477 504L514 518L552 516L591 510L630 499L668 488', 142, 510],
    ['M704 78L720 113L720 153L717 193L715 233L712 273L708 312L698 351L684 389L666 424L640 454L610 484', 83, 441],
    ['M708 110L742 99L778 88L814 77L849 64L883 71L895 106L893 141L888 178L885 216L883 254L881 291L879 329L877 364L877 402L872 439L849 466L817 448L788 424', 99, 670],
    ['M734 206L769 197L807 189L846 190', 48, 114],
    ['M728 304L765 295L805 285L846 286', 48, 120],
    ['M1050 28L1046 67L1021 101L994 130L961 157L928 184', 88, 208],
    ['M1096 150L1089 193L1063 229L1034 262L1000 291L965 319L930 346', 99, 267],
    ['M1146 266L1152 300L1139 333L1121 364L1098 394L1073 419L1046 441L1015 464L986 483L955 501L922 518L889 532L857 545L821 557L787 567L753 576L716 584L681 589L646 593L608 596L573 597L538 598L500 600', 129, 794]
  ];

  /* 落款：一張書法圖，用筆順當遮罩逐筆露出來，最後蓋上印章 */
  function signature() {
    var t = 0;
    var strokes = SIGN.map(function (s) {
      var d = .10 + s[2] / 2100;
      var css = 'animation-duration:' + d.toFixed(2) + 's;animation-delay:' + t.toFixed(2) + 's';
      t += d + .045;
      return '<path d="' + s[0] + '" stroke-width="' + s[1] + '" pathLength="1" style="' + css + '"/>';
    }).join('');
    return '<svg class="agency-svg" viewBox="0 0 1320 640" role="img" aria-label="長肜旅行社" style="--seal-at:' + (t + .12).toFixed(2) + 's">' +
      '<defs><mask id="sign-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1320" height="640"><g class="sign-strokes" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round">' + strokes + '</g>' +
      '<rect class="sign-rest" width="1320" height="640" fill="#fff"/></mask></defs>' +
      '<image href="assets/agency-sign.webp' + V + '" width="1320" height="640" mask="url(#sign-mask)"/>' +
      '<image class="sign-seal" href="assets/agency-seal.webp' + V + '" x="1182" y="372" width="104" height="246"/>' +
      '</svg>';
  }

  return { signature: signature, icon: icon, scene: scene, band: band, hasScene: hasScene, names: ICONS, scenes: SCENES };
})();
