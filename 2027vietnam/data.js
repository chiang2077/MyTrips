/* 北越九天八夜私人漫旅｜核心旅遊資料（節奏 B：下龍灣岸邊 4–5 星連住 2 晚＋兩趟一日郵輪） */
window.VIETNAM_DATA = (function () {
  var FX_USD = 33.1;
  var FX_VND_1M = 1300;
  var WEEKDAY_ZH = ['週日', '週一', '週二', '週三', '週四', '週五', '週六'];

  /* ---------- 下龍灣岸邊 4–5★ 飯店（3 選 1） ---------- */
  var HALONG_STAYS = [
    {
      id: 'hyatt',
      scene: 'hyatt',
      name: '凱悅嘉軒下龍灣飯店（Hyatt Place Ha Long Bay, Bai Chay）',
      shortName: '凱悅嘉軒',
      tagLabel: '2025 新開幕・口碑 9.6',
      style: '極簡摩登國際品牌・雙碼頭中心',
      pricePerNightTwd: 2100,
      priceRangeTwd: 'NT$ 1,650 至 2,500／晚（雙人房）',
      distance: '距下龍國際港 10 分鐘・團洲碼頭 12 分鐘',
      summary: '2025 年 4 月全新開幕，越南首間凱悅嘉軒品牌。空間俐落清新、床品極佳，頂樓有無邊際海景泳池，位於兩大碼頭之間，兼顧最高性價比與睡眠品質。',
      features: [
        '2025 年全新設施，零老飯店陳舊感',
        '頂樓無邊際海灣景觀泳池',
        '往返團洲與下龍國際港皆約 10–12 分鐘',
        '訂房網口碑高達 9.6 / 10，含豐盛早餐'
      ],
      address: 'No. 2-21, Dong Hung Thang 1 Residential Area, Bai Chay Ward, Quang Ninh',
      phone: '+84 203 3551 234',
      photo: null
    },
    {
      id: 'vinpearl',
      scene: 'vinpearl',
      name: '下龍灣珍珠水療度假村（Vinpearl Resort & Spa Ha Long）',
      shortName: '珍珠水療',
      tagLabel: '私人獨島・浪漫沙灘',
      style: '歐式宮殿獨島・360° 環景海灣',
      pricePerNightTwd: 4000,
      priceRangeTwd: 'NT$ 3,150 至 4,950／晚（雙人房）',
      distance: '免費快艇 3 分鐘登島・合計 15–20 分鐘至碼頭',
      summary: '獨占整座柳島（Rêu Island），三座私人白沙灘與大片潟湖泳池環繞，房房附陽台飽覽海灣。徹底隔絕市區喧囂，最有海島度假儀式感。',
      features: [
        '獨占整座私人小島，搭乘免費快艇 3 分鐘進出',
        '三座私人白沙灘與環景潟湖大泳池',
        '每間客房均附觀景陽台，靜謐適合兩人慢旅',
        '高 CP 值五星度假村，晚餐亦可留島悠閒享用'
      ],
      address: 'Reu Island (Dao Reu), Bai Chay Ward, Quang Ninh',
      phone: '+84 203 385 7858',
      photo: null
    },
    {
      id: 'wyndham',
      scene: 'wyndham',
      name: '溫德姆傳奇下龍飯店（Wyndham Legend Halong Hotel）',
      shortName: '溫德姆傳奇',
      tagLabel: '碼頭 5 分鐘・經典五星',
      style: '白齋核心地標・無敵大橋海景',
      pricePerNightTwd: 3000,
      priceRangeTwd: 'NT$ 2,300 至 3,800／晚（雙人房）',
      distance: '距下龍國際郵輪港僅 1.5 km（車程 5 分鐘）',
      summary: '高樓層客房直面下龍灣、跨海大橋與太陽世界纜車。距離下龍國際郵輪港最近，步行即可銜接美食街區與纜車站，適合重視交通零折騰的旅人。',
      features: [
        '距離下龍國際郵輪港僅約 5 分鐘車程',
        '寬敞經典五星房型與海景陽台視野',
        '鄰近女王雙層纜車與白齋海鮮餐廳群',
        '大型戶外景觀泳池與完善禮賓服務'
      ],
      address: 'No. 12 Ha Long Street, Bai Chay Ward, Quang Ninh',
      phone: '+84 203 363 6555',
      photo: null
    }
  ];

  /* ---------- 下龍灣雙日不同航線一日郵輪組合（節奏 B） ---------- */
  var HALONG_CRUISE_COMBOS = [
    {
      id: 'twin-secret',
      name: '雙秘境清幽組合',
      shortName: '雙秘境（蘭哈灣＋拜子龍灣）',
      bay: '蘭哈灣 ＋ 拜子龍灣',
      bayEn: 'Lan Ha Bay + Bai Tu Long Bay',
      tagLabel: '靜謐首推・景點 0% 重複',
      cabins: '限額小船：99 人 ＋ 35 人',
      crowdNote: '兩趟皆避開 500 人巨型觀光船群，獨享清澈秘境',
      priceLowUsd: 130,
      priceHighUsd: 180,
      summary: '連兩天深入北越最清澈、遊客最少的兩片秘境海域。Day 4 搭《翡翠帆影》暢游蘭哈灣潟湖與暗亮洞，Day 5 搭限額 35 人的《拉繆斯》木造船進拜子龍灣登天景山原始洞窟，一次收齊雙灣精華。',
      highlights: [
        'Day 4｜蘭哈灣《翡翠帆影五星日遊船（Jade Sails）》09:45–17:00（團洲碼頭）',
        '暗亮洞雙人獨木舟或竹筏、青蛙湖天然潟湖戲水、海鮮午宴與現場樂聲日落茶敘',
        'Day 5｜拜子龍灣《拉繆斯精品木造日遊船（La Muse）》12:00–17:30（下龍國際郵輪港）',
        '僅限約 35 人的復古木造小船，套餐午餐、天景山原始鐘乳石洞與無人海灣獨木舟'
      ],
      scores: [5.0, 4.8, 5.0, 5.0, 5.0],
      tip: '價位為兩趟船純碼頭登船參考價（每人合計約 US$ 130–180，不含河內接駁）。直洽官方業務或認證代理通常更優惠。',
      day4Ship: {
        name: '翡翠帆影五星日遊船（Jade Sails）',
        short: '翡翠帆影（蘭哈灣）',
        port: '團洲國際碼頭（Tuan Chau Marina）',
        time: '09:45–17:00',
        bay: '蘭哈灣（Lan Ha Bay）',
        capacity: '限額約 99 人',
        price: '純登船約 US$ 80 至 100／人',
        addr: 'Tuan Chau International Marina, Ha Long'
      },
      day5Ship: {
        name: '拉繆斯精品木造日遊船（Indochina Junk – La Muse）',
        short: '拉繆斯（拜子龍灣）',
        port: '下龍國際郵輪港（Ha Long International Cruise Port）',
        time: '12:00–17:30',
        bay: '拜子龍灣（Bai Tu Long Bay）',
        capacity: '限額約 35 人',
        price: '純登船約 US$ 50 至 80／人',
        addr: 'Ha Long International Cruise Port'
      },
      day4Subtitle: '蘭哈灣秘境全日船・暗亮洞與青蛙湖潟湖',
      day4RouteNodes: [
        { label: '岸邊飯店早餐', sub: '09:00 Grab 赴團洲', leg: '車程 10–20m' },
        { label: '翡翠帆影登船', sub: '09:45 啟航・午宴', leg: '航行' },
        { label: '暗亮洞與青蛙湖', sub: '獨木舟與清澈戲水', leg: '返航' },
        { label: '甲板日落派對', sub: '17:00 靠岸回飯店', leg: '' }
      ],
      day4Items: [
        {
          time: '08:00–09:15',
          kind: 'dining',
          art: 'suv',
          title: '飯店悠閒早餐・輕裝出發團洲碼頭',
          desc: '不需搬行李，帶著泳衣、防曬與薄外套，從岸邊飯店搭 Grab 約 10–20 分鐘抵達團洲國際碼頭報到（住珍珠度假村要先搭 3 分鐘快艇）。',
          cost: '住宿含早／短程 Grab',
          address: 'Tuan Chau International Marina, Ha Long'
        },
        {
          time: '09:45–13:15',
          kind: 'cruise',
          art: 'junk',
          isCruise: true,
          editorial: true,
          photo: { src: 'img/lan-ha-bay.webp', alt: '蘭哈灣翠綠海面倒映著石灰岩島群', caption: '蘭哈灣' },
          title: '登船《翡翠帆影 Jade Sails》・精緻海鮮午宴',
          desc: '從河口航向人煙稀少的蘭哈灣，沿途欣賞海上漁村與層疊喀斯特奇峰，中午於全景落地窗餐廳享用精緻越式海鮮午宴。',
          cost: '純登船約 US$ 80 至 100／人（含午宴與門票）',
          address: 'Tuan Chau International Marina, Ha Long'
        },
        {
          time: '13:30–15:30',
          kind: 'outdoor',
          art: 'kayak',
          photo: { src: 'img/halong-kayak.webp', alt: '遊客在下龍灣碧綠海面划雙人獨木舟，四周是石灰岩島', caption: '下龍灣雙人獨木舟' },
          title: '暗亮洞雙人獨木舟／手搖竹筏・青蛙湖潟湖戲水',
          desc: '穿梭天然海蝕拱門探訪靜謐內海潟湖，再停泊於水質清澈的青蛙湖（Ao Ếch）海域自由游泳或划獨木舟放空。',
          cost: '船票內含',
          address: 'Dark and Bright Cave, Lan Ha Bay'
        },
        {
          time: '15:30–17:00',
          kind: 'dining',
          art: 'phin',
          title: '甲板越式春捲手作・現場樂聲日落茶敘派對',
          desc: '返航途中伴隨夕陽餘暉與現場樂音，享用水果、茶點與手作體驗，17:00 靠岸，回飯店沖熱水澡、睡大床。',
          cost: '船票內含（調酒飲品另計）',
          address: 'Tuan Chau International Marina, Ha Long'
        },
        {
          time: '19:00',
          kind: 'dining',
          art: 'pho',
          title: '白齋岸邊晚餐',
          desc: '回飯店休息後，在白齋街區找間小館，或直接在飯店用餐。',
          cost: '餐飲自理',
          address: 'Bai Chay, Ha Long'
        }
      ],
      day5Subtitle: '拜子龍灣木造小船 → 晚抵河內老城薑黃烤魚',
      day5RouteNodes: [
        { label: '飯店早餐泳池', sub: '11:00 退房寄行李', leg: '車程 5–20m' },
        { label: '拉繆斯登船', sub: '12:00 午餐啟航', leg: '航行' },
        { label: '天景山原始溶洞', sub: '登高俯瞰無人海灣', leg: '下午茶' },
        { label: '河內老城夜散策', sub: 'SUV 2.5h・烤魚晚餐', leg: '' }
      ],
      day5Items: [
        {
          time: '08:30–11:15',
          kind: 'indoor',
          art: 'stay',
          title: '睡到自然醒・飯店泳池最後放空與退房',
          desc: '免趕早班船！上午悠閒享早餐、再泡一次泳池。11:00 退房後將大件行李直接交給預約的跨城 SUV 司機（或寄放碼頭貴賓室），輕裝赴下龍國際郵輪港。',
          cost: '住宿含早',
          address: 'Ha Long International Cruise Port'
        },
        {
          time: '12:00–14:30',
          kind: 'cruise',
          art: 'junk',
          isCruise: true,
          editorial: true,
          photo: { src: 'img/bai-tu-long-kayak.webp', alt: '從高處俯瞰拜子龍灣碧綠海面、石灰岩島與一艘小艇', caption: '拜子龍灣' },
          title: '登船《拉繆斯 La Muse》・直入拜子龍灣享海鮮套餐',
          desc: 'Indochina Junk 旗下僅約 35 人的復古木造小船，駛入航線管制最嚴格、幾乎不見觀光船群的拜子龍灣，邊航行邊享主廚海鮮套餐午餐。',
          cost: '純登船約 US$ 50 至 80／人（含午餐與門票）',
          address: 'Ha Long International Cruise Port'
        },
        {
          time: '14:30–16:00',
          kind: 'culture',
          art: 'cave',
          photo: { src: 'img/thien-canh-son.webp', alt: '天景山洞內的鐘乳石與沿路燭光', caption: '天景山鐘乳石洞' },
          title: '天景山原始鐘乳石洞健行・靜謐海域獨木舟',
          desc: '登上保留原始風貌的天景山洞（Thiên Cảnh Sơn），從洞口平台俯瞰遼闊無人海灣，隨後於清澈平靜水域划行獨木舟。',
          cost: '船票內含',
          address: 'Thien Canh Son Cave, Bai Tu Long Bay'
        },
        {
          time: '16:00–17:30',
          kind: 'dining',
          art: 'phin',
          title: '甲板越式下午茶・平穩返港',
          desc: '在微風與斜陽中慢慢喝茶吃水果返抵下龍國際郵輪港，告別翡翠山海。',
          cost: '船票內含',
          address: 'Ha Long International Cruise Port'
        },
        {
          time: '17:30–20:00',
          kind: 'indoor',
          art: 'suv',
          title: '跨城專屬 7 人座 SUV 直奔河內老城',
          desc: '碼頭門口與司機接應，行駛高速公路約 2.5 小時，晚間剛好在冷氣車內舒服閉眼補眠。',
          cost: '整車約 US$ 65 至 85',
          address: 'La Siesta Classic Ma May, 94 P. Ma May, Hoan Kiem, Hanoi'
        },
        {
          time: '20:00–21:45',
          kind: 'dining',
          art: 'pho',
          title: '入住拉西埃斯塔 → 昇龍薑黃烤魚晚餐',
          desc: '放好行李後步行約 12 分鐘，到昇龍薑黃烤魚（Chả Cá Thăng Long）吃老城名菜。最後點餐約 21:15，若路上塞車就直接先去餐廳。',
          cost: '約 200,000 VND／人',
          address: 'Chả Cá Thăng Long, 6B P. Duong Thanh, Hoan Kiem, Hanoi'
        }
      ]
    },
    {
      id: 'secret-classic',
      name: '經典大洞＋秘境組合',
      shortName: '經典＋秘境（薩奎拉＋拉繆斯）',
      bay: '下龍灣核心 ＋ 拜子龍灣',
      bayEn: 'Ha Long Bay + Bai Tu Long Bay',
      tagLabel: '世界遺產地標全收',
      cabins: '現代遊艇 150 人 ＋ 小船 35 人',
      crowdNote: '一次集齊驚訝洞英雄島經典大景＋拜子龍灣無人秘境',
      priceLowUsd: 120,
      priceHighUsd: 175,
      summary: '兩趟船都在「下龍國際郵輪港」登船，交通更省事！Day 4 搭 2024 年新下水的《薩奎拉現代遊艇》收齊下龍灣三大地標，Day 5 改搭 35 人木造小船深入最原始的拜子龍灣。',
      highlights: [
        'Day 4｜下龍灣核心《薩奎拉現代遊艇（Saquila Yacht）》08:30–16:00（下龍國際郵輪港）',
        '甲板無邊際泳池、五味茶道、驚訝洞（Sung Sot Cave）、穿洞獨木舟與英雄島登頂全景',
        'Day 5｜拜子龍灣《拉繆斯精品木造日遊船（La Muse）》12:00–17:30（同碼頭登船）',
        '限額約 35 人復古木造小船，套餐午餐、天景山原始鐘乳石洞與無人海灣獨木舟'
      ],
      scores: [4.6, 5.0, 4.5, 4.7, 4.4],
      tip: '兩趟船均從同一座「下龍國際郵輪港」出發，若搭配溫德姆傳奇下龍飯店，兩天往返碼頭都只要 5 分鐘。',
      day4Ship: {
        name: '薩奎拉現代遊艇（Saquila Yacht）',
        short: '薩奎拉遊艇（下龍核心）',
        port: '下龍國際郵輪港（Ha Long International Cruise Port）',
        time: '08:30–16:00',
        bay: '下龍灣核心 Route 2',
        capacity: '約 150 人',
        price: '純登船約 US$ 70 至 95／人',
        addr: 'Ha Long International Cruise Port'
      },
      day5Ship: {
        name: '拉繆斯精品木造日遊船（Indochina Junk – La Muse）',
        short: '拉繆斯（拜子龍灣）',
        port: '下龍國際郵輪港（Ha Long International Cruise Port）',
        time: '12:00–17:30',
        bay: '拜子龍灣（Bai Tu Long Bay）',
        capacity: '限額約 35 人',
        price: '純登船約 US$ 50 至 80／人',
        addr: 'Ha Long International Cruise Port'
      },
      day4Subtitle: '下龍灣經典地標・驚訝洞、穿洞與五味茶道',
      day4RouteNodes: [
        { label: '岸邊飯店早餐', sub: '07:45 赴國際郵輪港', leg: '車程 5–20m' },
        { label: '薩奎拉遊艇啟航', sub: '08:30 驚訝洞・午宴', leg: '航行' },
        { label: '穿洞與英雄島', sub: '獨木舟・登頂全景', leg: '五味茶道' },
        { label: '返港回飯店續住', sub: '16:00 泳池夕陽', leg: '' }
      ],
      day4Items: [
        {
          time: '07:30–08:15',
          kind: 'dining',
          art: 'suv',
          title: '飯店早餐・前往下龍國際郵輪港',
          desc: '輕裝搭 Grab 前往新穎寬敞的下龍國際郵輪港辦理報到（車程約 5–20 分鐘，溫德姆最近）。',
          cost: '住宿含早／短程 Grab',
          address: 'Ha Long International Cruise Port'
        },
        {
          time: '08:30–12:45',
          kind: 'cruise',
          art: 'junk',
          isCruise: true,
          editorial: true,
          photo: { src: 'img/sung-sot.webp', alt: '驚訝洞寬闊洞廳與鐘乳石柱', caption: '驚訝洞大洞廳' },
          title: '登船《薩奎拉現代遊艇 Saquila Yacht》・驚訝洞與半自助午宴',
          desc: '2024 年全新下水精品遊艇，備有無邊際甲板泳池與藝廊空間；走訪下龍灣規模最壯觀的驚訝洞（Sung Sot Cave），中午於 Mando 餐廳享精緻半自助餐。',
          cost: '純登船約 US$ 70 至 95／人（含午宴與門票）',
          address: 'Ha Long International Cruise Port'
        },
        {
          time: '13:00–14:45',
          kind: 'outdoor',
          art: 'kayak',
          photo: { src: 'img/titop.webp', alt: '從英雄島展望台俯瞰下龍灣郵輪與島群', caption: '英雄島展望台望海' },
          title: '穿洞（Luon Cave）獨木舟・英雄島全景展望',
          desc: '穿越碧綠海蝕洞口划獨木舟，接著登上英雄島（Ti Top Island）展望台收進 360° 經典明信片海景，或於月牙白沙灘踏浪。',
          cost: '船票內含',
          address: 'Ti Top Island, Ha Long Bay'
        },
        {
          time: '14:45–16:00',
          kind: 'dining',
          art: 'phin',
          title: '越南五味茶道體驗・返港回飯店休息',
          desc: '返航途中體驗獨家五味茶道與茶點，16:00 靠岸，回飯店還有充裕時間泡泳池看日落。',
          cost: '船票內含',
          address: 'Ha Long International Cruise Port'
        },
        {
          time: '19:00',
          kind: 'dining',
          art: 'pho',
          title: '白齋岸邊晚餐',
          desc: '回飯店休息後，在白齋街區找間小館，或直接在飯店用餐。',
          cost: '餐飲自理',
          address: 'Bai Chay, Ha Long'
        }
      ],
      day5Subtitle: '拜子龍灣木造小船 → 晚抵河內老城薑黃烤魚',
      day5RouteNodes: [
        { label: '飯店早餐泳池', sub: '11:00 退房寄行李', leg: '車程 5–20m' },
        { label: '拉繆斯登船', sub: '12:00 午餐啟航', leg: '航行' },
        { label: '天景山原始溶洞', sub: '登高俯瞰無人海灣', leg: '下午茶' },
        { label: '河內老城夜散策', sub: 'SUV 2.5h・烤魚晚餐', leg: '' }
      ],
      day5Items: [
        {
          time: '08:30–11:15',
          kind: 'indoor',
          art: 'stay',
          title: '睡到自然醒・飯店泳池最後放空與退房',
          desc: '上午悠閒享早餐、再泡一次泳池。11:00 退房後將大件行李交給跨城 SUV 司機或寄放碼頭貴賓室，輕裝赴下龍國際郵輪港。',
          cost: '住宿含早',
          address: 'Ha Long International Cruise Port'
        },
        {
          time: '12:00–14:30',
          kind: 'cruise',
          art: 'junk',
          isCruise: true,
          editorial: true,
          photo: { src: 'img/bai-tu-long-kayak.webp', alt: '從高處俯瞰拜子龍灣碧綠海面、石灰岩島與一艘小艇', caption: '拜子龍灣' },
          title: '登船《拉繆斯 La Muse》・直入拜子龍灣享海鮮套餐',
          desc: 'Indochina Junk 旗下僅約 35 人的復古木造小船，駛入航線管制最嚴格的拜子龍灣，邊航行邊享主廚海鮮套餐午餐。',
          cost: '純登船約 US$ 50 至 80／人（含午餐與門票）',
          address: 'Ha Long International Cruise Port'
        },
        {
          time: '14:30–16:00',
          kind: 'culture',
          art: 'cave',
          photo: { src: 'img/thien-canh-son.webp', alt: '天景山洞內的鐘乳石與沿路燭光', caption: '天景山鐘乳石洞' },
          title: '天景山原始鐘乳石洞健行・靜謐海域獨木舟',
          desc: '登上保留原始風貌的天景山洞，從洞口平台俯瞰遼闊無人海灣，隨後於清澈平靜水域划行獨木舟。',
          cost: '船票內含',
          address: 'Thien Canh Son Cave, Bai Tu Long Bay'
        },
        {
          time: '16:00–17:30',
          kind: 'dining',
          art: 'phin',
          title: '甲板越式下午茶・平穩返港',
          desc: '在微風與斜陽中慢慢喝茶吃水果返抵下龍國際郵輪港，告別翡翠山海。',
          cost: '船票內含',
          address: 'Ha Long International Cruise Port'
        },
        {
          time: '17:30–20:00',
          kind: 'indoor',
          art: 'suv',
          title: '跨城專屬 7 人座 SUV 直奔河內老城',
          desc: '碼頭門口與司機接應，行駛高速公路約 2.5 小時，晚間剛好在冷氣車內舒服閉眼補眠。',
          cost: '整車約 US$ 65 至 85',
          address: 'La Siesta Classic Ma May, 94 P. Ma May, Hoan Kiem, Hanoi'
        },
        {
          time: '20:00–21:45',
          kind: 'dining',
          art: 'pho',
          title: '入住拉西埃斯塔 → 昇龍薑黃烤魚晚餐',
          desc: '放好行李後步行約 12 分鐘，到昇龍薑黃烤魚（Chả Cá Thăng Long）吃老城名菜。最後點餐約 21:15，若路上塞車就直接先去餐廳。',
          cost: '約 200,000 VND／人',
          address: 'Chả Cá Thăng Long, 6B P. Duong Thanh, Hoan Kiem, Hanoi'
        }
      ]
    }
  ];

  /* ---------- 寧平稻田旅宿（3 選 1） ---------- */
  /* 房價：Booking.com 2026-12-23 查 2027-05-22 入住 2 晚、2 人 1 房、含早餐，除以 2 換算（1 USD = 33.1 TWD）。上限每晚 US$ 150 */
  var NINH_BINH_STAYS = [
    {
      id: 'peaceful',
      scene: 'peaceful',
      name: '三谷靜謐自然（Tam Coc Peaceful Nature）',
      shortName: '三谷靜謐自然',
      tagLabel: '首選・石山就在泳池後面',
      style: '石山環抱的泳池木屋',
      pricePerNightTwd: 3200,
      priceRangeTwd: 'NT$ 2,900 至 3,500／晚（US$ 87 至 106）',
      distance: '步行 10 分鐘到三谷碼頭',
      pierLeg: '步行 10m',
      summary: '整排石灰岩山立在泳池後方，陽台對著草澤與山谷。離街區 10 分鐘腳程，晚上又夠安靜。',
      features: ['山景泳池，木屋前就是荷塘與稻田', '走得到碼頭與三谷街區', 'Booking 9.6 分，1,199 則評論', '含早餐與免費單車'],
      address: '6WCQ+8Q, Nam Hoa Lu, Ninh Binh',
      phone: '+84 835 265 222',
      photo: null
    },
    {
      id: 'chezcao',
      scene: 'chezcao',
      name: '稻田生態小屋（ChezCao Rice Field Ecolodge Ninh Binh）',
      shortName: '稻田生態小屋',
      tagLabel: '稻田正中央',
      style: '石砌小屋與開窗稻浪',
      pricePerNightTwd: 2700,
      priceRangeTwd: 'NT$ 2,100 至 3,400／晚（US$ 63 至 104）',
      distance: '叫車 9 分鐘到三谷碼頭',
      pierLeg: 'Grab 9m',
      summary: '石牆、老木與藍綠窗，躺椅直接擺在稻田邊，遠處一排石山。安靜與稻浪最純粹，但出入都要叫車或騎車。',
      features: ['部分房間開窗就是整片稻田', '房間 32 平方公尺起，部分有浴缸', 'Booking 9.4 分，1,141 則評論', '含早餐、泳池與免費單車'],
      address: 'Núi Vàng Hoàng Sơn, Hoa Lư, Ninh Bình 430000',
      phone: '+84 968 373 135',
      photo: null
    },
    {
      id: 'passion',
      scene: 'passion',
      name: '熱情三谷度假村（La Passion Tam Cốc Resort）',
      shortName: '熱情三谷',
      tagLabel: '最舒適・離碼頭最近',
      style: '五星別墅度假村',
      pricePerNightTwd: 3700,
      priceRangeTwd: 'NT$ 3,700 至 4,900／晚（US$ 112 至 149）',
      distance: '步行 7 分鐘到三谷碼頭',
      pierLeg: '步行 7m',
      summary: '房間 50 平方公尺起、獨立浴缸，步行就到街區。景色以庭園泳池為主，想看田野要指定面田房。75 平方公尺以上的房型會超過 US$ 150。',
      features: ['50 平方公尺起的大房與浴缸', '走路就到碼頭與餐廳', 'Booking 9.4 分，69 則評論（新飯店）', '含早餐與免費單車'],
      address: '7 Đường Tam Cốc, Nam Hoa Lư, Ninh Bình 430000',
      phone: '+84 823 908 098',
      photo: null
    }
  ];

  /* ---------- 河內精選住宿（2 間介紹） ---------- */
  var HANOI_STAYS = [
    {
      id: 'lasiesta',
      scene: 'lasiesta',
      name: '拉西埃斯塔老城經典飯店（La Siesta Classic Ma May）',
      shortName: 'La Siesta 老城經典',
      stayDays: 'Day 5 至 Day 7（2 晚）',
      style: '河內老城區 4 星質感據點',
      distance: '步行可達還劍湖與聖約瑟夫大教堂',
      priceRangeTwd: '每人 2 晚約 NT$ 2,480 至 3,805',
      summary: '藏身老城核心 Ma May 街卻鬧中取靜，融合溫潤法越木質語彙與典雅設計。散步即可串聯老街美食、靜巷咖啡與百年古蹟。',
      features: [
        '法越經典木質調客房，鬧中取靜睡眠品質佳',
        '步行即達還劍湖、玉山祠與聖約瑟夫大教堂',
        '禮賓團隊協助預訂餐廳與確認工藝店營業時間',
        '頂樓露台景觀與高口碑現做越式早餐'
      ],
      address: '94 Ma May Street, Hoan Kiem Ward, Hanoi',
      phone: '+84 24 3926 3641',
      photo: null
    },
    {
      id: 'metropole',
      name: '索菲特傳奇大都會飯店（Sofitel Legend Metropole Hanoi）',
      shortName: 'Metropole 百年傳奇',
      stayDays: 'Day 7 至 Day 9（2 晚）',
      style: '法國區百年傳奇 5 星經典',
      distance: '緊鄰河內歌劇院與精品工藝旗艦街區',
      priceRangeTwd: '每人 2 晚約 NT$ 10,590 至 13,900',
      summary: '落成於 1901 年的河內傳奇白樓地標，承載百年法越文化與歷史記憶。推薦歌劇院翼或翻新歷史翼，為旅程畫下優雅句點。',
      features: [
        '住客專屬 Path of History 越戰防空洞導覽',
        '優雅白牆庭園泳池與 Le Club 經典法式下午茶',
        '館內齊聚百年法菜 Le Beaulieu 與越式 Spice Garden',
        '步行可達 Hanoia Press Club 新旗艦與 Le Spa 芳療'
      ],
      address: '15 Ngo Quyen Street, Hoan Kiem Ward, Hanoi',
      phone: '+84 24 3826 6919',
      photo: 'img/hanoi-metropole.webp'
    }
  ];

  /* ---------- Day 2 寧平遊船（2 選 1） ---------- */
  var DAY2_BOATS = [
    {
      id: 'tamcoc',
      name: '三谷手搖船（Tam Cốc）',
      shortName: '三谷手搖船',
      dayTitle: '三谷金黃稻田手搖船 ＋ 發豔大教堂',
      routeLabel: '三谷碼頭',
      routeSub: '07:30 早班稻浪船',
      itemTime: '07:30–09:30',
      restTime: '10:00–13:45',
      restSub: '10:00 午休避暑',
      style: '五月下旬限定・金黃稻浪穿行',
      duration: '航程約 1.5 至 2 小時',
      cost: '約 250,000 VND／人（小費每船約 50k 至 100k）',
      address: 'Tam Coc Boat Pier, Ninh Binh',
      summary: '五月下旬唯一兩側被盛黃稻田包圍的手搖船線。趁 07:30 晨光柔和出發，木舟滑過吳同河飽滿稻浪與三座天然石灰岩溶洞。',
      features: [
        '全年唯一能坐船「穿進金黃稻浪裡」的經典路線',
        '碼頭就在三谷街區，首選住宿走路 10 分鐘',
        '穿越三座自然溶洞，近距離欣賞喀斯特峰巒倒影',
        '07:30 早班出發避開團客人潮與正午日曬'
      ],
      photo: 'img/tam-coc-river.webp',
      photoAlt: '三谷河面、水草與兩岸喀斯特山',
      photoCaption: '三谷吳同河'
    },
    {
      id: 'trangan',
      name: '長安遊船（Tràng An）',
      shortName: '長安世界遺產遊船',
      dayTitle: '長安世界遺產遊船 ＋ 發豔大教堂',
      routeLabel: '長安碼頭',
      routeSub: '07:30 路線 2／3 遊船',
      routeLeg: 'Grab 20m',
      itemTime: '07:30–10:30',
      restTime: '11:00–13:45',
      restSub: '11:00 午休避暑',
      style: 'UNESCO 雙遺產・壯闊水洞零攤販',
      duration: '航程約 2.5 至 3 小時（推薦路線 2 或 3）',
      cost: '約 250,000 至 300,000 VND／人（小費每船約 50k 至 100k）',
      address: 'Trang An Landscape Complex, Ninh Binh',
      summary: '世界自然與文化雙遺產，水域更清澈、管理更嚴格、幾乎沒有水上兜售。連穿多座壯觀長水洞與古代水廟，與住宿窗外稻田形成互補。',
      features: [
        '連穿 4 至 9 座壯麗石灰岩長水洞，體驗更有層次',
        '園區管制嚴格、水質清澈，零水上小販干擾',
        '沿途停靠臨水古廟與電影取景地，風景磅礴靜謐',
        '稻田交給住宿陽台漫步，遊船專心看雙遺產山水'
      ],
      photo: 'img/trang-an-boat.webp',
      photoAlt: '長安石灰岩山前，船夫划著綠色小船',
      photoCaption: '長安遊船'
    }
  ];

  /* ---------- Day 7 博物館（2 選 1） ---------- */
  var DAY7_MUSEUMS = [
    {
      id: 'women',
      name: '越南婦女博物館',
      shortName: '越南婦女博物館',
      style: '多元人文與傳統工藝策展',
      duration: '建議停留 1.5 至 2 小時',
      cost: '40,000 VND（語音導覽另租）',
      hours: '每日 08:00 至 17:00',
      address: 'Vietnamese Women\'s Museum, 36 P. Ly Thuong Kiet, Hoan Kiem, Hanoi',
      summary: '河內口碑最高的深度人文展館。四層樓系統呈現越南 54 族婚俗、生活智慧、織陶工藝與女性歷史角色，動線清晰、故事感十足。',
      features: [
        '四層樓策展完整，從家庭生活延伸至傳統服飾工藝',
        '提供多語語音導覽，細聽展品背後的文化脈絡',
        '距還劍湖與法國區僅短程步行，接續午餐最順路',
        '館藏藍染、刺繡與漆器素材，為 Day 8 選物暖身'
      ],
      lunchLeg: '步行 11m',
      photo: 'img/women-museum.webp',
      photoAlt: '越南婦女博物館展廳內的傳統服飾與陶器'
    },
    {
      id: 'hoalo',
      name: '火爐監獄博物館',
      shortName: '火爐監獄博物館',
      style: '百年殖民與越戰歷史原址',
      duration: '建議停留 1.5 至 2 小時',
      cost: '50,000 VND（語音導覽另租）',
      hours: '每日 08:00 至 17:00',
      address: 'Hoa Lo Prison Relic, 1 P. Hoa Lo, Hoan Kiem, Hanoi',
      summary: '建於 19 世紀末法屬時期的歷史遺址，完整保留厚重石砌建築、原始廊道與近現代史料，貼近越南獨立歷程與越戰歲月。',
      features: [
        '法屬殖民時期與越戰雙軸史料保存完整',
        '推薦租借語音導覽，配合原址展廳閱讀更具臨場感',
        '展區全在歷史建築群內，動線緊湊不費腳力',
        '距 Metropole 車程約 5 分鐘，午後輕鬆銜接入住'
      ],
      lunchLeg: 'Grab 6m',
      photo: 'img/hoa-lo.webp',
      photoAlt: '火爐監獄黃牆與 Maison Centrale 拱門'
    }
  ];

  /* ---------- 四站慢旅動線與首頁四章節視覺卡 ---------- */
  var ROUTE_STOPS = [
    {
      id: 'ninhbinh',
      art: 'sampan',
      num: '01',
      shortLabel: '寧平稻浪',
      name: '寧平三谷金黃稻浪',
      days: 'Day 1 至 Day 3',
      jumpDay: 1,
      x: 44,
      y: 79,
      drive: '跨城專屬 SUV 2.5 至 3 小時',
      stayLabel: '平價稻田旅宿 2 晚',
      photo: 'img/bich-dong.webp',
      photoAlt: '寧平碧洞古寺依山而建的木造殿宇',
      highlight: '抵河內機場後直奔寧平連住兩晚稻田假期；翌日早班手搖船（三谷稻浪或長安水洞二選一），午後造訪百年石木發豔大教堂與碧洞古寺。'
    },
    {
      id: 'halong',
      art: 'junk',
      num: '02',
      shortLabel: '下龍灣雙船',
      name: '岸邊 4–5★ ＋ 兩趟一日船',
      days: 'Day 3 至 Day 5',
      jumpDay: 3,
      x: 81,
      y: 41,
      drive: '跨城專屬 SUV 3.5 小時赴白齋',
      stayLabel: '岸邊 4–5★ 飯店 2 晚',
      photo: 'img/lan-ha-bay.webp',
      photoAlt: '蘭哈灣碧綠海面與成排石灰岩島',
      highlight: 'Day 3 抵達先泡泳池純放空，Day 4 與 Day 5 分別搭兩艘不同海域的精品一日船（預設蘭哈灣＋拜子龍灣），每晚安穩睡岸邊大床且雙人省下萬元以上。'
    },
    {
      id: 'hanoi-old',
      art: 'oldtown',
      num: '03',
      shortLabel: '河內老城',
      name: '河內老城與平價老店',
      days: 'Day 5 至 Day 7',
      jumpDay: 5,
      x: 45,
      y: 37,
      drive: 'Day 5 傍晚碼頭搭 SUV 2.5 小時進老城',
      stayLabel: '拉西埃斯塔老城經典 2 晚',
      photo: 'img/st-joseph-hanoi.webp',
      photoAlt: '河內老城聖約瑟夫大教堂百年哥德式立面',
      highlight: 'Day 5 晚抵先吃薑黃烤魚；Day 6 串聯昇龍皇城、文廟、還劍湖、聖約瑟夫大教堂與靜巷蛋咖啡，午晚餐吃烤肉米線與鱔魚冬粉老店。'
    },
    {
      id: 'metropole',
      art: 'palace',
      num: '04',
      shortLabel: '百年五星',
      name: '百年傳奇五星收尾',
      days: 'Day 7 至 Day 9',
      jumpDay: 7,
      x: 48,
      y: 52,
      drive: '市區短程 Grab 10 分鐘／返機場 45 分鐘',
      stayLabel: '索菲特傳奇大都會 2 晚',
      photo: 'img/hanoi-metropole.webp',
      photoAlt: '河內百年傳奇索菲特大都會法式殖民白樓外觀',
      highlight: '深度逛完一館博物館後入住百年白樓，體驗住客專屬防空洞導覽、西湖與絲綢街真實工藝選物及草本越式洗頭，傍晚班機從容返台。'
    }
  ];

  /* ---------- 逐日行程（節奏 B｜Day 1–9） ---------- */
  var BASE_ITINERARY = [
    {
      day: 1,
      art: 'rice',
      short: '抵寧平',
      title: '抵達河內 → 直奔寧平稻田散步',
      stay: '__NB_STAY__',
      note: '',
      photo: { src: 'img/tam-coc-river.webp', alt: '寧平三谷河道兩側的喀斯特石山', caption: '三谷河道' },
      routeNodes: [
        { label: '內排機場 T2', sub: '09:30 抵・簡餐', leg: 'SUV 2.5h' },
        { label: '寧平稻田旅宿', sub: '14:00 入住小歇', leg: 'Grab 5–10m' },
        { label: '太微廟步道', sub: '16:15 散步', leg: '步行 15m' },
        { label: '三谷街上晚餐', sub: '18:15 家常越菜', leg: '' }
      ],
      items: [
        { time: '07:30–09:30', kind: 'indoor', art: 'plane', title: '越南航空 VN579 直飛河內內排 T2', desc: '飛行約 3 小時，越南時間比台灣慢 1 小時。清晨出發，建議 05:30 前到桃園機場報到。通關後領取行李並啟用 eSIM。', cost: '機票內含', address: 'Noi Bai International Airport T2' },
        { time: '09:30–11:15', kind: 'dining', art: 'pho', title: '內排機場簡單早午餐・整裝出發', desc: '於 T2 航廈享用熱騰騰越式河粉、法國麵包或咖啡簡餐，墊好胃再搭車最舒服。', cost: '餐飲自理', address: 'Noi Bai International Airport T2' },
        { time: '11:15–14:00', kind: 'indoor', art: 'suv', isNbStay: true, photo: { src: 'img/tam-coc.webp', alt: '從高處俯瞰三谷：石灰岩山谷間的稻田與吳同河', caption: '寧平三谷的山谷稻田' }, title: '專屬 7 人座 SUV 前往寧平並辦理入住', desc: '車程約 130 km（2.5 至 3 小時），直達所選寧平住宿。入住後先在房裡休息約 2 小時，避開午後日曬。', cost: '整車約 US$ 85 至 95', address: '__NB_ADDR__' },
        { time: '16:15–17:30', kind: 'outdoor', art: 'rice', photo: { src: 'img/thai-vi.webp', alt: '寧平太微廟石造殿宇與鐘樓，後方是喀斯特山', caption: '太微廟・陳朝古廟' }, title: '午後輕鬆散步：太微廟田畔步道', desc: '搭短程 Grab 到三谷田邊，沿平坦安靜的鄉間小路漫步約 20 至 30 分鐘，兩側盡是蓮花池、喀斯特石峰與金黃稻田，順訪陳朝太微廟（Thái Vi Temple）。', cost: '免費參觀', address: 'Thai Vi Temple, Tam Coc, Ninh Binh' },
        { time: '18:15', kind: 'dining', art: 'pho', editorial: true, title: '晚餐推薦：三谷小館（Tam Coc Délices）', desc: '三谷街區的家常越南小館，可點烤肉米線、香茅辣椒羊肉與蔬菜春捲。約 21:30 打烊。', cost: '餐飲自理', address: 'Tam Coc Délices Restaurants, Ninh Hai, Nam Hoa Lu, Ninh Binh' }
      ]
    },
    {
      day: 2,
      art: 'sampan',
      short: '寧平遊船',
      title: '__DAY2_TITLE__',
      stay: '__NB_STAY__',
      note: '發豔大教堂建議穿著遮肩及膝衣物；當日寧平境內短程與往返教堂皆搭 Grab 普通計程車即可。',
      photo: { src: 'img/phat-diem.webp', alt: '發豔大教堂石造鐘樓、庭院老樹與藍天', caption: '發豔大教堂' },
      routeNodes: [
        { label: '__DAY2_BOAT_LABEL__', sub: '__DAY2_BOAT_SUB__', leg: '__DAY2_BOAT_LEG__' },
        { label: '寧平稻田旅宿', sub: '__DAY2_REST_SUB__', leg: 'Grab 45m' },
        { label: '發豔大教堂', sub: '14:30 石木殿堂', leg: 'Grab 40m' },
        { label: '碧洞古寺散步', sub: '16:45 賞夕陽', leg: '' }
      ],
      items: [
        { time: '__DAY2_BOAT_TIME__', kind: 'outdoor', art: 'hat', isBoat: true, title: '__DAY2_BOAT_TITLE__', desc: '__DAY2_BOAT_DESC__', cost: '__DAY2_BOAT_COST__', address: '__DAY2_BOAT_ADDR__' },
        { time: '__DAY2_REST_TIME__', kind: 'indoor', art: 'stay', title: '回住宿午休與泳池避暑', desc: '避開正午最強烈日照，回涼爽客房沖澡、享用午餐或在泳池畔翻書發呆。', cost: '餐飲自理', address: '__NB_ADDR__' },
        { time: '13:45–16:00', kind: 'culture', art: 'temple', editorial: true, photo: { src: 'img/phat-diem-front.webp', alt: '發豔大教堂正面的石造拱門與越式飛簷鐘樓', caption: '發豔大教堂石造方亭' }, title: '發豔大教堂・東西方交融百年石木殿堂', desc: '建於 1875 至 1899 年，巧妙將石造新哥德拱廊與越南傳統飛簷廟宇結合，52 根巨大鐵木柱撐起莊嚴祭壇。', cost: '免費參觀（Grab 往返約 600k 至 800k VND）', address: 'Phat Diem Cathedral, 75 Phat Diem Dong, Kim Son, Ninh Binh' },
        { time: '16:45–18:00', kind: 'outdoor', art: 'temple', photo: { src: 'img/bich-dong.webp', alt: '寧平碧洞古寺石橋、山門與喀斯特山谷景致', caption: '碧洞古寺石橋荷池與山洞古剎' }, title: '順遊碧洞古寺・三谷田畔看夕陽', desc: '回程搭 Grab 直達碧洞古寺入口，輕鬆步行欣賞石橋荷池與山洞古寺，或於田邊咖啡館放空（體力充沛亦可選訪舞洞）。', cost: '碧洞免費／舞洞選配約 150,000 VND', address: 'Bich Dong Pagoda, Ninh Binh' },
        { time: '18:30', kind: 'dining', art: 'pho', title: '三谷街區晚餐', desc: '在三谷街上找間小館，或回住宿用餐早點休息。', cost: '餐飲自理', address: 'Van Lam Village, Tam Coc, Ninh Binh' }
      ]
    },
    {
      day: 3,
      art: 'cable',
      short: '抵下龍灣',
      title: '前往下龍灣・岸邊 4–5★ 放空與夕陽海灣',
      stay: '__HL_STAY__',
      note: 'Day 3 不趕船！先舒爽入住連住兩晚的岸邊飯店，把精神留給 Day 4–5 的兩趟一日郵輪。',
      photo: { src: 'img/titop.webp', alt: '從高處俯瞰下龍灣海面與停泊的遊船', caption: '下龍灣海面' },
      routeNodes: [
        { label: '寧平稻田旅宿', sub: '09:00 睡飽退房', leg: 'SUV 3.5h' },
        { label: '白齋海鮮午餐', sub: '12:30 鴻幸海鮮館', leg: '車程 10m' },
        { label: '岸邊飯店放空', sub: '14:00 泳池避暑', leg: 'Grab 10m' },
        { label: '女王纜車', sub: '16:30 夕陽海灣', leg: '' }
      ],
      items: [
        { time: '09:00–12:30', kind: 'indoor', art: 'suv', title: '睡飽退房・專屬 7 人座 SUV 前往下龍灣白齋', desc: '免趕上午船班，吃飽早餐後從容出發，沿途補眠約 3.5 小時抵達白齋海岸。', cost: '整車約 US$ 90 至 100', address: '__HL_ADDR__' },
        { time: '12:30–14:00', kind: 'dining', art: 'pho', editorial: true, title: '在地老字號午餐：鴻幸海鮮館（Hồng Hạnh 3）', desc: '白齋當地人與回訪旅人最愛的海鮮名店，推薦現蒸鮮蝦、蒜香炒蜆與清甜蛤蜊湯，明碼實價安心點菜。', cost: '餐飲自理', address: 'Hong Hanh 3 Restaurant, 50 Ha Long, Bai Chay, Quang Ninh' },
        { time: '14:00–16:15', kind: 'stay', art: 'stay', isHalongStay: true, title: '入住下龍灣岸邊飯店・泳池避暑純放空', desc: '辦理連住兩晚入住手續，徹底避開正午酷熱，在無邊際泳池或私人沙灘慢享海灣假期。', cost: '已併入試算', address: '__HL_ADDR__' },
        { time: '16:30–18:30', kind: 'outdoor', art: 'cable', photo: { src: 'img/cable-car.webp', alt: '下龍女王纜車的雙層大車廂正離開白齋站', caption: '下龍女王纜車' }, title: '黃昏搭下龍女王纜車，或提早看廣寧博物館', desc: '搭跨海雙層纜車從高空看石灰岩島群與夕陽。想改看「黑煤礦」外牆的廣寧博物館，泳池時間要縮短，15:30 前抵達，館方 17:00 閉館。', cost: '纜車約 380k VND／博物館約 40k VND', address: 'Sun World Ha Long Queen Cable Car' },
        { time: '19:00', kind: 'dining', art: 'pho', photo: { src: 'img/bai-chay-dusk.webp', alt: '白齋海灣金黃夕陽與對岸城市剪影', caption: '白齋海灣黃昏' }, title: '白齋海景晚餐與岸邊散步', desc: '於海岸餐廳輕鬆享用晚餐（入住珍珠獨島亦可留島用餐），早點休息，明天出海。', cost: '餐飲自理', address: 'Bai Chay, Ha Long' }
      ]
    },
    {
      day: 4,
      art: 'kayak',
      short: '__DAY4_SHORT__',
      title: '__DAY4_TITLE__',
      stay: '__HL_STAY__',
      note: '海灣內訊號時有起伏，恰好專心沉浸於山海之間；傍晚回到同一間飯店免收行李超輕鬆。',
      photo: { src: 'img/hero-halong.webp', alt: '晨曦薄霧灑落於下龍灣層疊喀斯特石灰岩島群，平靜海面上點綴傳統木船', caption: '下龍灣一日航行' },
      routeNodes: [],
      items: []
    },
    {
      day: 5,
      art: 'junk',
      short: '__DAY5_SHORT__',
      title: '__DAY5_TITLE__',
      stay: '拉西埃斯塔老城經典飯店（La Siesta Classic Ma May）',
      note: '今日退房後大件行李直接交給跨城 SUV 司機（或寄放碼頭貴賓室），輕裝上船最自在。',
      photo: { src: 'img/bai-tu-long.webp', alt: '拜子龍灣海面上矗立的石灰岩島', caption: '拜子龍灣' },
      routeNodes: [],
      items: []
    },
    {
      day: 6,
      art: 'temple',
      short: '古蹟老城',
      title: '昇龍皇城・文廟・老城散步與在地老店',
      stay: '拉西埃斯塔老城經典飯店（La Siesta Classic Ma May）',
      note: '聖約瑟夫大教堂開放至 17:00。老店多半只收現金，記得帶小鈔。',
      photo: { src: 'img/st-joseph-hanoi.webp', alt: '河內老城聖約瑟夫大教堂哥德式雙塔立面', caption: '聖約瑟夫大教堂' },
      routeNodes: [
        { label: '昇龍皇城', sub: '09:45 世界遺產', leg: 'Grab 8m' },
        { label: '烤肉米線午餐', sub: '12:00 老店', leg: 'Grab 8m' },
        { label: '文廟', sub: '13:15 進士石碑', leg: 'Grab 10m' },
        { label: '還劍湖與大教堂', sub: '15:00 湖畔散步', leg: '步行 4m' },
        { label: '靜巷蛋咖啡', sub: '16:20 陶藝館', leg: '步行 11m' },
        { label: '鱔魚冬粉晚餐', sub: '18:30 老店', leg: '' }
      ],
      items: [
        { time: '09:45–11:45', kind: 'culture', art: 'temple', editorial: true, photo: { src: 'img/thang-long.webp', alt: '昇龍皇城端門城樓與草坪', caption: '昇龍皇城端門' }, title: '昇龍皇城遺址與 D67 越戰地下指揮所', desc: '園區遼闊具深度，從容細看歷代皇朝考古遺址、端門與保存完好的地下軍事歷史空間。', cost: '100,000 VND', address: 'Imperial Citadel of Thang Long, 19C P. Hoang Dieu, Ba Dinh, Hanoi' },
        { time: '12:00–13:00', kind: 'dining', art: 'pho', editorial: true, title: '老店午餐：得金烤肉米線（Bún chả Đắc Kim）', desc: '1960 年代開業的老城名店，炭烤豬肉與肉丸泡酸甜魚露，配米線和香草，可加點炸蟹肉春捲。', cost: '約 70,000 至 120,000 VND／人（備現金）', address: 'Bun Cha Dac Kim, 1 P. Hang Manh, Hoan Kiem, Hanoi' },
        { time: '13:15–14:45', kind: 'culture', art: 'temple', photo: { src: 'img/hanoi-heritage.webp', alt: '河內文廟－國子監綠意盎然的對稱紅磚大道與百年古樹', caption: '文廟－國子監千年進士石碑庭院' }, title: '文廟－國子監與 Craft Link 公平貿易工藝店', desc: '五進古樹庭院林蔭充沛，欣賞越南第一座大學建築與進士石碑，順逛旁側 Craft Link 公平貿易織品刺繡。', cost: '文廟 70,000 VND', address: 'Temple of Literature, 58 P. Quoc Tu Giam, Dong Da, Hanoi' },
        { time: '15:00–16:20', kind: 'outdoor', art: 'oldtown', photo: { src: 'img/hoan-kiem.webp', alt: '還劍湖中央小島上的龜塔', caption: '還劍湖龜塔' }, title: '玉山祠・還劍湖與聖約瑟夫大教堂', desc: '先搭 Grab 到玉山祠，沿湖畔樹蔭往西南走約 12 分鐘到大教堂，看完就在蛋咖啡靜巷旁。', cost: '玉山祠 50,000 VND／教堂免費', address: 'Ngoc Son Temple, Hoan Kiem, Hanoi' },
        { time: '16:20–17:20', kind: 'culture', art: 'phin', photo: { src: 'img/egg-coffee.webp', alt: '河內 Giảng 咖啡館的蛋咖啡，奶泡濃厚', caption: '河內蛋咖啡' }, title: 'Chân Cầm 靜巷小歇：Hiên Vân 陶藝與 Loading T', desc: '8 號一樓賞李陳朝古越柴燒灰釉陶，二樓優雅老宅慢品溫潤肉桂蛋咖啡；斜對面另有自烘館 Blackbird Coffee。', cost: '咖啡與選品自理', address: 'Hiên Vân Ceramics, 8 P. Chan Cam, Hoan Kiem, Hanoi' },
        { time: '17:30–18:15', kind: 'indoor', art: 'stay', title: '回 La Siesta 沖澡休息', desc: '步行約 11 分鐘回飯店，沖個澡再出門吃晚餐。', cost: '住宿內含', address: 'La Siesta Classic Ma May, 94 P. Ma May, Hoan Kiem, Hanoi' },
        { time: '18:30–20:00', kind: 'dining', art: 'pho', editorial: true, photo: { src: 'img/old-quarter-night.webp', alt: '河內老城夜裡擠滿人的小吃街', caption: '老城夜晚小吃街' }, title: '老店晚餐：東盛鱔魚冬粉（Miến lươn Đông Thịnh）', desc: '開了四十多年的小店，招牌是酥炸鱔魚冬粉，乾拌或湯的都有。步行約 13 分鐘，吃完慢慢逛夜晚的老城。', cost: '約 50,000 至 60,000 VND／碗（備現金）', address: 'Mien Luon Dong Thinh, 87 P. Hang Dieu, Hoan Kiem, Hanoi' }
      ]
    },
    {
      day: 7,
      art: 'palace',
      short: '移師五星',
      title: '深度博物館散策 → 百年五星純放空',
      stay: '索菲特傳奇大都會飯店（Sofitel Legend Metropole Hanoi）',
      note: '抵達 Metropole 時請先向禮賓部預約傍晚住客專屬防空洞導覽。',
      photo: { src: 'img/hanoi-opera.webp', alt: '河內歌劇院黃白立面、圓頂與棕櫚樹', caption: '河內歌劇院' },
      routeNodes: [
        { label: 'La Siesta 退房', sub: '10:15 赴法國區', leg: 'Grab 10m' },
        { label: '__DAY7_MUSEUM__', sub: '10:45 深度參觀', leg: '__DAY7_LUNCH_LEG__' },
        { label: 'Luk Lak 午餐', sub: '12:45 北越山區菜', leg: '步行 6m' },
        { label: 'Metropole 慢活', sub: '下午茶與防空洞', leg: '步行 13m' },
        { label: '糯米飯晚餐', sub: '19:00 老店', leg: '' }
      ],
      items: [
        { time: '10:15–10:30', kind: 'indoor', art: 'suv', title: '退房搭 Grab 赴 Metropole 寄放行李', desc: '睡到自然醒悠閒退房，10 分鐘車程將行李交給百年傳奇飯店禮賓部並預約防空洞導覽。', cost: '短程 Grab', address: 'Sofitel Legend Metropole Hanoi, 15 P. Ngo Quyen, Hoan Kiem, Hanoi' },
        { time: '10:45–12:30', kind: 'culture', art: 'temple', isMuseum: true, editorial: true, title: '__DAY7_MUSEUM_TITLE__', desc: '__DAY7_MUSEUM_DESC__', cost: '__DAY7_MUSEUM_COST__', address: '__DAY7_MUSEUM_ADDR__' },
        { time: '12:45–14:00', kind: 'dining', art: 'pho', title: '歌劇院旁午餐：Luk Lak 北越山區菜', desc: '點幾道菜分著吃，價位中等，吃完步行約 6 分鐘就到 Metropole。', cost: '約 200,000 VND／人起', address: 'Luk Lak, 4A P. Le Thanh Tong, Hoan Kiem, Hanoi' },
        { time: '14:00–16:45', kind: 'dining', art: 'palace', isHanoiStay: true, photo: { src: 'img/hanoi-metropole.webp', alt: '索菲特傳奇大都會飯店經典法式白牆與綠蔭庭院', caption: '1901 年百年傳奇・庭園泳池與法式下午茶' }, title: '入住百年五星 Metropole・泳池與 Le Club 下午茶', desc: '推薦入住歌劇院翼或翻新歷史翼，於優雅白牆庭園與泳池畔放空，午後享經典法越茶點時光。', cost: '下午茶約 750,000 VND', address: 'Sofitel Legend Metropole Hanoi, 15 P. Ngo Quyen, Hoan Kiem, Hanoi' },
        { time: '17:00 / 18:00', kind: 'culture', art: 'cave', title: '住客專屬 Path of History 防空洞導覽', desc: '隨專人步入 1960 年代越戰期間真實使用、整修保存至今的地下歷史迴廊。', cost: '住客專屬免費', address: 'Sofitel Legend Metropole Hanoi, 15 P. Ngo Quyen, Hoan Kiem, Hanoi' },
        { time: '19:00', kind: 'dining', art: 'pho', editorial: true, title: '老店晚餐：燕糯米飯（Xôi Yến）', desc: '1997 年開到現在的糯米飯專賣店，薑黃糯米飯鋪綠豆泥與油蔥，再自選滷肉、雞肉或滷蛋。從飯店步行約 13 分鐘。', cost: '約 35,000 至 72,000 VND／碗（備現金）', address: 'Xoi Yen, 35B P. Nguyen Huu Huan, Hoan Kiem, Hanoi' }
      ]
    },
    {
      day: 8,
      art: 'textile',
      short: '工藝採買',
      title: '西湖永續織品・老城選物與精緻越式洗頭',
      stay: '索菲特傳奇大都會飯店（Sofitel Legend Metropole Hanoi）',
      note: '中午買完手工黑巧克力後先送回飯店房間妥善保冷，輕裝再出門逛街最愜意。',
      photo: { src: 'img/west-lake-hanoi.webp', alt: '河內西湖寧靜湖畔與夕陽城市遠景', caption: '西湖畔慢步與永續工藝採買' },
      routeNodes: [
        { label: '西湖畔選物', sub: '10:15 藍染與咖啡', leg: 'Grab 18m' },
        { label: '河粉午餐與 Marou', sub: '12:00 老城・可可', leg: 'Grab 6m' },
        { label: '回飯店放戰利品', sub: '13:45 輕裝續逛', leg: 'Grab 8m' },
        { label: '絲綢街與越式洗頭', sub: '14:15 選物・17:00', leg: 'Grab 5m' },
        { label: '粉捲晚餐', sub: '19:15 老店', leg: '' }
      ],
      items: [
        { time: '10:15–11:45', kind: 'culture', art: 'textile', title: '西湖畔慢步：Kilomet109 與 Oriberry 小農咖啡', desc: '睡飽後搭 Grab 赴西湖畔，選購登上倫敦設計雙年展的天然藍染服飾，順遊同街 28 號採買越南在地小農阿拉比卡精品豆。', cost: '採買自理', address: 'Kilomet109, 64 P. Quang An, Tay Ho, Hanoi' },
        { time: '12:10–13:40', kind: 'dining', art: 'pho', photo: { src: 'img/maison-marou.webp', alt: 'Maison Marou 河內店紅門藍招牌的臨街店面', caption: 'Maison Marou 河內店' }, title: '李國師 10 號河粉（Phở 10 Lý Quốc Sư）＋ Maison Marou 旗艦店', desc: '在大教堂旁吃一碗牛肉河粉，再步行約 15 分鐘到 Maison Marou 喝熱可可、挑單一產區黑巧克力禮盒。', cost: '餐飲與禮盒自理', address: 'Phở 10 Lý Quốc Sư, 10 P. Ly Quoc Su, Hoan Kiem, Hanoi' },
        { time: '13:45–14:15', kind: 'indoor', art: 'gift', title: '回 Metropole 放戰利品・輕裝續逛', desc: '將剛買好的手工黑巧克力與選品送回房間保冷安置，卸下提袋馬上輕裝出發。', cost: '住宿內含', address: 'Sofitel Legend Metropole Hanoi, 15 P. Ngo Quyen, Hoan Kiem, Hanoi' },
        { time: '14:15–16:45', kind: 'culture', art: 'textile', editorial: true, photo: { src: 'img/old-quarter.webp', alt: '河內老城小街，挑扁擔的小販走過花攤', caption: '河內老城街景' }, title: '絲綢街與法國區職人選物巡禮', desc: '先逛緊鄰飯店的 Hanoia Press Club，再搭 Grab 到絲綢街看 Tanmy Design、SilkyVietnam，最後到 Anne’s Maison 買腰果禮盒，前後約兩個半小時。', cost: '採買自理', address: 'Hanoia Press Club, 12 P. Ly Dao Thanh, Hoan Kiem, Hanoi' },
        { time: '17:00–19:00', kind: 'dining', art: 'spa', editorial: true, title: '精緻越式草本洗頭體驗（或選配飯店 SPA）', desc: '60 至 90 分鐘高質感越式養生洗頭（Gội đầu dưỡng sinh），推薦老城 Meritel 飯店內的 Ve’Hanoi，或回飯店做 Le Spa du Metropole（價位較高）。', cost: '洗頭約 400k 至 800k VND（NT$ 520 至 1,040）', address: 'Meritel Hanoi, 151-153 P. Hang Bong, Hoan Kiem, Hanoi' },
        { time: '19:15', kind: 'dining', art: 'pho', editorial: true, title: '老店晚餐：青雲粉捲（Bánh cuốn gia truyền Thanh Vân）', desc: '家傳數代的現蒸粉捲，薄米皮包絞肉與木耳，沾魚露吃。晚上營業到約 21:00；臨時沒開就改吃月記雞肉河粉（Phở gà Nguyệt，5B Phủ Doãn）。', cost: '約 50,000 至 120,000 VND／人（備現金）', address: 'Banh Cuon Thanh Van, 14 P. Hang Ga, Hoan Kiem, Hanoi' }
      ]
    },
    {
      day: 9,
      art: 'plane',
      short: '從容返台',
      title: '五星早餐睡到自然醒 → 搭機返台',
      stay: '溫暖的家',
      note: '易碎古越陶瓷、天然漆器與手工黑巧克力建議包裹妥當並隨身手提登機。',
      photo: { src: 'img/noi-bai-airport.webp', alt: '河內內排國際機場第二航廈登機門與現代玻璃帷幕外觀', caption: '河內內排國際機場從容返台' },
      routeNodes: [
        { label: 'Metropole 早餐', sub: '09:00 睡到自然醒', leg: '步行 5m' },
        { label: '歌劇院周邊散步', sub: '12:00 退房寄行李', leg: 'Grab 45m' },
        { label: '內排國際機場 T2', sub: '14:30 寬裕報到', leg: '飛行 2h50m' },
        { label: '桃園國際機場', sub: '21:10 溫暖返抵', leg: '' }
      ],
      items: [
        { time: '09:00–11:30', kind: 'dining', art: 'suitcase', title: 'Metropole 睡到自然醒早餐與細心打包', desc: '告別早班機倉促，在傳奇白樓庭園慢享最後一頓豐盛早餐並從容整理行李。', cost: '住宿含早', address: 'Sofitel Legend Metropole Hanoi, 15 P. Ngo Quyen, Hoan Kiem, Hanoi' },
        { time: '12:00–13:30', kind: 'culture', art: 'gift', title: '退房寄放行李・歌劇院周邊最後散步', desc: '行李寄放飯店，到步行約 5 分鐘的 Trang Tien Plaza 吹冷氣、補買伴手禮，或在附近吃點輕食。想更悠閒就留在飯店庭園喝咖啡。', cost: '採買與餐飲自理', address: 'Trang Tien Plaza, 24 P. Hai Ba Trung, Hoan Kiem, Hanoi' },
        { time: '13:45–14:30', kind: 'indoor', art: 'suv', title: '搭 Grab 計程車赴內排國際機場 T2', desc: '車程僅約 45 分鐘，保留近 3 小時寬裕辦理登機與退稅。', cost: 'Grab 計程車約 350k 至 450k VND', address: 'Noi Bai International Airport T2' },
        { time: '17:20–21:10', kind: 'indoor', art: 'plane', title: '越南航空 VN578 溫暖返抵桃園', desc: '飛行約 2 小時 50 分，晚間抵台，建議先安排好回家的交通。', cost: '機票內含', address: '台灣桃園國際機場' }
      ]
    }
  ];

  /* ---------- 河內值得停下來的地方（只放河內；寧平景點在逐日行程） ---------- */
  var VERIFIED_GUIDE = [
    { id: 'hanoia-pc', name: 'Hanoia Press Club', cat: 'craft', badge: '精品合作天然漆器', day: 'Day 8 午後', hours: '每日 09:30 至 20:00', addr: '12 P. Ly Dao Thanh, Hoan Kiem, Hanoi', desc: '2025 年全新旗艦店，緊鄰 Metropole 飯店步行可達。每件生漆作品歷經上百天與十餘道手工打磨，光澤溫潤深邃。' },
    { id: 'hanoia-house', name: 'Hanoia House', cat: 'craft', badge: '老宅旗艦選物', day: 'Day 8 午後', hours: '每日 09:00 至 20:00', addr: '38 P. Hang Dao, Hoan Kiem, Hanoi', desc: '融合歷史建築氛圍的漆器旗艦店，托盤、珠寶盒與居家擺件品項最完整，提供精品級禮盒包裝。' },
    { id: 'hien-van', name: 'Hiên Vân Ceramics', cat: 'craft', badge: '古越灰釉柴燒陶', day: 'Day 6 下午', hours: '每日 09:00 至 18:00', addr: '8 P. Chan Cam, Hoan Kiem, Hanoi', desc: '深耕研究 11 世紀李陳朝古越陶瓷，採純天然稻殼灰釉柴燒，器形清雅且釉色獨一無二，到訪前可請飯店確認開放。' },
    { id: 'bat-trang', name: 'Authentic Bat Trang', cat: 'craft', badge: '窯場直營茶器', day: 'Day 8 選配', hours: '每日 08:00 至 23:00', addr: '115 P. Hang Gai, Hoan Kiem, Hanoi', desc: '直接對接鉢場 Gia Oanh 窯場，精選窯變青釉茶具與花器，在市區即可安心收藏職人手作。' },
    { id: 'kilomet109', name: 'Kilomet109', cat: 'textile', badge: '倫敦設計雙年展', day: 'Day 8 上午', hours: '週二至日 10:00 至 19:00', addr: '64 P. Quang An, Tay Ho, Hanoi', desc: '設計師 Thao Vu 攜手北越少數民族手織與天然藍染、烏木果染，打造備受國際讚譽的永續慢時尚服飾。' },
    { id: 'craft-link', name: 'Craft Link', cat: 'textile', badge: '公平貿易工藝', day: 'Day 6 下午', hours: '每日 09:00 至 18:00', addr: '51 P. Van Mieu, Dong Da, Hanoi', desc: '緊鄰文廟步行可達，定價公開透明，協助傳承與保存越南各族細緻刺繡與傳統織布技藝。' },
    { id: 'tanmy', name: 'Tanmy Design', cat: 'textile', badge: '三層樓選物旗艦', day: 'Day 8 午後', hours: '每日 08:00 至 20:00', addr: '61 P. Hang Gai, Hoan Kiem, Hanoi', desc: '絲綢街指標性設計選品店，集結純絲圍巾、服飾與傳統手工刺繡，空間優雅明亮且標價透明。' },
    { id: 'silky', name: 'SilkyVietnam', cat: 'textile', badge: '純絲植物天然染', day: 'Day 8 午後', hours: '每日 09:00 至 21:00', addr: '78 P. Hang Gai, Hoan Kiem, Hanoi', desc: '堅持越南 100% 純絲與植物天然染色工藝，花色現代耐看且觸感絲滑親膚。' },
    { id: 'marou', name: 'Maison Marou Flagship', cat: 'cafe', badge: '單一產區精品可可', day: 'Day 8 中午', hours: '每日 09:00 至 22:30', addr: '91 P. Tho Nhuom, Cua Nam, Hanoi', desc: '挑高寬敞的巧克力聖殿，可邊享現煮熱可可與甜點，邊挑選各省產區黑巧克力禮盒。' },
    { id: 'oriberry', name: 'Oriberry Coffee', cat: 'cafe', badge: '小農阿拉比卡', day: 'Day 8 上午', hours: '西湖店 07:30 至 21:00', addr: '28 P. Quang An, Tay Ho, Hanoi', desc: '與越南在地小農契作高品質阿拉比卡豆，風味乾淨醇厚，推薦造訪西湖 28 號門市。' },
    { id: 'loading-t', name: 'Loading T café', cat: 'cafe', badge: '法屬老宅肉桂蛋咖啡', day: 'Day 6 下午', hours: '每日 09:00 至 22:00', addr: '8 P. Chan Cam, Hoan Kiem, Hanoi', desc: '隱身於 Hiên Vân 陶藝館二樓，木格花磚老宅氛圍優雅靜謐，招牌肉桂蛋咖啡香醇滑順不甜膩。' },
    { id: 'blackbird', name: 'Blackbird Coffee', cat: 'cafe', badge: '自烘精品咖啡館', day: 'Day 6 順遊', hours: '每日 07:00 至 21:00', addr: '5 P. Chan Cam, Hoan Kiem, Hanoi', desc: '就在 Loading T 斜對面，河內極受口碑好評的自烘單品與配方咖啡豆選購點。' },
    { id: 'trung-nguyen', name: 'Trung Nguyên Legend', cat: 'cafe', badge: '經典濾壺禮盒', day: '自由順遊', hours: '每日 06:30 至 22:30', addr: '5 P. Ly Quoc Su, Hoan Kiem, Hanoi', desc: '適合挑選傳統越式滴滴壺（Phin）套組與典雅深焙禮盒，自用送禮兩相宜。' },
    { id: 'annes', name: 'Anne’s Maison', cat: 'gift', badge: '精選帶皮腰果禮盒', day: 'Day 8 午後', hours: '每日 09:00 至 22:00', addr: '119 P. Hang Buom, Hoan Kiem, Hanoi', desc: '門市整潔衛生、包裝體面精緻且支援刷卡，一站購齊飽滿腰果、果乾與咖啡好禮。' },
    { id: 'star-kitchen', name: 'Star Kitchen', cat: 'gift', badge: '日籍團隊嚴選品管', day: 'Day 8 選配', hours: '每日 09:00 至 21:00', addr: '15B P. Duong Thanh, Hoan Kiem, Hanoi', desc: '主打精緻獨立小包裝多口味腰果禮盒與餅乾，貼合台灣旅客送禮習慣。' },
    { id: 'trang-tien', name: 'Trang Tien Plaza', cat: 'gift', badge: '法式精品百貨', day: 'Day 8 選配', hours: '每日 09:00 至 22:00', addr: '24 P. Hai Ba Trung, Hoan Kiem, Hanoi', desc: '距 Metropole 步行 5 分鐘，空間優雅寬敞，適合午後順遊國際精品與居家香氛。' },
    { id: 'thang-long', mapName: 'Imperial Citadel of Thang Long', name: '昇龍皇城與 D67 碉堡', cat: 'culture', badge: '世界文化遺產', day: 'Day 6 上午', hours: '週二至日 08:00 至 17:00', addr: '19C P. Hoang Dieu, Ba Dinh, Hanoi', desc: '見證歷代皇朝風華的考古遺址，以及保存完好的越戰地下軍事指揮空間。' },
    { id: 'women-museum', mapName: 'Vietnamese Women\'s Museum', name: '越南婦女博物館', cat: 'culture', badge: '高水準人文策展', day: 'Day 7 上午', hours: '每日 08:00 至 17:00', addr: '36 P. Ly Thuong Kiet, Hoan Kiem, Hanoi', desc: '四層樓系統呈現各民族婚俗、織陶工藝與歷史角色，推薦租借多語語音導覽細細聆聽。' },
    { id: 'hoa-lo', mapName: 'Hoa Lo Prison Relic', name: '火爐監獄博物館', cat: 'culture', badge: '殖民與越戰原址', day: 'Day 7 選配', hours: '每日 08:00 至 17:00', addr: '1 P. Hoa Lo, Hoan Kiem, Hanoi', desc: '全室內史料展區規劃完善，是貼近並讀懂北越近現代史的經典據點。' },
    { id: 'vehanoi-spa', name: 'Ve’Hanoi Wellness & Spa', cat: 'wellness', badge: '五星飯店規格洗頭', day: 'Day 8 傍晚', hours: '每日 09:00 至 22:00', addr: '151-153 P. Hang Bong, Hoan Kiem, Hanoi', desc: '座落於老城五星 Meritel Hanoi 飯店內，提供草本養生洗頭結合蒸氣與芳療體驗，環境靜謐且服務細緻。' },
    { id: 'luk-lak', name: 'Luk Lak', cat: 'dining', badge: '北越山區菜', day: 'Day 7 午餐', hours: '每日 07:30 至 21:30', addr: '4A P. Le Thanh Tong, Hoan Kiem, Hanoi', desc: '細膩詮釋北越山區風味的質感餐廳，招牌黃皮葉烤五花與糯米塞乳鴿極具記憶點。' },
    { id: 'cha-ca', name: '昇龍薑黃烤魚（Chả Cá Thăng Long）', cat: 'dining', badge: '約 200k VND', day: 'Day 5 晚餐', hours: '每日 10:00 至 22:00（最後點餐約 21:15）', addr: '6B P. Duong Thanh, Hoan Kiem, Hanoi', desc: '薑黃魚片在桌邊鐵鍋現煎，拌大把青蔥蒔蘿，配米線與花生。' },
    { id: 'dac-kim', name: '得金烤肉米線（Bún chả Đắc Kim）', cat: 'dining', badge: '1960 年代老店', day: 'Day 6 午餐', hours: '每日約 09:00 至 21:00', addr: '1 P. Hang Manh, Hoan Kiem, Hanoi', desc: '炭烤豬肉與肉丸泡酸甜魚露，配米線與香草，一份約 70k 至 120k VND。' },
    { id: 'dong-thinh', name: '東盛鱔魚冬粉（Miến lươn Đông Thịnh）', cat: 'dining', badge: '四十多年老店', day: 'Day 6 晚餐', hours: '每日 06:30 至 22:00', addr: '87 P. Hang Dieu, Hoan Kiem, Hanoi', desc: '酥炸鱔魚配冬粉，乾拌或湯的都有，一碗約 50k 至 60k VND。' },
    { id: 'xoi-yen', name: '燕糯米飯（Xôi Yến）', cat: 'dining', badge: '1997 年老店', day: 'Day 7 晚餐', hours: '每日 06:00 至約 24:00', addr: '35B P. Nguyen Huu Huan, Hoan Kiem, Hanoi', desc: '薑黃糯米飯鋪綠豆泥與油蔥，自選配料，一碗約 35k 至 72k VND。' },
    { id: 'pho-10', name: '李國師 10 號河粉（Phở 10 Lý Quốc Sư）', cat: 'dining', badge: '大教堂旁', day: 'Day 8 午餐', hours: '每日 06:00 至 21:45', addr: '10 P. Ly Quoc Su, Hoan Kiem, Hanoi', desc: '大教堂旁的牛肉河粉店，生熟牛肉可選，出餐快。' },
    { id: 'thanh-van', name: '青雲粉捲（Bánh cuốn gia truyền Thanh Vân）', cat: 'dining', badge: '家傳老店', day: 'Day 8 晚餐', hours: '早上至中午；晚間約 17:00 至 21:00', addr: '14 P. Hang Ga, Hoan Kiem, Hanoi', desc: '現蒸薄米皮包絞肉與木耳，約 50k 至 120k VND。' }
  ];

  var QUALITY_CHOICES = [
    { pick: '岸邊 4–5★ 連住 2 晚＋兩趟一日船', instead: '兩天走不同海域（景點 0% 重複），晚上回陸地安穩睡大床，雙人直接省下約 NT$ 1.6 萬至 3 萬元。' },
    { pick: '發豔大教堂與寧平手搖船（三谷／長安二選一）', instead: '取代人工重建比例高的華閭古都，自由選盛黃稻浪或世界雙遺產壯闊水洞。' },
    { pick: '河內平價老店', instead: '不吃高價品嚐菜單，改吃烤魚、烤肉米線、鱔魚冬粉與河粉，一餐多在 200k VND 以內。' },
    { pick: 'Loading T 靜巷老宅蛋咖啡', instead: '告別排隊喧囂的觀光熱點，在花磚老屋二樓優雅品味肉桂蛋咖啡。' },
    { pick: '一間博物館慢慢看（婦女博物館／火爐監獄二選一）', instead: '避開流水線劇院演出，留一個上午專心看懂一間館。' },
    { pick: 'Hiên Vân 古越陶藝與窯場直營', instead: '省去批發市場摸索時間，直達具研究脈絡與原創美感的器物選品。' },
    { pick: 'Oriberry 小農精品阿拉比卡', instead: '支持永續透明契作，遠離香精調和或具爭議的咖啡商品。' },
    { pick: 'Tanmy、SilkyVietnam、Kilomet109', instead: '嚴選品牌透明、堅持純絲與植物染色的設計館，逛街從容零殺價壓力。' }
  ];

  var CHECKLIST_DATA = [
    {
      id: 'g1',
      art: 'plane',
      group: '出發前 2 至 3 個月：鎖定機票與夢想住宿',
      startRel: -90,
      endRel: -60,
      items: [
        { id: 'c1', text: '預訂越南航空 VN579／VN578（週六 07:30 去、隔週週日 17:20 回），付款前到越航官網核對最新起降時間' },
        { id: 'c2', text: '預訂寧平稻田旅宿（2 晚）、下龍灣岸邊 4–5★ 飯店（2 晚）與河內 La Siesta／Metropole（各 2 晚）' },
        { id: 'c3', text: '向官方業務或認證代理預訂兩趟一日郵輪純登船名額（預設 Jade Sails 蘭哈灣＋La Muse 拜子龍灣，不含河內接駁）' },
        { id: 'c4', text: '訂船時再次核對登船碼頭（團洲國際碼頭 vs 下龍國際郵輪港）與報到集合時間' }
      ]
    },
    {
      id: 'g3',
      art: 'passport',
      group: '出發前 1 至 2 週：證件、專車與網路',
      startRel: -14,
      endRel: -7,
      items: [
        { id: 'c7', text: '申請越南電子簽證（E-Visa，約 US$ 25／人）並列印紙本隨身攜帶' },
        { id: 'c8', text: '預約跨城專屬 7 人座 SUV（機場→寧平、寧平→白齋、Day 5 傍晚下龍國際港→河內老城）；註明 Day 5 行李需寄放車上或碼頭貴賓室' },
        { id: 'c9', text: '預約 Day 8 越式洗頭（或 SPA）時段' },
        { id: 'c10', text: '開通越南 eSIM 上網方案，並預先下載 Grab 綁定信用卡方便市區叫車' }
      ]
    },
    {
      id: 'g4',
      art: 'rice',
      group: '出發前 1 週：稻況與現金確認',
      startRel: -7,
      endRel: -2,
      items: [
        { id: 'c11', text: '請寧平住宿回報當週三谷稻浪轉黃與收割進度' },
        { id: 'c12', text: '兌換足夠越盾現金小鈔（老店小吃、船票、小費與門票使用）' },
        { id: 'c13', text: '出發前請飯店協助確認 Hiên Vân Ceramics 陶藝館當日開放時間' },
        { id: 'c18', text: '請住宿確認發豔大教堂週日開放時間，並請河內飯店確認老店當天有營業' }
      ]
    },
    {
      id: 'g5',
      art: 'suitcase',
      group: '五月下旬輕旅行裝備清單',
      startRel: null,
      endRel: null,
      items: [
        { id: 'c14', text: '輕便折疊傘與防曬小物（墨鏡、草帽、防曬乳與防蚊液）' },
        { id: 'c15', text: '泳裝、快乾衣物與輕便防水拖鞋（兩趟一日船獨木舟與潟湖戲水必備）' },
        { id: 'c16', text: '遮肩及膝優雅輕裝（參觀發豔大教堂與聖約瑟夫大教堂適用）' },
        { id: 'c17', text: '軟質衣物與氣泡袋，預留手提空間守護陶瓷、漆器與手工黑巧克力' }
      ]
    }
  ];

  return {
    FX_USD: FX_USD,
    FX_VND_1M: FX_VND_1M,
    WEEKDAY_ZH: WEEKDAY_ZH,
    HALONG_STAYS: HALONG_STAYS,
    HALONG_CRUISE_COMBOS: HALONG_CRUISE_COMBOS,
    NINH_BINH_STAYS: NINH_BINH_STAYS,
    HANOI_STAYS: HANOI_STAYS,
    DAY2_BOATS: DAY2_BOATS,
    DAY7_MUSEUMS: DAY7_MUSEUMS,
    ROUTE_STOPS: ROUTE_STOPS,
    BASE_ITINERARY: BASE_ITINERARY,
    VERIFIED_GUIDE: VERIFIED_GUIDE,
    QUALITY_CHOICES: QUALITY_CHOICES,
    CHECKLIST_DATA: CHECKLIST_DATA
  };
})();
