/* 北越九日漫旅｜手繪圖示與插畫庫
   畫法：墨線＋刻意錯位的淡彩色塊，取自越南東湖木版年畫的套色感，並與路線水彩地圖同一組顏色。
   VN_ART.icon(名稱)     64×64 小圖示
   VN_ART.scene(名稱)    320×180 旅宿情境插畫（沒有可公開使用照片的飯店用這個，不冒充實景）
   VN_ART.band(名稱)     1440 寬的章節分隔長景 */
window.VN_ART = (function () {
  'use strict';

  var C = {
    rice: '#EDBE5C', riceDeep: '#D69A34', jade: '#86B8A8', jadeDeep: '#4F8C7D', sea: '#B4D8CF',
    red: '#D0684E', pink: '#EDB3A2', indigo: '#7F9CBC', paper: '#FFFAEE', coffee: '#A9744A', leaf: '#A9C08A'
  };

  function f(color, d) { return '<path fill="' + color + '" d="' + d + '"/>'; }
  function dot(color, x, y, r) { return '<circle fill="' + color + '" cx="' + x + '" cy="' + y + '" r="' + r + '"/>'; }
  function p(d) { return '<path d="' + d + '"/>'; }
  function c(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"/>'; }

  /* wash＝淡彩（會往右下錯位），ink＝墨線 */
  var ICONS = {
    /* 寧平：戴斗笠的船夫、稻田與石山 */
    sampan: {
      wash: f(C.jade, 'M31 38C32 24 36 12 42 12s7 12 11 26Z') + f(C.rice, 'M3 48c14-5 44-5 58 0v9H3Z') + f(C.rice, 'M13 29 22 20l9 9Z'),
      ink: p('M33 33c1-10 4-20 9-20s6 12 10 24') + p('M50 27c2-4 5-4 7 0 1 3 2 6 3 10') + p('M13 29 22 20l9 9c-5 2-13 2-18 0Z') +
        p('M18 31c-1 3-2 6-2 10M26 31c2 3 3 6 3 10') + p('M28 34 41 53') + p('M5 41c10 4 28 4 39 0-2 5-5 8-9 9H15c-5-1-8-4-10-9Z') + p('M4 57h12M22 58h14M46 56h13')
    },
    /* 下龍灣：帆船 */
    junk: {
      wash: f(C.red, 'M31 9c10 3 15 15 12 28H31Z') + f(C.pink, 'M27 16c-9 5-13 13-12 21h12Z') + f(C.sea, 'M3 50h58v8H3Z'),
      ink: p('M29 6v36') + p('M29 10c10 2 16 14 13 27H29') + p('M29 19l10-1M29 28l13-1') + p('M25 16c-8 5-12 13-11 21h11Z') + p('M25 25l-9 1M25 31l-11 1') +
        p('M7 42h45l-6 9H14Z') + p('M46 42v-5h5') + p('M3 57c4-3 7-3 10 0s7 3 10 0 7-3 10 0 7 3 10 0 7-3 10 0 5 2 8 1')
    },
    /* 河內老城：窄長的管屋 */
    oldtown: {
      wash: f(C.jade, 'M7 27l8-8 8 8v28H7Z') + f(C.rice, 'M23 15h17v40H23Z') + f(C.pink, 'M40 29l8-7 8 7v26H40Z'),
      ink: p('M7 55V27l8-8 8 8') + p('M23 55V15h17v40') + p('M21 15h21M26 15v-5h11v5') + p('M40 29l8-7 8 7v26') + p('M4 55h56') +
        p('M12 31h6v8h-6zM12 55V45h6v10') + p('M28 21h7v7h-7zM31.500 21v7M26 34h11M28 34v-1M35 34v-1M28 55V41h7v14') + p('M45 33h6v7h-6zM45 55v-9h6v9')
    },
    /* 百年白樓飯店 */
    palace: {
      wash: f(C.jadeDeep, 'M8 25l6-12h36l6 12Z') + f(C.paper, 'M7 25h50v30H7Z') + f(C.rice, 'M25 41h14v14H25Z') + f(C.jade, 'M12 30h6v8h-6zM46 30h6v8h-6z'),
      ink: p('M7 55V25h50v30') + p('M5 25h54M8 25l6-12h36l6 12') + p('M18 21v-3a3 3 0 0 1 6 0v3M40 21v-3a3 3 0 0 1 6 0v3M29 20v-4a3 3 0 0 1 6 0v4') +
        p('M12 30h6v8h-6zM23 30h5v7h-5zM36 30h5v7h-5zM46 30h6v8h-6z') + p('M12 44h6v7h-6zM46 44h6v7h-6z') + p('M26 55V46a6 6 0 0 1 12 0v9M22 42h20') + p('M3 55h58')
    },
    plane: {
      wash: f(C.sea, 'M6 46c0-6 8-8 11-4 3-6 13-5 14 2 6-1 9 7 3 9H11c-4 0-6-4-5-7Z') + '<g transform="rotate(48 34 28)">' + f(C.rice, 'M31 6c3 0 4 4 4 9v9l17 10v5l-17-5v10l5 4v4l-9-3-9 3v-4l5-4V34l-17 5v-5l17-10v-9c0-5 1-9 4-9Z') + '</g>',
      ink: '<g transform="rotate(48 34 28)">' + p('M34 4c3 0 4 4 4 9v9l17 10v5l-17-5v10l5 4v4l-9-3-9 3v-4l5-4V32l-17 5v-5l17-10v-9c0-5 1-9 4-9Z') + '</g>' + p('M5 40l8-5M9 52l10-7')
    },
    suv: {
      wash: f(C.jade, 'M5 43V33l9-2 7-10h22l9 10 7 3v9Z') + f(C.coffee, 'M25 14h13v7H25Z') + f(C.paper, 'M19 31l5-7h7v7ZM35 24h6l6 7H35Z'),
      ink: p('M11 43H5V33l9-2 7-10h22l9 10 7 3v9h-5M24 43h17') + p('M19 31l5-7h7v7ZM35 24h6l6 7H35Z') + c(17.5, 43.5, 6) + c(47.500, 43.500, 6) + c(17.500, 43.500, 1.500) + c(47.500, 43.500, 1.500) +
        p('M25 21v-7h13v7M29 14v-3h5v3') + p('M3 54h10M20 55h26M53 54h8')
    },
    /* 旅宿：茅草屋與椰子樹 */
    stay: {
      wash: f(C.rice, 'M4 33 24 15l20 18Z') + f(C.paper, 'M10 32h28v22H10Z') + f(C.leaf, 'M50 17c-8-3-12 1-12 5 5-2 8-2 12-1 3-2 8-1 11 2 0-5-4-9-11-6Z'),
      ink: p('M3 34 24 14l21 20') + p('M9 32v22h30V32') + p('M20 54V42h8v12M13 38h4v5h-4zM32 38h4v5h-4z') + p('M14 29l3-3M22 25l2-3M31 29l-2-3') +
        p('M50 54c2-12 2-24 0-34') + p('M50 20c-5-6-11-4-13 0M50 20c5-6 10-3 12 1M50 20c-5 0-8 3-9 8M50 20c4 1 7 4 7 9') + p('M3 54h58')
    },
    /* 廟宇：翹角屋簷 */
    temple: {
      wash: f(C.red, 'M6 22c8 0 12-4 14-10h24c2 6 6 10 14 10l-5 5H11Z') + f(C.red, 'M3 41c7 0 10-4 11-8h36c1 4 4 8 11 8l-4 3H7Z') + f(C.rice, 'M26 44h12v11H26Z'),
      ink: p('M5 22c8 0 13-4 15-11h24c2 7 7 11 15 11l-6 4H11Z') + p('M2 41c7 0 10-4 11-9h38c1 5 4 9 11 9l-5 3H7Z') + p('M18 26v6M46 26v6M27 26v6M37 26v6') +
        p('M12 44v11M52 44v11M22 44v11M42 44v11') + p('M27 55v-7a5 5 0 0 1 10 0v7') + p('M5 55h54M20 11c4-3 8-3 12 0 4-3 8-3 12 0')
    },
    kayak: {
      wash: f(C.jade, 'M34 30C35 15 40 8 46 8s9 10 12 24Z') + f(C.red, 'M3 44c14 9 44 9 58 0-14-4-44-4-58 0Z') + f(C.sea, 'M3 54h58v5H3Z'),
      ink: p('M39 24c1-9 4-15 8-15 5 0 8 12 11 26') + p('M3 43c14 9 44 9 58 0-14-4-44-4-58 0Z') + c(28, 22, 4.500) + p('M22 41c0-9 2-13 6-13s7 4 8 13') +
        p('M12 26l34 13') + p('M12 26c-4-4-7-4-8-2s2 5 8 2ZM46 39c5 0 9 3 8 5s-6 0-8-5Z') + p('M4 57c5-3 8-3 12 0s8 3 12 0 8-3 12 0 8 3 12 0 5-2 8-1')
    },
    /* 斗笠 */
    hat: {
      wash: f(C.rice, 'M5 40 32 13l27 27c-13 7-41 7-54 0Z'),
      ink: p('M5 40 32 12l27 28c-13 7-41 7-54 0Z') + p('M23 22c5 3 13 3 18 0M16 29c9 4 23 4 32 0M10 35c12 5 32 5 44 0') + p('M32 12v31M32 12 20 43M32 12l12 31') + p('M18 44c1 7 7 12 14 12s13-5 14-12') + p('M32 56c-3 2-4 4-4 6M32 56c3 2 4 4 4 6')
    },
    pho: {
      wash: f(C.paper, 'M7 32h50c0 12-8 20-18 21H25C15 52 7 44 7 32Z') + f(C.riceDeep, 'M9 32c5-7 41-7 46 0Z') + dot(C.leaf, 24, 30, 3) + dot(C.red, 35, 30, 3),
      ink: p('M7 32h50c0 12-8 20-18 21H25C15 52 7 44 7 32Z') + p('M24 53l-1 5h18l-1-5') + p('M11 32c5-6 37-6 42 0') + p('M41 27 58 9M46 28l16-16') +
        p('M17 21c-3-4 3-6 0-10M26 19c-3-4 3-6 0-10M35 20c-3-4 3-6 0-10') + p('M13 42c3 4 6 4 9 0 3 4 6 4 9 0 3 4 6 4 9 0 3 4 6 4 9 0')
    },
    /* 滴濾咖啡 */
    phin: {
      wash: f(C.indigo, 'M21 17h22v13H21Z') + f(C.coffee, 'M22 43h20l-2 14H24Z') + f(C.paper, 'M21 37h22v6H21Z'),
      ink: p('M20 30V18h24v12') + p('M15 31h34') + p('M18 18c2-5 26-5 28 0Z') + p('M30 13.500c0-4 4-4 4 0') + p('M19 34l3 23h20l3-23') + p('M22 43h20') + p('M32 35v3') + p('M25 22v4M32 22v4M39 22v4') + p('M8 57h48')
    },
    /* 陶瓷 */
    vase: {
      wash: f(C.jade, 'M26 9h12v7c0 5 13 9 13 22 0 10-7 15-12 17H25c-5-2-12-7-12-17 0-13 13-17 13-22Z'),
      ink: p('M24 9h16M26 9v7c0 5-13 9-13 22 0 10 7 15 12 17h14c5-2 12-7 12-17 0-13-13-17-13-22V9') + p('M26 17h12M16 29c10 4 22 4 32 0') +
        p('M32 47c-6-1-9-5-9-9 4 0 7 2 9 9Zm0 0c6-1 9-5 9-9-4 0-7 2-9 9Zm0 0c-4-5-4-9 0-13 4 4 4 8 0 13Z') + p('M23 55l-1 3h20l-1-3')
    },
    textile: {
      wash: f(C.indigo, 'M12 21h40v29c-3 4-6 4-9 0-3 4-7 4-10 0-3 4-7 4-10 0-3 4-8 4-11 0Z') + f(C.rice, 'M10 10h44v10H10Z'),
      ink: p('M12 10h40a5 5 0 0 1 0 10H12a5 5 0 0 1 0-10Z') + p('M12 20v30c3 4 7 4 10 0 3 4 7 4 10 0 3 4 7 4 10 0 3 4 7 4 10 0V20') + p('M17 32l5-6 5 6-5 6ZM27 32l5-6 5 6-5 6ZM37 32l5-6 5 6-5 6Z') + p('M13 43h38') + c(52, 15, 1.500)
    },
    /* 草本洗頭：蓮花與水盆 */
    spa: {
      wash: f(C.pink, 'M32 36c-14 0-18-8-18-13 6 0 9 2 11 4 0-7 3-12 7-15 4 3 7 8 7 15 2-2 5-4 11-4 0 5-4 13-18 13Z') + f(C.jade, 'M9 39h46c-2 11-11 17-23 17S11 50 9 39Z'),
      ink: p('M32 36c-6-5-8-10-8-14 0-5 4-9 8-12 4 3 8 7 8 12 0 4-2 9-8 14Z') + p('M32 36c-13 0-18-7-19-13 5-1 9 1 11 3M32 36c13 0 18-7 19-13-5-1-9 1-11 3') +
        p('M7 39h50M9 39c2 11 11 17 23 17s21-6 23-17') + p('M22 56l-2 4h24l-2-4') + p('M17 46c3 2 6 2 9 0s6-2 9 0 7 2 11 0')
    },
    museum: {
      wash: f(C.rice, 'M6 24 32 9l26 15Z') + f(C.paper, 'M10 28h44v22H10Z') + f(C.jade, 'M5 50h54v6H5Z'),
      ink: p('M5 24 32 8l27 16Z') + p('M9 28h46') + p('M13 28v20M18 28v20M29 28v20M35 28v20M46 28v20M51 28v20') + p('M7 48h50M4 55h56M7 48v7M57 48v7') + c(32, 18, 2.500)
    },
    /* 雙層纜車 */
    cable: {
      wash: f(C.red, 'M17 21h30a3 3 0 0 1 3 3v20a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V24a3 3 0 0 1 3-3Z') + f(C.sea, 'M3 54h58v5H3Z'),
      ink: p('M2 13 62 6') + p('M32 9.500V20M27 10l10-1') + p('M17 20h30a3 3 0 0 1 3 3v20a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V23a3 3 0 0 1 3-3Z') + p('M14 34h36') + p('M19 25h7v5h-7zM29 25h7v5h-7zM39 25h7v5h-7zM19 38h7v5h-7zM29 38h7v5h-7zM39 38h7v5h-7z') +
        p('M3 58c4-3 7-3 10 0s7 3 10 0 7-3 10 0 7 3 10 0 7-3 10 0 5 2 8 1')
    },
    /* 鐘乳石洞 */
    cave: {
      wash: f(C.jade, 'M4 56C4 26 15 8 32 8s28 18 28 48H49c0-18-6-29-17-29S15 38 15 56Z') + dot(C.rice, 34, 42, 6) + f(C.sea, 'M15 50h34v6H15Z'),
      ink: p('M4 56C4 26 15 8 32 8s28 18 28 48') + p('M14 56c0-10 1-15 4-20l2 7 3-13 4 12 3-16 4 18 3-14 4 10 2-6c5 6 7 12 7 22') + p('M20 51c3-2 6-2 9 0s6 2 9 0 5-2 7-1') + p('M12 27l4 3M50 23l-3 4')
    },
    gift: {
      wash: f(C.red, 'M9 25h46v9H9Z') + f(C.rice, 'M13 34h38v21H13Z'),
      ink: p('M9 25h46v9H9Z') + p('M13 34v21h38V34') + p('M28 25v30M36 25v30') + p('M32 25C27 10 13 12 17 20c2 4 9 5 15 5ZM32 25c5-15 19-13 15-5-2 4-9 5-15 5Z')
    },
    /* 星級餐點 */
    dine: {
      wash: f(C.rice, 'M9 46c0-15 10-24 23-24s23 9 23 24Z') + f(C.red, 'M32 4l2.500 5 5.500.8-4 3.900 1 5.500-5-2.600-5 2.600 1-5.500-4-3.900 5.500-.8Z'),
      ink: p('M9 46c0-15 10-24 23-24s23 9 23 24Z') + p('M4 50h56M9 50c1 4 4 6 8 6h30c4 0 7-2 8-6') + p('M16 41c1-7 5-11 10-13') + p('M32 3l2.500 5 5.500.8-4 3.900 1 5.500-5-2.600-5 2.600 1-5.500-4-3.900 5.500-.8Z')
    },
    passport: {
      wash: f(C.jadeDeep, 'M15 8h31a4 4 0 0 1 4 4v40a4 4 0 0 1-4 4H15Z') + dot(C.rice, 32, 27, 10),
      ink: p('M14 7h32a4 4 0 0 1 4 4v42a4 4 0 0 1-4 4H14Z') + p('M19 7v50') + c(34, 27, 10) + p('M24 27h20M34 17c-6 6-6 14 0 20 6-6 6-14 0-20Z') + p('M27 45h14M30 50h8')
    },
    /* 稻穗 */
    rice: {
      wash: f(C.rice, 'M31 33c-8-2-9-9-7-13 6 2 9 8 7 13ZM39 24c-7-4-7-10-4-14 6 4 7 9 4 14ZM35 32c5-6 12-6 15-3-3 6-10 7-15 3ZM43 22c5-6 11-5 14-2-3 6-10 6-14 2ZM25 42c-8 0-11-6-10-11 7 1 11 6 10 11ZM28 42c4-6 11-7 15-4-3 6-10 8-15 4Z'),
      ink: p('M14 60c3-19 14-36 34-48') + p('M29 33c-8-2-9-9-7-13 6 2 9 8 7 13ZM38 22c-6-4-6-10-3-14 6 4 6 9 3 14ZM34 30c5-6 12-6 15-3-3 6-10 7-15 3ZM42 20c5-6 11-5 14-2-3 6-10 6-14 2ZM23 42c-8 0-11-6-10-11 7 1 11 6 10 11ZM26 41c4-6 11-7 15-4-3 6-10 8-15 4Z') + p('M17 52C11 50 7 51 4 55')
    },
    suitcase: {
      wash: f(C.coffee, 'M9 21h46v33H9Z') + f(C.rice, 'M18 21h5v33h-5zM42 21h5v33h-5z'),
      ink: p('M12 20h40a4 4 0 0 1 4 4v26a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4V24a4 4 0 0 1 4-4Z') + p('M23 20v-6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6') + p('M17 20v34M22 20v34M42 20v34M47 20v34') + p('M27 38l5-6 5 6ZM14 54v4M50 54v4')
    },
    ticket: {
      wash: f(C.rice, 'M6 19h52v9a5 5 0 0 0 0 10v9H6v-9a5 5 0 0 0 0-10Z'),
      ink: p('M6 18h52v9a5 5 0 0 0 0 10v9H6v-9a5 5 0 0 0 0-10Z') + p('M42 22v3M42 29v3M42 36v3M42 42v1') + p('M13 39c2-9 5-13 8-13s4 5 6 8c1-3 3-4 5-2s3 4 4 7Z')
    },
    note: {
      wash: f(C.rice, 'M13 9h30l9 9v38H13Z'),
      ink: p('M13 8h29l10 10v39H13Z') + p('M42 8v10h10') + p('M21 28h22M21 36h22M21 44h13')
    }
  };

  function icon(name, cls) {
    var a = ICONS[name] || ICONS.hat;
    return (
      '<svg class="art-icon' + (cls ? ' ' + cls : '') + '" viewBox="0 0 64 64" aria-hidden="true" focusable="false">' +
        '<g class="art-wash" transform="translate(2.500 2)">' + a.wash + '</g>' +
        '<g class="art-ink">' + a.ink + '</g>' +
      '</svg>'
    );
  }

  /* ---------- 情境插畫零件 ---------- */
  /* 石灰岩塔：左側陡、右側帶一個肩 */
  function karstD(x, base, w, h) {
    function seg(a) { return 's' + a.map(function (v, k) { return Math.round(v * (k % 2 ? h : w) * 10) / 10; }).join(' '); }
    return 'M' + x + ' ' + base + 'c' + (w * 0.02) + ' ' + (-h * 0.5) + ' ' + (w * 0.05) + ' ' + (-h * 0.82) + ' ' + (w * 0.2) + ' ' + (-h * 0.91) +
      seg([0.2, -0.13, 0.31, -0.03]) + seg([0.1, 0.2, 0.15, 0.32]) + seg([0.17, 0, 0.21, 0.18]) + seg([0.09, 0.28, 0.13, 0.44]) + 'Z';
  }
  function karst(x, base, w, h, color, ink) {
    var d = karstD(x, base, w, h);
    return '<path fill="' + color + '" d="' + d + '"/>' +
      (ink ? '<path class="art-ink" transform="translate(-2 -1.500)" d="' + d.replace('Z', '') + 'M' + (x + w * 0.36) + ' ' + (base - h * 0.72) + 'c-2 ' + (h * 0.12) + '-3 ' + (h * 0.2) + '-2 ' + (h * 0.34) + 'M' + (x + w * 0.6) + ' ' + (base - h * 0.62) + 'c3 ' + (h * 0.1) + ' 3 ' + (h * 0.18) + ' 5 ' + (h * 0.3) + '"/>' : '');
  }
  function rect(x, y, w, h, color) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + color + '"/>'; }
  function ink(d) { return '<path class="art-ink" d="' + d + '"/>'; }
  function palm(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      f(C.leaf, 'M2-39c-14-9-24-3-26 5 9-3 17-3 26-1 8-5 18-4 25 3-1-12-12-17-25-7Z') +
      ink('M0 0c3-14 3-28 0-40M0-40c-9-9-20-6-24 2M0-40c8-10 19-7 23 1M0-40c-8 0-14 6-15 14M0-40c7 1 12 7 12 15') + '</g>';
  }
  function waves(y, x0, x1) {
    var d = 'M' + x0 + ' ' + y;
    for (var x = x0; x < x1; x += 24) d += 'q6-4 12 0t12 0';
    return ink(d);
  }
  function windows(x, y, cols, rows, dx, dy, w, h, color) {
    var out = '';
    for (var r = 0; r < rows; r++) for (var k = 0; k < cols; k++) out += rect(x + k * dx, y + r * dy, w, h, color);
    return out;
  }
  function stalks(y, x0, x1, step, h) {
    var d = '';
    for (var x = x0, i = 0; x < x1; x += step, i++) d += 'M' + x + ' ' + y + 'q' + (i % 2 ? 3 : -2) + ' ' + (-h * 0.6) + ' ' + (i % 2 ? 6 : 3) + ' ' + (-h);
    return ink(d);
  }
  function sky(top, sunX, sunY) { return rect(0, 0, 320, 180, top) + dot('#F6CE7B', sunX, sunY, 17) + dot('#FBE3AE', sunX, sunY, 11); }

  var SCENES = {
    /* 新式高樓、頂樓泳池、海灣 */
    hyatt: function () {
      return sky('#F3EBD6', 262, 42) + karst(4, 118, 70, 56, '#C4DAD0') + karst(58, 118, 54, 40, '#D3E2D8') + karst(236, 118, 84, 62, '#B5D2C7', true) +
        rect(0, 116, 320, 64, C.sea) + waves(134, 6, 100) + waves(150, 226, 310) +
        rect(121, 38, 82, 122, C.paper) + rect(121, 32, 82, 9, C.jade) + windows(129, 52, 5, 7, 15, 14, 9, 8, '#9CC5B8') +
        ink('M118 160V36h82v124M118 48h82M118 30h82v6M126 30v-8M126 22h16l-8-6ZM170 30v-7M162 23h16l-8-6Z') +
        rect(98, 146, 128, 18, C.rice) + ink('M95 162v-18h128v18M140 162v-10h36v10') + palm(82, 164, 0.9) + palm(242, 165, 0.8) + ink('M20 164h280');
    },
    /* 小島上的白色度假宮殿 */
    vinpearl: function () {
      return sky('#F6EAD3', 60, 40) + karst(-10, 112, 76, 50, '#CFE0D6') + karst(262, 112, 78, 66, '#B8D4C9', true) +
        rect(0, 110, 320, 70, C.sea) + f('#F0DDAE', 'M38 146c30-22 214-22 244 0-40 14-204 14-244 0Z') + f(C.leaf, 'M56 136c40-16 168-16 208 0Z') +
        rect(92, 84, 136, 46, C.paper) + rect(140, 66, 40, 64, C.paper) + f(C.jadeDeep, 'M88 84l8-12h40l4 12ZM180 84l4-12h40l8 12ZM136 66l24-22 24 22Z') +
        windows(99, 92, 3, 2, 13, 17, 7, 10, '#9CC5B8') + windows(188, 92, 3, 2, 13, 17, 7, 10, '#9CC5B8') + windows(147, 75, 2, 1, 17, 0, 9, 13, '#9CC5B8') +
        ink('M90 130V83h46M226 130V83h-46M136 130V65h46v65M86 83l8-12h42M230 83l-8-12h-42M132 65l26-23 26 23M158 42V32M152 130v-18a7 7 0 0 1 14 0v18') +
        palm(74, 136, 0.8) + palm(250, 136, 0.8) + ink('M36 146c30 14 218 14 248 0') + waves(162, 20, 120) + waves(168, 190, 300) +
        '<g transform="translate(232 154)">' + f(C.red, 'M2 4h34l-6 8H8Z') + ink('M0 2h36l-6 8H6ZM10 2l5-6h9l4 6') + '</g>';
    },
    /* 高樓與斜張大橋 */
    wyndham: function () {
      return sky('#F4E6CE', 170, 48) + karst(150, 116, 64, 46, '#CBDDD3') + karst(196, 116, 78, 62, '#B9D4C9', true) + rect(0, 114, 320, 66, C.sea) +
        ink('M116 116h204M196 116V48M282 116V48') + ink('M196 52l-66 64M196 62l-48 54M196 74l-30 42M196 52l42 64M196 66l26 50M282 52l-42 64M282 66l-26 50M282 52l40 60M282 66l30 50') +
        ink('M196 116v18M282 116v18') +
        rect(37, 30, 66, 134, C.paper) + f(C.indigo, 'M37 30c10-16 56-16 66 0Z') + windows(45, 42, 4, 9, 14, 12, 9, 6, '#A8BFD6') + rect(22, 144, 98, 20, C.rice) +
        ink('M34 164V28h66v136M34 28c10-16 56-16 66 0M19 164v-22h98v22M58 164v-12h18v12') + palm(132, 166, 0.75) + waves(148, 150, 300) + waves(162, 180, 310) + ink('M8 164h134');
    },
    /* 石山前的陽台小飯店 */
    lalita: function () {
      return sky('#F5EBD3', 52, 40) + karst(-14, 130, 104, 92, '#A9CCBF', true) + karst(214, 130, 120, 108, '#96C0B1', true) + karst(70, 130, 60, 44, '#CADDD2') +
        rect(0, 128, 320, 52, C.leaf) + rect(94, 58, 132, 92, C.paper) + f(C.red, 'M84 60l14-18h124l14 18Z') +
        rect(106, 70, 28, 30, '#9CC5B8') + rect(146, 70, 28, 30, '#9CC5B8') + rect(186, 70, 28, 30, '#9CC5B8') + rect(106, 112, 28, 38, C.rice) + rect(186, 112, 28, 38, C.rice) +
        ink('M91 150V58h132v92M80 58l15-18h124l15 18ZM103 68h28v32h-28zM143 68h28v32h-28zM183 68h28v32h-28zM117 68v32M157 68v32M197 68v32') +
        ink('M99 92h36v8H99zM139 92h36v8h-36zM179 92h36v8h-36zM143 150v-38h28v38M103 112h28v38M183 150v-38h28v38') +
        f(C.sea, 'M104 158h112l14 14H88Z') + ink('M102 156h112l14 14H86Z') + palm(72, 158, 1) + palm(252, 160, 0.95) + ink('M108 163q6-3 12 0t12 0M160 165q6-3 12 0t12 0');
    },
    /* 稻浪中的茅草小屋 */
    ricefields: function () {
      return sky('#F7E8C6', 246, 44) + karst(6, 112, 92, 78, '#A9CCBF', true) + karst(86, 112, 66, 48, '#C7DCD1') + karst(238, 112, 88, 60, '#B8D4C9', true) +
        rect(0, 110, 320, 70, '#F0CB73') + f('#E3B04A', 'M0 128c80-10 220 12 320-2v54H0Z') + f('#D69A34', 'M0 156c100-12 220 12 320 0v24H0Z') +
        rect(128, 86, 78, 40, C.paper) + f(C.coffee, 'M114 90l53-40 53 40Z') + rect(158, 98, 20, 28, '#9CC5B8') +
        ink('M125 126V88M203 126V88M110 89l54-41 54 41ZM128 78l8-6M150 70l6-9M176 66l6 8M196 82l6 4M155 126V97h20v29M165 97v29M134 98h12v12h-12zM184 98h12v12h-12z') +
        ink('M118 126h94M124 126v10M206 126v10') + stalks(146, 6, 118, 9, 13) + stalks(146, 218, 318, 9, 13) + stalks(172, 4, 318, 10, 15);
    },
    /* 花園泳池飯店 */
    hiddencharm: function () {
      return sky('#F3EAD4', 160, 38) + karst(-12, 122, 96, 74, '#A9CCBF', true) + karst(232, 122, 102, 88, '#9BC3B5', true) +
        rect(0, 120, 320, 60, C.leaf) + rect(72, 74, 176, 54, C.paper) + f(C.rice, 'M64 76l12-14h168l12 14Z') + windows(82, 84, 8, 2, 20, 21, 12, 13, '#9CC5B8') +
        ink('M69 128V74h176v54M60 74l13-14h168l13 14ZM69 101h176M146 60V48h24v12M146 48l12-9 12 9Z') +
        f(C.sea, 'M84 138c34-10 118-10 152 0 26 10 4 30-30 28-30-4-62-4-92 0-34 2-56-18-30-28Z') + ink('M82 136c34-10 118-10 152 0 26 10 4 30-30 28-30-4-62-4-92 0-34 2-56-18-30-28Z') +
        ink('M112 146q6-3 12 0t12 0M172 150q6-3 12 0t12 0') + palm(44, 164, 1.1) + palm(280, 166, 1.1) +
        '<g transform="translate(262 146)">' + f(C.red, 'M-16 0a16 13 0 0 1 32 0Z') + ink('M-18-1a16 13 0 0 1 32 0ZM-2-1v22') + '</g>';
    },
    /* 老城窄巷旅館 */
    lasiesta: function () {
      return rect(0, 0, 320, 180, '#F5E7CB') + dot('#F6CE7B', 52, 40, 15) +
        rect(14, 74, 50, 90, C.jade) + rect(64, 44, 56, 120, '#F2D48C') + rect(120, 24, 80, 140, C.paper) + rect(200, 58, 54, 106, C.pink) + rect(254, 82, 52, 82, '#C9DDD2') +
        f(C.jadeDeep, 'M116 24l10-13h70l10 13Z') + f(C.red, 'M10 76l29-18 29 18ZM250 84l29-18 29 18Z') + windows(130, 38, 3, 3, 23, 30, 14, 20, '#9CC5B8') + windows(74, 58, 2, 3, 22, 28, 13, 18, '#8FB3A6') + windows(210, 72, 2, 2, 22, 28, 13, 18, '#8FB3A6') +
        f(C.red, 'M122 134h76l6 12h-88Z') +
        ink('M12 164V74M62 164V42h56M118 164V22h80v142M198 56h54v108M252 80h52v84M112 22l11-13h70l11 13ZM6 74l31-18 27 16M252 80l25-16 29 18') +
        ink('M127 62h72M127 92h72M127 122h72M118 132h80l6 12h-90ZM146 164v-18h26v18M159 146v18M26 90h22v20H26zM28 164v-34h20v34M266 96h24v18h-24zM268 164v-32h22v32M84 164v-24h18v24') +
        '<g transform="translate(108 112)">' + f(C.red, 'M-6 0a6 8 0 1 0 12 0a6 8 0 1 0-12 0') + ink('M-1-10V-20M-7-1a6 8 0 1 0 12 0a6 8 0 1 0-12 0M-1 7v7') + '</g>' +
        '<g transform="translate(210 112)">' + f(C.red, 'M-6 0a6 8 0 1 0 12 0a6 8 0 1 0-12 0') + ink('M-1-10V-20M-7-1a6 8 0 1 0 12 0a6 8 0 1 0-12 0M-1 7v7') + '</g>' + ink('M0 164h320');
    }
  };

  function scene(name) {
    var fn = SCENES[name];
    if (!fn) return '';
    return '<svg class="art-scene" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' + fn() + '</svg>';
  }

  /* ---------- 章節長景 ---------- */
  /* 固定亂數：每次開頁長得一樣 */
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

  function karstRow(seed, base, minH, maxH, minW, maxW, gap) {
    var r = rng(seed), d = '', x = -30;
    while (x < 1470) {
      var w = minW + r() * (maxW - minW);
      var h = minH + r() * r() * (maxH - minH);
      d += karstD(Math.round(x), base, Math.round(w), Math.round(h));
      x += w * (0.62 + r() * gap);
    }
    return d;
  }
  function boat(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="art-bob">' + ICONS.sampan_boat + '</g></g>';
  }
  ICONS.sampan_boat = f(C.rice, 'M17 12 26 3l9 9Z') + f(C.coffee, 'M4 27c12 5 34 5 46 0-3 6-6 8-10 8H14c-4 0-7-2-10-8Z') +
    '<g class="art-ink">' + p('M16 11l9-9 9 9c-5 2-13 2-18 0ZM21 13c-2 4-3 8-3 13M29 13c2 4 3 8 3 13M31 17l14 24') + p('M2 25c12 5 34 5 46 0-3 6-6 8-10 8H12c-4 0-7-2-10-8Z') + '</g>';

  var BANDS = {
    /* 首屏下緣：紙色石山與小船，把照片接進頁面 */
    karst: function () {
      var far = [[-20, 96, 62], [52, 80, 44], [236, 74, 40], [560, 90, 46], [640, 70, 34], [838, 92, 70], [1010, 120, 96], [1236, 96, 74], [1392, 90, 90]];
      var near = [[128, 104, 74], [902, 118, 100], [1108, 134, 118], [1320, 104, 78]];
      return { h: 150, body:
        far.map(function (k) { return karst(k[0], 134, k[1], k[2], '#BCD6CB', true); }).join('') +
        near.map(function (k) { return karst(k[0], 138, k[1], k[2], '#86B8A8', true); }).join('') +
        '<path fill="#FAF8F4" d="M0 126c120-8 220 8 380 3s280-12 460-3 420 8 600-2v26H0Z"/>' +
        ink('M150 138q8-4 16 0t16 0M700 134q8-4 16 0t16 0M1180 139q8-4 16 0t16 0') + boat(932, 88, 1.25) + boat(156, 97, 0.95) };
    },
    /* 稻浪 */
    rice: function () {
      var r = rng(41), s = '';
      for (var x = 4; x < 1440; x += 9 + r() * 8) {
        var h = 26 + r() * 30, b = r() > 0.5 ? 1 : -1, X = Math.round(x), T = Math.round(78 - h);
        s += '<path class="art-ink" d="M' + X + ' 84q' + (b * 2) + ' ' + Math.round(-h * 0.6) + ' ' + (b * 9) + ' ' + Math.round(-h) + '"/>';
        for (var g = 0; g < 4; g++) s += '<ellipse fill="' + (g % 2 ? C.riceDeep : C.rice) + '" cx="' + (X + b * (9 + g * 1.500 - (g % 2) * 5)) + '" cy="' + (T + 4 + g * 6) + '" rx="2.400" ry="4.600" transform="rotate(' + (b * (18 + g * 6)) + ' ' + (X + b * 9) + ' ' + (T + 4 + g * 6) + ')"/>';
      }
      return { h: 84, body: s };
    },
    /* 河內街景：管屋、龜塔、教堂、電線 */
    hanoi: function () {
      var r = rng(97), s = '', cols = [C.rice, C.jade, C.pink, C.paper, C.sea, '#F2D48C'], x = 0;
      while (x < 1440) {
        if (Math.abs(x - 420) < 26) {
          s += '<g transform="translate(' + x + ' 0)">' + rect(12, 44, 26, 86, '#D8CDB8') + rect(66, 44, 26, 86, '#D8CDB8') + rect(36, 70, 32, 60, '#E5DBC8') +
            ink('M10 130V42h26v88M64 130V42h26v88M10 42l4-8M36 42l-4-8M64 42l4-8M90 42l-4-8M36 68h28M16 54h14v14H16zM70 54h14v14H70zM16 82h14M70 82h14M50 68V52M45 57h10M42 130v-24a8 8 0 0 1 16 0v24M43 88a7 7 0 1 0 14 0a7 7 0 1 0-14 0') + '</g>';
          x += 104; continue;
        }
        if (Math.abs(x - 1010) < 26) {
          s += '<g transform="translate(' + x + ' 0)">' + f(C.leaf, 'M4 130c10-12 112-12 124 0Z') + rect(32, 92, 66, 30, '#E8DDC4') + rect(44, 68, 42, 24, '#E8DDC4') + rect(54, 48, 22, 20, '#E8DDC4') + f(C.red, 'M48 48l17-14 17 14Z') +
            ink('M30 122V90h68v32M42 90V66h44v24M52 66V46h24v20M46 46l18-15 18 15ZM38 122v-14a6 6 0 0 1 12 0v14M58 122v-14a6 6 0 0 1 12 0v14M78 122v-14a6 6 0 0 1 12 0v14M50 86v-8a5 5 0 0 1 10 0v8M68 86v-8a5 5 0 0 1 10 0v8') + '</g>';
          x += 132; continue;
        }
        var w = 28 + Math.round(r() * 20), h = 42 + Math.round(r() * 58), top = 130 - h, col = cols[Math.floor(r() * cols.length)], roof = r();
        s += rect(x + 2, top + 2, w, h, col);
        var d = 'M' + x + ' 130V' + top + 'h' + w + 'V130';
        if (roof > 0.6) { s += f(C.red, 'M' + (x - 1) + ' ' + (top + 2) + 'l' + (w / 2 + 3) + '-13 ' + (w / 2 + 3) + ' 13Z'); d += 'M' + (x - 3) + ' ' + top + 'l' + (w / 2 + 3) + '-13 ' + (w / 2 + 3) + ' 13Z'; }
        else if (roof > 0.3) d += 'M' + (x + 5) + ' ' + top + 'v-7h' + (w - 10) + 'v7';
        for (var y = top + 9; y < 100; y += 21) d += 'M' + (x + 6) + ' ' + y + 'h' + (w - 12) + 'v11h-' + (w - 12) + 'ZM' + (x + w / 2) + ' ' + y + 'v11';
        d += 'M' + (x + w / 2 - 6) + ' 130v-15h12v15';
        s += ink(d);
        x += w + 1;
      }
      s += ink('M0 130h1440M0 40c200 26 330 24 420 10M524 50c150 30 330 30 490 14M1140 60c110 20 210 16 300-4');
      return { h: 132, body: s };
    },
    /* 頁尾：夜航 */
    night: function () {
      var lamps = '', r = rng(311);
      for (var i = 0; i < 34; i++) lamps += dot('rgba(237,190,92,' + (0.25 + r() * 0.5).toFixed(2) + ')', Math.round(r() * 1440), Math.round(8 + r() * 70), (0.8 + r()).toFixed(1));
      function lit(x, y, s) {
        return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="art-bob">' +
          f('#C98A4B', 'M2 38h58l-7 11H10Z') + f('#B5533B', 'M29 4c10 3 16 16 13 30H29Z') + f('#8F4534', 'M25 11C16 17 12 26 13 34h12Z') + dot('#FFE4B3', 18, 43, 1.800) + dot('#FFE4B3', 29, 43, 1.800) + dot('#FFE4B3', 40, 43, 1.800) + '</g></g>';
      }
      return { h: 170, body: lamps + dot('#F4DDA6', 1180, 44, 20) + dot('#122E2A', 1189, 38, 18) +
        '<path fill="#1C433C" d="' + karstRow(73, 170, 60, 150, 60, 130, 1.0) + '"/><path fill="#17372F" d="' + karstRow(157, 170, 40, 104, 50, 112, 1.2) + '"/>' +
        '<path fill="#122E2A" d="M0 150c160-8 300 8 480 2s300-10 480 0 320 6 480-2v22H0Z"/>' + lit(640, 104, 1) + lit(300, 122, 0.6) };
    }
  };

  function band(name) {
    var b = BANDS[name]();
    return '<svg viewBox="0 0 1440 ' + b.h + '" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">' + b.body + '</svg>';
  }

  return { icon: icon, scene: scene, band: band, hasScene: function (n) { return !!SCENES[n]; }, names: Object.keys(ICONS).filter(function (n) { return n !== 'sampan_boat'; }), scenes: Object.keys(SCENES) };
})();
