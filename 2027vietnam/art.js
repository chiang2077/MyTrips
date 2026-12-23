/* 北越九日漫旅｜彩色水墨圖庫
   圖檔在 art/，由 tools/vietnam_ink/ 的繪圖程式產生（要改圖就改那裡再重畫，不要手改圖檔）。
   VN_ART.icon(名稱)     小圖示
   VN_ART.shop(站)、mini(站)  河內站點的水墨與縮圖
   VN_ART.scene(名稱)    旅宿情境插畫（沒有可公開使用照片的飯店用這個，不冒充實景） */
window.VN_ART = (function () {
  'use strict';

  var V = '?v=20261223j';
  var ICONS = ['sampan', 'junk', 'oldtown', 'palace', 'plane', 'suv', 'stay', 'temple', 'kayak', 'hat', 'pho', 'phin', 'vase', 'textile',
    'spa', 'museum', 'cable', 'cave', 'gift', 'dine', 'passport', 'rice', 'suitcase', 'ticket', 'note'];
  var SCENES = ['hyatt', 'vinpearl', 'wyndham', 'peaceful', 'chezcao', 'passion', 'lasiesta'];

  function src(name) { return 'art/' + name + '.webp' + V; }

  function icon(name, cls) {
    if (ICONS.indexOf(name) < 0) name = 'hat';
    return '<img class="art-icon' + (cls ? ' ' + cls : '') + '" src="' + src('icon-' + name) + '" width="224" height="224" alt="" decoding="async" loading="lazy" />';
  }

  /* 河內站點：一站一張水墨，圓形縮圖取自同一張畫的主角（tools/vietnam_ink/shops.py） */
  function shop(id) {
    return '<img src="' + src('shop-' + id) + '" alt="" decoding="async" loading="lazy" />';
  }

  function mini(id, cls) {
    return '<img class="' + cls + '" src="' + src('mini-' + id) + '" width="160" height="160" alt="" decoding="async" loading="lazy" />';
  }

  function hasScene(name) { return SCENES.indexOf(name) >= 0; }

  function scene(name) {
    if (!hasScene(name)) return '';
    return '<img class="art-scene" src="' + src('scene-' + name) + '" width="960" height="540" alt="" decoding="async" loading="lazy" />';
  }

  return { icon: icon, shop: shop, mini: mini, scene: scene, hasScene: hasScene, names: ICONS, scenes: SCENES };
})();
