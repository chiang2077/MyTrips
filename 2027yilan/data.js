// 2027 北海岸 × 宜蘭三日慢旅｜給老婆的 2 選 1 提案資料
window.YILAN_DATA = (function () {
  'use strict';

  function mapsSearch(q) {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
  }

  function hotelsSearch(q, checkin, checkout) {
    // 預填入住日期與 2 位成人（Google 飯店中文介面）
    return (
      'https://www.google.com/travel/hotels?hl=zh-TW&gl=TW&curr=TWD&q=' +
      encodeURIComponent(q + ' ' + checkin + ' 至 ' + checkout)
    );
  }

  var STAYS = {
    greenbay: {
      id: 'greenbay',
      region: 'northcoast',
      area: '萬里・翡翠灣',
      name: '群策翡翠灣溫泉飯店',
      rating: '4.1',
      reviews: '約 2,000+ 則',
      priceMin: 3800,
      priceMax: 4800,
      priceMid: 4300,
      priceLabel: '3,800–4,800 元／晚',
      priceNote: '週一～四海景雙人房參考價（2/10 收假夜請再確認官網是否已回平日價）',
      view: '高樓層面翡翠灣無敵海景、可看日出',
      onsen: '館內「海之戀風呂」男女裸湯溫泉',
      parking: '附設免費停車場・距龜吼漁港 5 分鐘',
      toYuanshao: '隔天沿台 2 線南下進宜蘭最順路',
      highlight: '北海岸少見同時擁有「正面海景＋館內溫泉裸湯」又壓在 5,000 元內的飯店。',
      caveat: '屬較具歷史的度假飯店翻修，房型務必選「海景雙人房」體驗最佳。',
      officialUrl: 'https://www.ctgreenbay.com.tw/',
      hotelsUrl: hotelsSearch('群策翡翠灣溫泉飯店', '2027-02-10', '2027-02-11'),
      mapsUrl: mapsSearch('群策翡翠灣溫泉飯店'),
      lat: 25.1886,
      lng: 121.6852
    },
    inhouse: {
      id: 'inhouse',
      region: 'northcoast',
      area: '萬里・野柳',
      name: '薆悅酒店野柳渡假館',
      rating: '4.2',
      reviews: '8,600+ 則',
      priceMin: 3800,
      priceMax: 4800,
      priceMid: 4200,
      priceLabel: '3,800–4,800 元／晚',
      priceNote: '平日豪華海景雙人房參考價（標準街景房約 3,000–3,800 元）',
      view: '豪華海景雙人房直望野柳岬灣與海港',
      onsen: '無溫泉（泡湯留給第 2 晚宜蘭礁溪）',
      parking: '附設室內停車場・對面即野柳地質公園',
      toYuanshao: '距龜吼漁港 3 分鐘，隔天順接台 2 線',
      highlight: '設備新穎舒適、早餐豐富口碑佳，不執著第一晚泡湯的話住起來最現代。',
      caveat: '主打親子客群，館內公設較熱鬧；要看海務必指定「雙人海景房」。',
      officialUrl: 'https://yehliu.inhousehotel.com/',
      hotelsUrl: hotelsSearch('薆悅酒店野柳渡假館', '2027-02-10', '2027-02-11'),
      mapsUrl: mapsSearch('薆悅酒店野柳渡假館'),
      lat: 25.2059,
      lng: 121.6902
    },
    justsleep: {
      id: 'justsleep',
      region: 'yilan',
      area: '宜蘭・礁溪核心',
      name: '捷絲旅宜蘭礁溪館',
      rating: '4.5',
      reviews: '9,300+ 則',
      priceMin: 3500,
      priceMax: 4600,
      priceMid: 4000,
      priceLabel: '3,500–4,600 元／晚',
      priceNote: '週一～四平日雙人房參考價（含豐盛早餐與迎賓茶點）',
      view: '房內超大半露天景觀湯池＋大面採光窗',
      onsen: '房內大湯池 ＋ 館內男女裸湯大浴場 ＋ 露天風呂',
      parking: '附設停車場・步行 5 分鐘逛礁溪商圈',
      toYuanshao: '開車到猿燒宜蘭店約 15 分鐘（小酌叫車輕鬆）',
      highlight: '晶華集團旗下高口碑，同價位中房內湯池最大、早餐三星蔥油餅與咖啡茶點都很加分。',
      caveat: '位在市區中心，窗外以市景／遠山為主，想看海可改選烏石港 OA Hotel。',
      officialUrl: 'https://www.justsleephotels.com/jiaoxi/ch',
      hotelsUrl: hotelsSearch('捷絲旅宜蘭礁溪館', '2027-02-10', '2027-02-12'),
      mapsUrl: mapsSearch('捷絲旅宜蘭礁溪館'),
      lat: 24.8303,
      lng: 121.7717
    },
    hotelpin: {
      id: 'hotelpin',
      region: 'yilan',
      area: '宜蘭・礁溪溫泉公園旁',
      name: '品文旅礁溪',
      rating: '4.4',
      reviews: '6,200+ 則',
      priceMin: 2800,
      priceMax: 3900,
      priceMid: 3350,
      priceLabel: '2,800–3,900 元／晚',
      priceNote: '平日雙人房參考價（雲朗集團，CP 值極高）',
      view: '高樓層房型視野開闊，可望蘭陽平原或山景',
      onsen: '房內獨立溫泉池 ＋ 戶外溫泉 SPA 水療池',
      parking: '附設停車場・近礁溪轉運站與溫泉公園',
      toYuanshao: '開車到猿燒宜蘭店約 15 分鐘',
      highlight: '現代文青質感、整潔度高，每層樓有義大利氣泡水機，還附免費手工豆花下午茶與宵夜點心。',
      caveat: '響應環保不提供一次性拋棄式備品，需自備牙刷牙膏。',
      officialUrl: 'https://www.hotel-pin.com/',
      hotelsUrl: hotelsSearch('品文旅礁溪', '2027-02-10', '2027-02-12'),
      mapsUrl: mapsSearch('品文旅礁溪'),
      lat: 24.8318,
      lng: 121.7746
    },
    vasty: {
      id: 'vasty',
      region: 'yilan',
      area: '宜蘭・礁溪溫泉公園旁',
      name: '誠闊礁溪渡假飯店',
      rating: '4.3',
      reviews: '2,400+ 則',
      priceMin: 2800,
      priceMax: 3900,
      priceMid: 3300,
      priceLabel: '2,800–3,900 元／晚',
      priceNote: '平日雙人房參考價（含早餐與 24 小時輕食茶點吧）',
      view: '純白北歐簡約風，每間房配大面窗景看山景或市景',
      onsen: '房內獨立寬敞溫泉浴池 ＋ 頂樓戲水池',
      parking: '附設停車場・鄰近湯圍溝與轉運站',
      toYuanshao: '開車到猿燒宜蘭店約 15 分鐘',
      highlight: '氛圍安靜不吵雜、採光通透，非常適合夫妻連住放空、泡湯看書。',
      caveat: '沒有大型露天大眾裸湯，主打在房內安靜獨享溫泉。',
      officialUrl: 'https://www.vasty-hotels.com/',
      hotelsUrl: hotelsSearch('誠闊礁溪渡假飯店', '2027-02-10', '2027-02-12'),
      mapsUrl: mapsSearch('誠闊礁溪渡假飯店'),
      lat: 24.8311,
      lng: 121.7753
    },
    oahotel: {
      id: 'oahotel',
      region: 'yilan',
      area: '宜蘭・頭城烏石港',
      name: '烏石港 OA Hotel',
      rating: '4.2',
      reviews: '2,200+ 則',
      priceMin: 3000,
      priceMax: 3900,
      priceMid: 3450,
      priceLabel: '3,000–3,900 元／晚',
      priceNote: '平日海景雙人房參考價（頭城看海高 CP 值）',
      view: '海景第一排眺望太平洋與龜山島，過馬路即外澳沙灘',
      onsen: '頂樓「海景露天風呂」（付費／依專案附贈）',
      parking: '附設大型免費停車場・就在烏石港旁',
      toYuanshao: '開車到猿燒宜蘭店約 25 分鐘',
      highlight: '想在宜蘭醒來就看到龜山島海景、又想連住兩晚輕鬆壓在 4,000 元內的首選。',
      caveat: '房內沒有溫泉池（要上頂樓泡露天風呂）；晚上附近較清靜，吃宵夜不如礁溪熱鬧。',
      officialUrl: 'https://www.oahotels.com.tw/',
      hotelsUrl: hotelsSearch('OA Hotel 連大烏石港度假村', '2027-02-10', '2027-02-12'),
      mapsUrl: mapsSearch('OA Hotel 連大烏石港度假村'),
      lat: 24.8726,
      lng: 121.8409
    }
  };

  var YUANSHAO = {
    yilan: {
      id: 'yilan',
      name: '猿燒日本料理（宜蘭店）',
      aka: '原猿燒酒居・近宜蘭火車站',
      address: '宜蘭市幸福路 96 號',
      phone: '03-932-8731',
      hours: '11:30–14:30、17:30–21:30（週一、二公休）',
      driveFromJiaoxi: '距礁溪飯店約 15–20 分鐘',
      signature: '毛毛蟲壽司、黑嚕嚕（墨魚炸花枝）、自製炸麻糬、無菜單或單點皆可',
      tip: '2/11（週四）正常營業。離礁溪最近，若想點清酒小酌，搭計程車或台鐵一站回飯店最省事。',
      mapsUrl: mapsSearch('猿燒日本料理 宜蘭市幸福路96號'),
      lat: 24.7565,
      lng: 121.7569
    },
    luodong: {
      id: 'luodong',
      name: '猿燒季節料理（羅東店）',
      aka: '近羅東運動公園・現流海魚口碑店',
      address: '羅東鎮復興路一段 115 號',
      phone: '03-955-8656',
      hours: '11:30–14:00、17:30–20:30（週一、二公休）',
      driveFromJiaoxi: '距礁溪飯店約 25–30 分鐘',
      signature: '產地直送現流海魚、招牌「圖鑑級綜合生魚片」',
      tip: '2/11（週四）正常營業。重要：招牌綜合生魚片通常需於「前一日電話預訂」，現場臨時不易吃到。',
      mapsUrl: mapsSearch('猿燒季節料理 羅東鎮復興路一段115號'),
      lat: 24.6828,
      lng: 121.7634
    }
  };

  var PLANS = {
    A: {
      id: 'A',
      badge: '方案 A',
      title: '北海岸 1 晚 ＋ 宜蘭 1 晚',
      subtitle: '順遊不回頭・兩種海景與溫泉一次收齊',
      pitch: '把三芝、石門、金山、萬里這段北海岸慢慢喝透看透，隔天沿台 2 線東北角一路向南進宜蘭吃猿燒，完全不走回頭路。',
      nightsLabel: '2/10 住北海岸萬里（1 晚）＋ 2/11 住宜蘭礁溪（1 晚）',
      driveSummary: '約 4.5 小時分三天開（全程順向零回頭）',
      luggageSummary: '2/11 早上需收一次行李、11:00 退房換飯店',
      rainSummary: '中等，北海岸若遇雨改以「海景房泡湯＋室內落地窗咖啡」應對',
      bestFor: '很想慢慢泡在三芝～金山海景咖啡、不想第一天傍晚就急著拉車到宜蘭',
      pros: [
        '動線最完美：台北 → 北海岸 → 東北角 → 宜蘭 → 雪隧回台北，一圈零重疊',
        '2/10 喝完北海岸咖啡直接入住看海泡湯，不用摸黑開濱海公路',
        '一次體驗「萬里海景溫泉」與「礁溪美人湯」兩種不同風情'
      ],
      tradeoffs: [
        '2/11 早上得整理一次行李換住宿，比連住少一點賴床感',
        '若 2/10–11 北海岸剛好東北季風下大雨，戶外散步時間會縮短'
      ],
      defaultStays: { n1: 'greenbay', n2: 'justsleep' },
      staySlots: [
        { key: 'n1', label: '第 1 晚｜2/10（週三）北海岸', region: 'northcoast', options: ['greenbay', 'inhouse'] },
        { key: 'n2', label: '第 2 晚｜2/11（週四）宜蘭', region: 'yilan', options: ['justsleep', 'hotelpin', 'vasty', 'oahotel'] }
      ],
      routeCoords: [
        [25.0478, 121.5170], // 台北出發
        [25.2528, 121.4712], // 三芝淺水灣
        [25.2913, 121.5476], // 石門老梅
        [25.2286, 121.6481], // 金山中角灣／獅頭山
        [25.1886, 121.6852], // 萬里翡翠灣（宿）
        [25.1282, 121.9234], // 鼻頭角
        [25.0072, 122.0022], // 三貂角燈塔
        [24.8726, 121.8409], // 頭城外澳／烏石港
        [24.8303, 121.7717], // 礁溪溫泉（宿）
        [24.7565, 121.7569]  // 宜蘭猿燒
      ],
      days: [
        {
          day: 1,
          date: '2/10',
          weekday: '週三',
          dateNote: '春節收假日・順向反車流',
          title: '北海岸咖啡放空、住萬里看海泡湯',
          lead: '上午從台北輕鬆出發，挑 1–2 間有大面室內海景窗的咖啡廳發呆看浪，傍晚就近入住萬里，晚餐去龜吼漁港吃現流海鮮。',
          photo: 'img/shimen.webp',
          photoCaption: '北海岸石門海岸線',
          photoAlt: '新北石門北海岸的礁岩與海景',
          staySlot: 'n1',
          stops: [
            {
              time: '10:30',
              name: '台北自駕出發，直奔三芝／石門海岸',
              desc: '2/10 是春節連假最後一天，大部分人忙著北上收假，往北海岸反而輕鬆。',
              transit: '台北 → 三芝／石門約 50 分',
              tag: '順向出發'
            },
            {
              time: '11:30',
              name: '北海岸海景咖啡廳放空（挑 1～2 間）',
              desc: '優先挑室內有大片落地窗又好停車的店：三芝「我們在海邊」（需預約）、石門「白日夢 Tea & Café」（老梅國小舊址最好停）或金山「靠北過日子」。',
              rainTip: '2 月東北季風偏涼，坐室內窗邊看海浪拍岸最舒服。',
              mapQuery: '白日夢 Tea & Café 新北石門',
              tag: '喝咖啡看海'
            },
            {
              time: '15:30',
              name: '金山獅頭山散步 或 飯店 Check-in 泡湯',
              desc: '天氣好可到獅頭山公園看燭台雙嶼、中角灣吹海風；若飄雨就提早進飯店看翡翠灣海景、先泡第一輪溫泉。',
              mapQuery: '金山獅頭山公園 燭台雙嶼',
              photo: 'img/jinshan.webp',
              photoCaption: '金山燭台雙嶼海景'
            },
            {
              time: '18:00',
              name: '龜吼漁港晚餐：當季現流海鮮',
              desc: '距離萬里飯店車程僅 3～5 分鐘，挑一家海產店點清蒸鮮魚、小卷、炒海瓜子，吃完回房看夜海休息。',
              mapQuery: '龜吼漁港',
              tag: '吃海鮮'
            }
          ]
        },
        {
          day: 2,
          date: '2/11',
          weekday: '週四',
          dateNote: '開工平日・清幽不塞車',
          title: '北海岸＆東北角慢遊看海 → 宜蘭猿燒',
          lead: '開工日路上人潮全退！沿台 2 線濱海公路一路向南，經過鼻頭角、三貂角與頭城看太平洋與龜山島，傍晚入住礁溪、晚上吃重頭戲「猿燒」。',
          photo: 'img/bitou.webp',
          photoCaption: '東北角鼻頭角山海稜線',
          photoAlt: '新北瑞芳鼻頭角海岸與太平洋景色',
          staySlot: 'n2',
          stops: [
            {
              time: '10:30',
              name: '退房出發，萬里山海芳園喝杯早咖啡',
              desc: '睡飽吃飯店早餐，若想在北海岸多停一站，「山海芳園」附免費停車場、室內窗外就是礁岩海景。',
              mapQuery: '山海芳園景觀咖啡廳',
              transit: '萬里 → 鼻頭角約 35 分'
            },
            {
              time: '12:30',
              name: '台 2 線濱海慢開：鼻頭角／三貂角／頭城海景午茶',
              desc: '順路欣賞東北角最美海岸線，可停靠三貂角燈塔拍照，或直接開到頭城「九號咖啡石城館」／「滿山望海」配龜山島海景喝下午茶。',
              transit: '鼻頭角 → 頭城約 55 分',
              mapQuery: '三貂角燈塔',
              photo: 'img/sandiaojiao.webp',
              photoCaption: '三貂角燈塔看太平洋',
              tag: '台 2 線看海'
            },
            {
              time: '15:30',
              name: '宜蘭飯店 Check-in、放行李稍歇',
              desc: '進礁溪或頭城飯店辦理入住，先換輕裝或泡個短湯洗去車程疲勞。',
              transit: '頭城 → 礁溪約 15 分'
            },
            {
              time: '18:00',
              name: '重頭戲晚餐：宜蘭「猿燒」',
              desc: '2/11 週四正常營業！吃招牌毛毛蟲壽司、黑嚕嚕、炸麻糬（宜蘭店），或現流海魚與預約綜合生魚片（羅東店）。餐後回飯店泡美人湯收尾。',
              mapQuery: '猿燒日本料理 宜蘭市幸福路96號',
              tag: '必預約晚餐'
            }
          ]
        },
        {
          day: 3,
          date: '2/12',
          weekday: '週五',
          dateNote: '平日錯峰・15:00 前北返順暢',
          title: '睡到自然醒、宜蘭質感午餐、慢慢回台北',
          lead: '完全不趕行程！早起再泡一次晨湯，退房後吃一頓高口碑宜蘭午餐，買點伴手禮，下午趁週五下班車潮前輕鬆過雪隧回家。',
          photo: 'img/jiaoxi.webp',
          photoCaption: '礁溪溫泉鄉慢早晨',
          photoAlt: '宜蘭礁溪溫泉與蘭陽晨景',
          staySlot: null,
          stops: [
            {
              time: '10:30',
              name: '睡到自然醒・退房前最後一泡',
              desc: '享受無壓力的飯店早餐與房內溫泉池，11:00 從容退房。',
              tag: '自然醒'
            },
            {
              time: '11:45',
              name: '宜蘭質感午餐（二選一推薦）',
              desc: '首推礁溪「里海咖啡」（現流鮮魚定食、烤魚與生魚片，門口大停車場且離交流道 10 分鐘，建議預約）；或「光鮮生活美食館」（個人海鮮套餐，好停車）。',
              mapQuery: '里海咖啡 宜蘭礁溪',
              tag: '好停車午餐'
            },
            {
              time: '13:45',
              name: '順買伴手禮 → 走國道五號慢慢回台北',
              desc: '順路帶奶凍捲或三星蔥蛋捲，14:30 前進雪隧避開週五傍晚車潮，約 1 小時舒服回到台北。',
              transit: '礁溪 → 台北約 55–65 分'
            }
          ]
        }
      ]
    },

    B: {
      id: 'B',
      badge: '方案 B',
      title: '2/10 直進宜蘭・連住 2 晚',
      subtitle: '不換房零打包・真正睡到自然醒的慢旅',
      pitch: '2/10 白天一樣在北海岸喝咖啡放空，傍晚順路開進宜蘭連住 2 晚！行李攤開兩天不用收，2/11 睡飽泡完早湯再去頭城外澳或南方澳看海、晚上吃猿燒。',
      nightsLabel: '2/10～2/11 連住同一間宜蘭飯店（礁溪溫泉 或 頭城海景，2 晚）',
      driveSummary: '約 4 小時分三天開（Day 2 看海改走頭城／南方澳，不回頭開回金山）',
      luggageSummary: '完全不換房！行李放好兩天不動，渡假鬆弛感最高',
      rainSummary: '較高，宜蘭溫泉與市區咖啡甜點室內備案豐富，下雨也不掃興',
      bestFor: '最討厭收拾行李換飯店、想要 2/11 早上完全無退房壓力好好賴床泡湯',
      pros: [
        '行李攤開連住兩晚，2/11 不用趕 11:00 退房，真正做到兩天都自然醒',
        '2/10 白天北海岸咖啡照樣去，只是把「看海第二段」換成宜蘭頭城／南方澳',
        '宜蘭雨天備案多、溫泉與美食集中，2 月東北季風季節體感最穩'
      ],
      tradeoffs: [
        '2/10 下午需多開約 1.5 小時台 2 線（或走國 5）從北海岸進宜蘭',
        '2/11 不適合再回頭開去金山／石門（單程 1.5 小時太折騰），看海改在宜蘭海岸線'
      ],
      defaultStays: { n1: 'justsleep', n2: 'justsleep' },
      staySlots: [
        { key: 'both', label: '連住 2 晚｜2/10（週三）＆ 2/11（週四）宜蘭', region: 'yilan', options: ['justsleep', 'hotelpin', 'vasty', 'oahotel'] }
      ],
      routeCoords: [
        [25.0478, 121.5170], // 台北出發
        [25.2913, 121.5476], // 石門北海岸咖啡
        [25.2286, 121.6481], // 金山／萬里
        [25.1282, 121.9234], // 台 2 線東北角順遊
        [24.8726, 121.8409], // 頭城外澳／烏石港
        [24.8303, 121.7717], // 礁溪連住 2 晚
        [24.5818, 121.8691], // Day 2 南方澳內埤海灣（選配）
        [24.7565, 121.7569]  // 宜蘭猿燒
      ],
      days: [
        {
          day: 1,
          date: '2/10',
          weekday: '週三',
          dateNote: '春節收假日・順向進宜蘭',
          title: '北海岸喝咖啡看海 → 傍晚進宜蘭連住 2 晚',
          lead: '上午先去北海岸找間海景咖啡放空、順吃龜吼海鮮，約 15:30 沿台 2 線濱海順遊進宜蘭辦理入住，接下來的兩晚行李完全不用再動！',
          photo: 'img/wanli.webp',
          photoCaption: '北海岸萬里海岸風光',
          photoAlt: '新北萬里北海岸海景與礁岩',
          staySlot: 'both',
          stops: [
            {
              time: '10:00',
              name: '台北出發 → 北海岸海景咖啡放空',
              desc: '先到石門「白日夢 Tea & Café」、金山「靠北過日子」或萬里「山海芳園」喝咖啡看海，挑一間最愛的坐滿兩小時。',
              transit: '台北 → 石門／金山約 55 分',
              mapQuery: '靠北過日子 金山中角灣',
              tag: '喝咖啡看海'
            },
            {
              time: '13:00',
              name: '龜吼漁港輕鬆吃現流海鮮',
              desc: '趁午後人少在萬里龜吼吃點鮮魚、小卷與炒青菜，吃飽剛好啟程往宜蘭。',
              mapQuery: '龜吼漁港',
              tag: '吃海鮮'
            },
            {
              time: '15:00',
              name: '沿台 2 線濱海順遊進宜蘭（約 1.5 小時）',
              desc: '一路欣賞鼻頭角、東北角與頭城海景，天黑前抵達宜蘭飯店 Check-in；若遇大雨可直接改走國道五號更快抵達。',
              transit: '萬里 → 礁溪約 1.5 小時（走國 5 約 1 小時）',
              rainTip: '下大雨就直接切國 5 進礁溪，把時間拿去早點泡湯！'
            },
            {
              time: '17:30',
              name: '宜蘭飯店 Check-in・第一晚先泡溫泉吃小吃',
              desc: '把行李徹底攤開！晚上悠閒逛礁溪溫泉街吃蔥油餅、甕窯雞或熱湯，泡完美人湯早早好眠。',
              tag: '連住不換房'
            }
          ]
        },
        {
          day: 2,
          date: '2/11',
          weekday: '週四',
          dateNote: '開工平日・無退房壓力',
          title: '睡飽泡早湯 → 頭城／南方澳看海 → 晚上猿燒',
          lead: '連住 2 晚的最大幸福：今天不用打包退房！慢吞吞吃完早餐，挑「頭城外澳線」或「南方澳海灣線」看海喝咖啡，傍晚回房整理再去吃猿燒。',
          photo: 'img/lanyang.webp',
          photoCaption: '頭城烏石港與蘭陽博物館海景',
          photoAlt: '宜蘭頭城蘭陽博物館與烏石港海景',
          staySlot: 'both',
          stops: [
            {
              time: '10:30',
              name: '睡飽賴床・悠閒出門看太平洋',
              desc: '不趕 11:00 退房！開工平日的宜蘭海邊非常安靜，隨當天心情與天氣二選一海線散步。',
              tag: '零退房壓力'
            },
            {
              time: '11:30',
              name: '海線 A（往北 20 分）：頭城外澳、烏石港＆滿山望海',
              desc: '看蘭陽博物館建築倒影、外澳沙灘看龜山島，在「滿山望海」或「九號咖啡石城館」喝海景咖啡吃輕食。',
              mapQuery: '滿山望海 宜蘭頭城',
              transit: '礁溪 → 頭城外澳約 20 分'
            },
            {
              time: '13:30',
              name: '海線 B（往南 35 分）：南方澳漁港＆內埤海灣（情人灣）',
              desc: '如果想看更壯闊的太平洋弧形沙灘，可往南到南方澳觀景台與內埤海灣聽浪、吃點港口海味小點。',
              mapQuery: '內埤海灣 情人灣',
              photo: 'img/nanfangao.webp',
              photoCaption: '蘇澳南方澳內埤海灣',
              tag: '看海放空'
            },
            {
              time: '18:00',
              name: '重頭戲晚餐：宜蘭「猿燒」',
              desc: '先回飯店小憩換裝再去吃猿燒（2/11 週四正常營業）。吃完回同一間熟悉溫暖的房間再泡一次湯！',
              mapQuery: '猿燒日本料理 宜蘭市幸福路96號',
              tag: '必預約晚餐'
            }
          ]
        },
        {
          day: 3,
          date: '2/12',
          weekday: '週五',
          dateNote: '平日錯峰・15:00 前北返順暢',
          title: '睡到自然醒、宜蘭質感午餐、慢慢回台北',
          lead: '最後一天一樣慢步調：退房後吃一頓高口碑宜蘭海鮮定食或海景午餐，趁週五下午車潮起來前輕鬆回台北。',
          photo: 'img/jiaoxi.webp',
          photoCaption: '宜蘭溫泉鄉悠閒收尾',
          photoAlt: '宜蘭礁溪溫泉與蘭陽晨景',
          staySlot: null,
          stops: [
            {
              time: '10:30',
              name: '睡到自然醒・最後一輪泡湯退房',
              desc: '不趕早起，悠閒吃早餐、整理行李，11:00 從容退房。',
              tag: '自然醒'
            },
            {
              time: '11:45',
              name: '宜蘭質感午餐（好停車口袋名單）',
              desc: '首推礁溪「里海咖啡」（現流鮮魚定食／烤魚，專屬大停車場，建議先訂位），或頭城「OA Pizza」看最後一眼龜山島。',
              mapQuery: '里海咖啡 宜蘭礁溪',
              tag: '質感午餐'
            },
            {
              time: '13:45',
              name: '買伴手禮 → 走國道五號慢慢返台北',
              desc: '14:30 前進雪隧避開週五下班與周末前車潮，約 1 小時愜意回到家。',
              transit: '礁溪 → 台北約 55–65 分'
            }
          ]
        }
      ]
    }
  };

  var SPOTS = [
    {
      cat: 'cafe-north',
      catLabel: '北海岸咖啡',
      area: '三芝・淺水灣',
      name: '我們在海邊',
      desc: '大片落地窗正對淺水灣，復古木質室內空間很適合冬天避風看海、吃重乳酪蛋糕。',
      parking: '停淺水灣公有停車場步行 5 分',
      note: '採預約制、不收 12 歲以下孩童',
      mapsUrl: mapsSearch('我們在海邊 三芝')
    },
    {
      cat: 'cafe-north',
      catLabel: '北海岸咖啡',
      area: '石門・老梅',
      name: '白日夢 Tea & Café',
      desc: '老梅國小舊校舍改建，位在高地視野極開闊，保留課桌椅的懷舊文青感。',
      parking: '校舍腹地廣大，北海岸最好停車之一',
      note: '免預約、室內避風觀海很舒服',
      mapsUrl: mapsSearch('白日夢 Tea & Café 石門')
    },
    {
      cat: 'cafe-north',
      catLabel: '北海岸咖啡',
      area: '石門・草里',
      name: '拾浪咖啡',
      desc: '純白兩層樓獨棟海景咖啡廳，一二樓都有面海吧台窗位，採光清爽好拍。',
      parking: '門口有少量車位，或停附近草里漁港步行 6 分',
      note: '適合拍照打卡與短停放空',
      mapsUrl: mapsSearch('拾浪咖啡 石門')
    },
    {
      cat: 'cafe-north',
      catLabel: '北海岸咖啡',
      area: '金山・中角灣',
      name: '靠北過日子',
      desc: '中角灣旁飽和藍色老屋，結合戶外選物與海景座位，推薦熱鐵鍋鬆餅與飲品。',
      parking: '停中角灣公有大型停車場步行即達',
      note: '週三是否有營業出發前建議再確認粉專',
      mapsUrl: mapsSearch('靠北過日子 金山')
    },
    {
      cat: 'cafe-north',
      catLabel: '北海岸咖啡',
      area: '萬里・國聖埔',
      name: '山海芳園',
      desc: '軍營改建的秘境海景咖啡，室內大窗直望礁岩浪花，離萬里住宿區超近。',
      parking: '附設免費專屬停車場與公廁',
      note: '方案 A 第 2 天早咖啡、或方案 B 順停皆宜',
      mapsUrl: mapsSearch('山海芳園景觀咖啡廳 萬里')
    },
    {
      cat: 'cafe-yilan',
      catLabel: '宜蘭看海咖啡',
      area: '頭城・外澳',
      name: '滿山望海',
      desc: '純白度假風二層海景咖啡廳，大片落地窗與露台將龜山島海景完整框進視野。',
      parking: '可利用外澳周邊停車空間',
      note: '人氣很高，建議事先線上預約',
      mapsUrl: mapsSearch('滿山望海 頭城')
    },
    {
      cat: 'cafe-yilan',
      catLabel: '宜蘭看海咖啡',
      area: '頭城・石城',
      name: '九號咖啡石城館',
      desc: '緊鄰太平洋海岸線與鐵道秘境，二樓懸崖海景視野迷人，走台 2 線南下超順路。',
      parking: '停石城服務區停車場步行短程即達',
      note: '二樓景觀區通常需線上預約',
      mapsUrl: mapsSearch('九號咖啡石城館')
    },
    {
      cat: 'lunch',
      catLabel: '宜蘭午餐',
      area: '礁溪・玉龍路',
      name: '里海咖啡',
      desc: '名字叫咖啡廳，其實是宜蘭口碑極高的現流鮮魚定食名店！烤魚、生魚片、漁夫鍋都很精緻。',
      parking: '門口附寬敞免費停車場，上國 5 只要 10 分鐘',
      note: '2/12 回台北前午餐首選，建議提前預約',
      mapsUrl: mapsSearch('里海咖啡 礁溪')
    },
    {
      cat: 'lunch',
      catLabel: '宜蘭午餐',
      area: '礁溪・交流道旁',
      name: '光鮮生活美食館',
      desc: '將無菜單海鮮料理精緻化為個人獨享套餐（鮮魚、龍蝦等），空間舒適不吵雜。',
      parking: '門口超大免費停車場，吃完秒上國道五號',
      note: '適合兩人各自點喜歡的主餐',
      mapsUrl: mapsSearch('光鮮生活美食館 礁溪')
    },
    {
      cat: 'lunch',
      catLabel: '宜蘭午餐',
      area: '頭城・烏石港',
      name: 'OA Pizza（OA Hotel 2 樓）',
      desc: '海景第一排手工現烤披薩，融合頭城在地海鮮與義大利麵，邊吃午餐邊看最後一眼龜山島。',
      parking: '附設大型免費停車場',
      note: '若住 OA Hotel 或走頭城北返最順路',
      mapsUrl: mapsSearch('OA Pizza 烏石港')
    },
    {
      cat: 'lunch',
      catLabel: '宜蘭午餐',
      area: '宜蘭市',
      name: '富美海鮮火鍋（宜蘭店）',
      desc: '南方澳老字號海鮮跨足的質感火鍋，活海鮮拼盤澎湃、環境寬敞明亮，冬天吃鍋最暖胃。',
      parking: '鄰近停車方便',
      note: '若 2/12 天氣濕冷，吃海鮮鍋超加分',
      mapsUrl: mapsSearch('富美海鮮火鍋 宜蘭店')
    }
  ];

  var MAP_POINTS = [
    { id: 'taipei', name: '台北出發／返程', lat: 25.0478, lng: 121.5170, plans: ['A', 'B'], kind: 'start', desc: '自駕出發點，回程走國道五號雪隧約 1 小時返抵。' },
    { id: 'shimen', name: '石門／三芝海景咖啡區', lat: 25.2913, lng: 121.5476, plans: ['A', 'B'], kind: 'cafe', desc: '我們在海邊、白日夢 Tea & Café、拾浪咖啡都在這段海岸。' },
    { id: 'jinshan', name: '金山中角灣／獅頭山', lat: 25.2286, lng: 121.6481, plans: ['A', 'B'], kind: 'sea', desc: '靠北過日子咖啡、燭台雙嶼海景散步。' },
    { id: 'wanli', name: '萬里翡翠灣／龜吼漁港', lat: 25.1886, lng: 121.6852, plans: ['A', 'B'], kind: 'stayA', desc: '方案 A 第 1 晚住宿區（群策翡翠灣／薆悅野柳），龜吼現流海鮮。' },
    { id: 'bitou', name: '東北角鼻頭角／三貂角', lat: 25.1282, lng: 121.9234, plans: ['A', 'B'], kind: 'sea', desc: '台 2 線最美太平洋海岸線，順遊拍照看海。' },
    { id: 'toucheng', name: '頭城烏石港／外澳海景', lat: 24.8726, lng: 121.8409, plans: ['A', 'B'], kind: 'sea', desc: '看龜山島、OA Hotel、滿山望海咖啡、蘭陽博物館。' },
    { id: 'jiaoxi', name: '礁溪溫泉住宿區＆里海咖啡', lat: 24.8303, lng: 121.7717, plans: ['A', 'B'], kind: 'stay', desc: '捷絲旅／品文旅／誠闊溫泉飯店，以及 2/12 午餐首選里海咖啡。' },
    { id: 'yuanshao-yl', name: '猿燒日本料理（宜蘭店）', lat: 24.7565, lng: 121.7569, plans: ['A', 'B'], kind: 'dinner', desc: '2/11 晚餐指定！距礁溪約 15–20 分鐘。' },
    { id: 'yuanshao-ld', name: '猿燒季節料理（羅東店）', lat: 24.6828, lng: 121.7634, plans: ['A', 'B'], kind: 'dinner', desc: '2/11 晚餐另一分店（招牌綜合生魚片需前一日預訂）。' },
    { id: 'nanfangao', name: '南方澳內埤海灣（情人灣）', lat: 24.5818, lng: 121.8691, plans: ['B'], kind: 'sea', desc: '方案 B Day 2 往南看海選配，壯闊弧形沙灘與港口海鮮。' }
  ];

  var CHECKLIST = [
    { id: 'ck-plan', group: '先拍板', text: '老婆選出方案 A（1晚北海岸＋1晚宜蘭）或方案 B（宜蘭連住 2 晚）' },
    { id: 'ck-hotel', group: '先拍板', text: '核對 2/10（初五收假夜）飯店即時房價，完成兩晚訂房' },
    { id: 'ck-yuanshao', group: '提早訂位', text: '致電確認「猿燒」2/11（週四）春節後營業並訂位（羅東店記得順便訂綜合生魚片）' },
    { id: 'ck-cafe', group: '提早訂位', text: '預約高人氣店家：三芝「我們在海邊」、頭城「滿山望海」、礁溪「里海咖啡」' },
    { id: 'ck-gear', group: '行前打包', text: '2 月海邊風大微涼：帶防風外套、折疊傘、泳衣（泡戶外風呂／SPA 用）' },
    { id: 'ck-eco', group: '行前打包', text: '依環保旅宿規定自備牙刷牙膏（尤其品文旅礁溪）與手機車充線' }
  ];

  return {
    STAYS: STAYS,
    YUANSHAO: YUANSHAO,
    PLANS: PLANS,
    SPOTS: SPOTS,
    MAP_POINTS: MAP_POINTS,
    CHECKLIST: CHECKLIST
  };
})();
