/* 北越九天八夜私人漫旅｜核心旅遊資料 */
window.VIETNAM_DATA = (function () {
  var FX_USD = 33.1;
  var FX_VND_1M = 1300;
  var WEEKDAY_ZH = ['週日', '週一', '週二', '週三', '週四', '週五', '週六'];

  var CRUISES = [
    {
      id: 'ylang',
      name: 'Heritage Line – Ylang',
      shortName: 'Ylang 精品療癒船',
      bay: '蘭哈灣',
      bayEn: 'Lan Ha Bay',
      tagLabel: '靜謐美學首選',
      cabins: '僅 10 間套房（40㎡ 起）',
      crowdNote: '1:1 船員賓客比，全單點主廚現做',
      priceLowUsd: 620,
      priceHighUsd: 750,
      summary: '專為追求極致寧靜與身心療癒的兩人旅程打造。法越殖民美學設計結合全單點精緻餐飲，徹底告別擁擠自助餐，航行於清澈的蘭哈灣水域與吉婆島秘境村落之間。',
      highlights: [
        '40㎡ 起寬敞河海景套房，部分房型附設陽台按摩浴缸',
        '暗亮洞海蝕拱門雙人獨木舟，靜賞平靜碧玉潟湖',
        '越海村百年純樸漁村單車騎行，深入吉婆島國家公園',
        '船上無喧鬧團客，步調優雅寧靜，享草本茶敘與主題文化體驗'
      ],
      scores: [5.0, 4.0, 5.0, 5.0, 5.0],
      tip: '船身採三層復古殖民風格且無電梯，重視視野可優先預訂上層甲板套房。',
      day1Subtitle: '團洲碼頭從容登船・蘭哈灣迎賓航行',
      day1Items: [
        {
          time: '11:15–12:30',
          kind: 'indoor',
          title: '碼頭貴賓接待・快艇登船 Ylang',
          desc: '上午從寧平專車直達團洲國際碼頭，搭乘專屬接駁船登上僅 10 間套房的精品木造船，享用主廚迎賓午餐並辦理入住。',
          cost: '遊輪全包',
          address: 'Tuan Chau International Marina, Ha Long'
        },
        {
          time: '15:00–17:00',
          kind: 'outdoor',
          title: '暗亮洞海域雙人獨木舟・靜謐划行',
          desc: '滑入蘭哈灣清澈透明的喀斯特水道，繞行海蝕拱門與靜謐內海潟湖，感受微風與絕壁倒影。',
          cost: '遊輪全包',
          address: 'Lan Ha Bay, Hai Phong'
        },
        {
          time: '17:30–20:30',
          kind: 'dining',
          title: '甲板茶敘夕陽・主廚單點晚宴',
          desc: '於寬敞頂層甲板欣賞海灣日落餘暉，晚間享用由主廚現點現做的精緻法越風味晚宴。',
          cost: '遊輪全包（佐餐酒水另計）',
          address: 'Lan Ha Bay, Hai Phong'
        }
      ],
      day2Subtitle: '深入吉婆島越海村・三桃秘境白沙灘',
      day2Items: [
        {
          time: '06:30–09:00',
          kind: 'outdoor',
          title: '睡到自然醒・甲板咖啡早餐與海灣晨景',
          desc: '在平靜碧玉海灣甦醒，吹著晨風從容享用現點現做早餐與現煮越式咖啡。',
          cost: '遊輪全包',
          address: 'Lan Ha Bay, Hai Phong'
        },
        {
          time: '09:30–12:30',
          kind: 'culture',
          title: '越海村單車與電動車文化慢旅',
          desc: '深入吉婆島國家公園內的百年純樸聚落，穿梭於稻田與雨林之間，走訪當地傳統農舍與居民生活日常。',
          cost: '遊輪全包',
          address: 'Viet Hai Village, Cat Ba Island'
        },
        {
          time: '14:00–16:30',
          kind: 'outdoor',
          title: '三桃秘境沙灘戲水與清澈水域獨木舟',
          desc: '前往三座桃形小山環抱的天然白沙灘，在遊客稀少的清澈海面自由游泳、日光浴或再次划行獨木舟。',
          cost: '遊輪全包',
          address: 'Ba Trai Dao Beach, Lan Ha Bay'
        },
        {
          time: '17:30 後',
          kind: 'dining',
          title: '療癒手作體驗・主廚季節晚宴',
          desc: '傍晚參與草本足浴或越南茶文化體驗，夜宿無光害星海甲板之上。',
          cost: '遊輪全包',
          address: 'Lan Ha Bay, Hai Phong'
        }
      ],
      day3MorningItem: {
        time: '06:45–08:45',
        kind: 'outdoor',
        title: '晨光暗亮洞手搖竹筏・最後一段清澈海景',
        desc: '趁晨光柔和與氣溫涼爽，由當地漁夫輕搖竹筏穿過低矮海蝕拱門，靜靜告別蘭哈灣。',
        cost: '遊輪全包',
        address: 'Dark and Bright Cave, Lan Ha Bay'
      }
    },
    {
      id: 'dragon',
      name: 'Dragon Legend Cruise',
      shortName: 'Dragon Legend 秘境船',
      bay: '拜子龍灣',
      bayEn: 'Bai Tu Long Bay',
      tagLabel: '原始洞窟首選',
      cabins: '24 間傳統木造融現代套房',
      crowdNote: '航線管制最嚴格，幾乎不見觀光船群',
      priceLowUsd: 460,
      priceHighUsd: 580,
      summary: '直入北越最原始低密度的拜子龍灣，完整收藏壯麗天然鐘乳石洞窟與百年海上漁村文化。價格最親民，且獨享遠離主航道的清澈海面與無人沙灘野餐。',
      highlights: [
        '造訪原始寧靜的天景山鐘乳石洞，俯瞰無船隻擁擠的海灣',
        '傳統手搖竹筏探訪翁翁海上浮村，細看漁民百年海上生活',
        '船內配備礦物海水泳池與全海景窗台浴缸',
        '拜子龍灣深航線專屬秘境沙灘 BBQ 午餐體驗'
      ],
      scores: [5.0, 5.0, 5.0, 5.0, 4.5],
      tip: '由寧平包專屬 SUV 直達下龍國際郵輪港（Hon Gai 區），車程約 3.5 小時抵達貴賓報到室。',
      day1Subtitle: '啟航拜子龍灣・秘境喀斯特獨木舟',
      day1Items: [
        {
          time: '11:30–12:45',
          kind: 'indoor',
          title: '下龍國際港報到・登船 Dragon Legend',
          desc: '享受寬敞的傳統木造融合現代工藝設計，船身備有礦物海水泳池與大型海景窗套房，啟程駛向遊客稀少的拜子龍灣。',
          cost: '遊輪全包',
          address: 'Ha Long International Cruise Port'
        },
        {
          time: '15:00–17:00',
          kind: 'outdoor',
          title: 'Cap La 清澈海灣獨木舟與游泳',
          desc: '在層層喀斯特峰巒包圍的潔淨海域自由划行雙人獨木舟，停靠靜謐小灣戲水消暑。',
          cost: '遊輪全包',
          address: 'Bai Tu Long Bay, Quang Ninh'
        },
        {
          time: '17:30–20:30',
          kind: 'dining',
          title: '甲板夕陽廚藝交流・越式經典晚宴',
          desc: '迎著暮色學做道地越式春捲，隨後於溫潤木質餐廳享用主廚海鮮晚宴。',
          cost: '遊輪全包（佐餐酒水另計）',
          address: 'Bai Tu Long Bay, Quang Ninh'
        }
      ],
      day2Subtitle: '深度原始秘境・無人沙灘 BBQ 與漁村',
      day2Items: [
        {
          time: '07:00–09:00',
          kind: 'outdoor',
          title: '拜子龍灣晨景・海景早餐悠閒醒來',
          desc: '四周唯有高聳石峰與碧波水色，不趕行程，在鳥鳴與微風中享用豐盛早餐。',
          cost: '遊輪全包',
          address: 'Bai Tu Long Bay, Quang Ninh'
        },
        {
          time: '09:30–12:30',
          kind: 'outdoor',
          title: '深航線獨木舟探索・無人秘境沙灘 BBQ 午餐',
          desc: '由專屬日遊船帶領駛進最深層保護海域，穿越石灰岩水洞並在絕美無人小沙灘享用現烤海味午餐。',
          cost: '遊輪全包',
          address: 'Bai Tu Long Bay, Quang Ninh'
        },
        {
          time: '14:30–16:30',
          kind: 'culture',
          title: '翁翁海上浮村傳統手搖竹筏體驗',
          desc: '由當地漁民親手搖櫓帶領穿梭百年海上聚落，真實了解珍珠養殖與海上人家代代相傳的生活智慧。',
          cost: '遊輪全包',
          address: 'Vung Vieng Fishing Village, Bai Tu Long Bay'
        },
        {
          time: '17:30 後',
          kind: 'dining',
          title: '礦物海水泳池放空・晚宴與夜釣小管',
          desc: '返回主船放鬆浸泡海景浴缸或於礦物泳池小憩；晚餐後可體驗夜釣小管（若幸運釣到新鮮小管，船上廚房通常很樂意免費幫忙簡單川燙或炭烤配椒鹽檸檬當宵夜；若體型偏小或不想食用，直接放生回海裡即可）。',
          cost: '遊輪全包',
          address: 'Bai Tu Long Bay, Quang Ninh'
        }
      ],
      day3MorningItem: {
        time: '07:15–09:00',
        kind: 'culture',
        title: '天景山原始鐘乳石洞窟健行',
        desc: '搶在晨光最柔和時登臨保留原始風貌的天景山洞，洞內鐘乳石林立，洞口平台可飽覽少有人煙的遼闊海灣。',
        cost: '遊輪全包',
        address: 'Thien Canh Son Cave, Bai Tu Long Bay'
      }
    },
    {
      id: 'bhaya',
      name: 'Bhaya Legend Private Cruise',
      shortName: 'Bhaya Legend 雙人包船',
      bay: '拜子龍灣／蘭哈灣',
      bayEn: 'Bai Tu Long / Lan Ha Bay',
      tagLabel: '雙人專屬包船',
      cabins: '1 艙房獨立木造精品帆船（僅接待 2 位貴賓）',
      crowdNote: '專屬船長、主廚與管家，100% 客製節奏',
      priceLowUsd: 850,
      priceHighUsd: 1050,
      summary: '整艘精品木造帆船只屬於你們兩位，完全不與陌生人拼船。配備專屬船長、主廚與管家，從起床時間、獨木舟時段到私密海灣晚宴皆可依兩人步調自由客製。',
      highlights: [
        '100% 專屬私人空間，整船僅 1 間寬敞海景套房接待 2 位貴賓',
        '自由選擇「拜子龍灣（天景山洞＋翁翁浮村）」或「蘭哈灣（三桃秘境白沙灘）」航線',
        '不綁團客作息，想睡晚一點、多划一段獨木舟都能隨時與管家調整',
        '專屬主廚現場料理海鮮套餐，亦可升級無人沙灘或甲板燭光餐敘'
      ],
      scores: [5.0, 5.0, 5.0, 5.0, 5.0],
      tip: '整船包船淡季約 US$ 1,700 至 2,100（2 人均攤約 US$ 850 至 1,050／人）；因 1 艙房船數極少，確認日期後建議優先卡位。',
      day1Subtitle: '包船啟航・專屬管家與清澈秘境獨木舟',
      day1Items: [
        {
          time: '11:30–12:45',
          kind: 'indoor',
          title: '團洲碼頭專屬接待・登船 Bhaya Legend 帆船',
          desc: '上午從寧平搭專屬 SUV 直達團洲碼頭貴賓室，登上只屬於你們兩位的 1 艙房精品木造帆船，享用主廚現做迎賓海鮮午餐。',
          cost: '包船全包',
          address: 'Tuan Chau International Marina, Ha Long'
        },
        {
          time: '15:00–17:00',
          kind: 'outdoor',
          title: '依喜好客製：翁翁海上浮村或私密水道獨木舟',
          desc: '由專屬導遊與船長帶領避開團客航線，搭乘手搖竹筏或雙人獨木舟深入拜子龍灣／蘭哈灣清澈海域，想划多久都由你們決定。',
          cost: '包船全包',
          address: 'Bai Tu Long Bay, Quang Ninh'
        },
        {
          time: '17:30–20:30',
          kind: 'dining',
          title: '私人甲板日落小酌・主廚燭光海味晚宴',
          desc: '整個甲板只有海風與暮色相伴，享用專屬主廚量身打造的精緻晚宴；晚間若體驗夜釣小管，釣獲新鮮小管可請主廚直接免費簡單川燙或炭烤當宵夜（偏小則放生即可）。',
          cost: '包船全包（額外酒水另計）',
          address: 'Bai Tu Long Bay, Quang Ninh'
        }
      ],
      day2Subtitle: '深入無人潟湖・秘境沙灘午餐與漁村慢旅',
      day2Items: [
        {
          time: '睡到自然醒',
          kind: 'outdoor',
          title: '客製早餐時段・甲板海景咖啡晨光',
          desc: '不必設鬧鐘趕團體活動，拉開海景窗即是靜謐喀斯特石峰，睡飽後再請管家送上現煮早餐與越式咖啡。',
          cost: '包船全包',
          address: 'Bai Tu Long Bay, Quang Ninh'
        },
        {
          time: '10:30–14:30',
          kind: 'outdoor',
          title: '深航線隱密潟湖獨木舟・秘境沙灘午餐',
          desc: '航向幾乎沒有其他觀光船的 Cong Dam 或三桃秘境海域，穿過海蝕水洞划獨木舟並在細白沙灘戲水，天候允許時可享專屬沙灘 BBQ 午餐。',
          cost: '包船全包',
          address: 'Bai Tu Long Bay, Quang Ninh'
        },
        {
          time: '16:00–20:00',
          kind: 'dining',
          title: '越式手作小點・私人甲板星空晚宴',
          desc: '午後於陽台吹風閱讀，傍晚與專屬主廚輕鬆體驗道地春捲手作，夜宿無光害靜謐海灣。',
          cost: '包船全包',
          address: 'Bai Tu Long Bay, Quang Ninh'
        }
      ],
      day3MorningItem: {
        time: '08:00–09:30',
        kind: 'culture',
        title: '天景山原始鐘乳石洞窟（或蘭哈灣海蝕洞）',
        desc: '由專屬導遊挑選最少人時段登臨鐘乳石洞窟，洞口平台可飽覽遼闊無垠的喀斯特海灣。',
        cost: '包船全包',
        address: 'Thien Canh Son Cave, Bai Tu Long Bay'
      }
    }
  ];

  var NINH_BINH_STAYS = [
    {
      id: 'lalita',
      name: 'Lalita Boutique Hotel & Spa',
      shortName: 'Lalita 精品水療',
      style: '現代越式精品平衡之選',
      pricePerNightTwd: 2600,
      priceRangeTwd: 'NT$ 2,200 至 3,000／晚（雙人房）',
      distance: '步行可達三谷餐館街區',
      summary: '將現代簡約美學與越南溫潤木質結合，大片落地窗與陽台正對連綿石山與綠意田園。高水準清潔度、絕佳床品與口碑水療 SPA，是預算與精緻度最完美的黃金平衡。',
      features: ['山景與稻田視野陽台房', '戶外泳池與獨立水療館', '步行即達在地精選咖啡館', '免費單車自由探索三谷'],
      address: 'Tam Coc, Ninh Binh'
    },
    {
      id: 'ricefields',
      name: 'Tam Coc Rice Fields Resort',
      shortName: '稻田中央獨棟平房',
      style: '沉浸金黃稻浪高性價比',
      pricePerNightTwd: 1900,
      priceRangeTwd: 'NT$ 1,600 至 2,200／晚（雙人房）',
      distance: '被稻田環抱・單車 8 分鐘至碼頭',
      summary: '真正座落於無邊際稻田正中央的田園木竹渡假小屋。五月下旬推開陽台門便被金黃稻浪與喀斯特奇峰溫柔包圍，坐擁田畔戶外泳池，輕鬆享受到遠超價格的寧靜氛圍。',
      features: ['零遮蔽 180 度稻浪景觀陽台', '田畔無邊際感戶外泳池', '獨棟平房安靜不受打擾', '含每日豐盛早餐與免費單車'],
      address: 'Hai Nham, Ninh Hai, Hoa Lu, Ninh Binh'
    },
    {
      id: 'hiddencharm',
      name: 'Ninh Binh Hidden Charm Hotel & Resort',
      shortName: 'Hidden Charm 經典度假',
      style: '寬敞泳池與貼心禮賓服務',
      pricePerNightTwd: 2900,
      priceRangeTwd: 'NT$ 2,500 至 3,400／晚（雙人房）',
      distance: '車程 5 分鐘至三谷碼頭',
      summary: '規模完善的四至五星級度假飯店，擁有大型花園泳池與寬敞舒適客房，禮賓團隊服務親切細膩，可提前為您回報當週三谷稻浪轉黃與收割進度，讓整趟旅程倍感安心。',
      features: ['寬敞典雅客房與大型花園泳池', '禮賓部協助即時追蹤稻田花況', '豐盛越式與西式自助早餐', '近三谷與碧洞古寺核心位置'],
      address: 'No 9, Tam Coc-Bich Dong Tourist Center, Ninh Binh'
    }
  ];

  var HANOI_STAYS = [
    {
      id: 'lasiesta',
      name: 'La Siesta Classic Ma May',
      stayDays: 'Day 5 至 Day 7（2 晚）',
      style: '河內老城區 4 星質感據點',
      distance: '步行可達還劍湖與聖約瑟夫大教堂',
      priceRangeTwd: '每人 2 晚約 NT$ 2,480 至 3,805',
      summary: '藏身老城核心 Ma May 街卻鬧中取靜，融合溫潤法越木質語彙與典雅設計。服務團隊親切細膩、早餐豐富精緻，散步即可串聯老街美食、靜巷咖啡與百年古蹟。',
      features: [
        '法越經典木質調客房，鬧中取靜睡眠品質佳',
        '步行即達還劍湖、玉山祠與聖約瑟夫大教堂',
        '禮賓團隊協助預訂餐廳與確認工藝店營業時間',
        '頂樓露台景觀與高口碑現做越式早餐'
      ]
    },
    {
      id: 'metropole',
      name: 'Sofitel Legend Metropole Hanoi',
      stayDays: 'Day 7 至 Day 9（2 晚）',
      style: '法國區百年傳奇 5 星經典',
      distance: '緊鄰河內歌劇院與精品工藝旗艦街區',
      priceRangeTwd: '每人 2 晚約 NT$ 10,590 至 13,900',
      summary: '落成於 1901 年的河內傳奇白樓地標，承載百年法越文化與歷史記憶。推薦入住歌劇院翼或翻新歷史翼，兼顧經典美學與現代舒適，為整趟旅程畫下最優雅從容的句點。',
      features: [
        '住客專屬 Path of History 百年防空洞歷史導覽',
        '優雅白牆庭園泳池與 Le Club 經典法式下午茶',
        '館內齊聚百年法菜 Le Beaulieu 與越式 Spice Garden',
        '步行可達 Hanoia Press Club 新旗艦與 Le Spa 芳療'
      ]
    }
  ];

  var DAY2_BOATS = [
    {
      id: 'tamcoc',
      name: '三谷手搖船（Tam Cốc）',
      shortName: '三谷手搖船',
      dayTitle: '三谷金黃稻田手搖船 ＋ 發豔大教堂',
      routeLabel: '三谷碼頭',
      routeSub: '07:30 早班稻浪船',
      routeLeg: 'Grab 5m',
      itemTime: '07:30–09:30',
      restTime: '10:00–13:45',
      restSub: '10:00 午休避暑',
      style: '五月下旬限定・金黃稻浪穿行',
      duration: '航程約 1.5 至 2 小時',
      cost: '250,000 VND + 小費 50k 至 100k／船',
      address: 'Tam Coc Boat Pier, Ninh Binh',
      summary: '五月下旬唯一兩側被盛黃稻田包圍的手搖船線。趁 07:30 晨光柔和出發，木舟滑過吳同河飽滿稻浪與三座天然石灰岩溶洞，拍出最具代表性的寧平金黃秋色。',
      features: [
        '全年唯一能坐船「穿進金黃稻浪裡」的經典路線',
        '距三谷稻田住宿僅約 5 分鐘 Grab 車程，睡醒輕鬆抵達',
        '穿越三座自然溶洞，沿途近距離欣賞喀斯特峰巒倒影',
        '07:30 早班出發避開團客人潮與正午日曬'
      ]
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
      style: 'UNESCO 雙遺產・壯闊水洞與零攤販',
      duration: '航程約 2.5 至 3 小時（推薦路線 2 或 3）',
      cost: '250,000 VND／人（小費約 50k 至 100k）',
      address: 'Trang An Landscape Complex, Ninh Binh',
      summary: '世界自然與文化雙遺產，水域更清澈、管理更嚴格、幾乎沒有水上兜售與推銷。推薦路線 2 或路線 3，連續穿越多座壯觀長水洞與古代水廟，與住宿窗外的三谷稻田形成絕佳互補。',
      features: [
        '連穿 4 至 9 座壯麗石灰岩長水洞，體驗比三谷更有層次',
        '園區管制嚴格、水質清澈，零水上小販與過度商業感',
        '沿途停靠臨水古廟與電影取景地，風景磅礴靜謐',
        '稻田交給住宿陽台與散步，遊船專心享受雙遺產山水'
      ]
    }
  ];

  var DAY7_MUSEUMS = [
    {
      id: 'women',
      name: '越南婦女博物館',
      shortName: '越南婦女博物館',
      style: '多元人文與傳統工藝策展',
      duration: '建議停留 1.5 至 2 小時',
      cost: '40,000 VND（語音導覽另租）',
      hours: '每日 08:00 至 17:00',
      address: '36 P. Ly Thuong Kiet, Hoan Kiem, Hanoi',
      summary: '河內口碑最高的深度人文展館之一。四層樓系統呈現越南 54 族的婚俗、生活智慧、傳統織陶工藝與女性在歷史中的關鍵角色，動線清晰、故事感十足。',
      features: [
        '四層樓策展完整，從家庭生活延伸至傳統服飾工藝',
        '提供多語語音導覽，能細聽每一件展品背後的文化脈絡',
        '距還劍湖與法國區僅短程步行，接續午餐與入住最順路',
        '館藏藍染、刺繡與漆器素材豐富，為 Day 8 選物先做暖身'
      ]
    },
    {
      id: 'hoalo',
      name: '火爐監獄博物館',
      shortName: '火爐監獄博物館',
      style: '百年殖民與越戰歷史原址',
      duration: '建議停留 1.5 至 2 小時',
      cost: '50,000 VND（語音導覽另租）',
      hours: '每日 08:00 至 17:00',
      address: '1 P. Hoa Lo, Hoan Kiem, Hanoi',
      summary: '建於 19 世紀末法屬時期的歷史遺址，完整保留厚重石砌建築、原始廊道與近現代史料，讓人透過空間與文物貼近越南獨立歷程與越戰歲月。',
      features: [
        '法屬殖民時期與越戰雙軸史料保存完整，歷史張力濃厚',
        '推薦租借語音導覽，配合原址展廳閱讀更能體會時代背景',
        '展區全在歷史建築群內，動線緊湊不費腳力',
        '距 Metropole 飯店車程約 5 分鐘，午後移師法國區輕鬆銜接'
      ]
    }
  ];

  var ROUTE_STOPS = [
    {
      id: 'ninhbinh',
      shortLabel: '寧平稻浪',
      name: '寧平三谷金黃稻浪',
      days: 'Day 1 至 Day 3',
      jumpDay: 1,
      x: 44,
      y: 79,
      drive: '跨城專屬 SUV 2.5 至 3 小時直達',
      stayLabel: '精選平價稻田旅宿 2 晚',
      highlight: '抵達河內機場後不前往河內市區，直接搭跨城 SUV 赴寧平入住稻田渡假村；翌日早班手搖船（可自由切換三谷稻浪或長安水洞），午後走訪百年石木發豔大教堂並漫步田畔古寺。'
    },
    {
      id: 'halong',
      shortLabel: '下龍灣郵輪',
      name: '下龍灣秘境三天兩夜郵輪',
      days: 'Day 3 至 Day 5',
      jumpDay: 3,
      x: 81,
      y: 41,
      drive: '跨城專屬 SUV 3.5 小時直達碼頭',
      stayLabel: '3 天 2 夜秘境郵輪 2 晚',
      highlight: '從寧平出發上午輕鬆抵達碼頭登船，零趕船風險。深入清澈喀斯特海域劃雙人獨木舟、探訪原始鐘乳石洞窟與百年漁村，下船後還能順搭郵輪回程接駁進河內。'
    },
    {
      id: 'hanoi-old',
      shortLabel: '河內老城',
      name: '河內老城與文化靜巷',
      days: 'Day 5 至 Day 7',
      jumpDay: 5,
      x: 45,
      y: 37,
      drive: '碼頭接駁 2.5 小時進老城',
      stayLabel: 'La Siesta Classic Ma May 2 晚',
      highlight: '下船後回到河內老城區，慢逛聖約瑟夫大教堂、還劍湖、昇龍皇城、文廟與古越灰釉陶靜巷，晚間迎來米其林一星 Nhà hàng Gia 當代越菜晚宴。'
    },
    {
      id: 'metropole',
      shortLabel: '百年五星',
      name: '百年傳奇五星收尾',
      days: 'Day 7 至 Day 9',
      jumpDay: 7,
      x: 48,
      y: 52,
      drive: '市區短程 Grab 10 分鐘／返機場 Grab 45 分鐘',
      stayLabel: 'Sofitel Legend Metropole Hanoi 2 晚',
      highlight: '專心逛完一館深度博物館後入住百年傳奇飯店，體驗住客專屬防空洞導覽、西湖與絲綢街真實工藝採買及精緻越式洗頭或 SPA，睡到自然醒搭乘午後班機返台。'
    }
  ];

  var PACE_DATA = [
    { day: 1, label: 'D1 寧平', drive: 2.75, leisure: 5.25, cashVnd: 0 },
    { day: 2, label: 'D2 稻浪', drive: 1.5, leisure: 6.5, cashVnd: 500000 },
    { day: 3, label: 'D3 登船', drive: 3.5, leisure: 4.5, cashVnd: 0 },
    { day: 4, label: 'D4 秘境', drive: 0.0, leisure: 8.5, cashVnd: 0 },
    { day: 5, label: 'D5 老城', drive: 2.5, leisure: 5.5, cashVnd: 50000 },
    { day: 6, label: 'D6 一星', drive: 0.0, leisure: 8.0, cashVnd: 220000 },
    { day: 7, label: 'D7 五星', drive: 0.2, leisure: 7.8, cashVnd: 80000 },
    { day: 8, label: 'D8 工藝', drive: 0.5, leisure: 7.5, cashVnd: 0 },
    { day: 9, label: 'D9 返台', drive: 0.75, leisure: 3.5, cashVnd: 0 }
  ];

  var BASE_ITINERARY = [
    {
      day: 1,
      short: '抵寧平稻浪',
      title: '抵達河內 → 直奔寧平稻田散步',
      stay: '__NB_STAY__',
      note: '',
      photo: { src: 'img/bich-dong.webp', alt: '寧平碧洞古寺石橋、山門與喀斯特山谷景致', caption: '寧平碧洞山寺古韻' },
      routeNodes: [
        { label: '內排機場 T2', sub: '10:30 抵・簡餐', leg: 'SUV 2.5h' },
        { label: '寧平稻田旅宿', sub: '15:00 入住', leg: '步行 20m' },
        { label: '太微廟步道', sub: '16:15 散步', leg: '步行 15m' },
        { label: 'l’Artisan 晚餐', sub: '18:15 精緻越菜', leg: '' }
      ],
      items: [
        { time: '08:10–10:30', kind: 'indoor', title: '星宇航空 JX715 直飛河內內排 T2', desc: '飛行約 3 小時 20 分，越南時間比台灣慢 1 小時。抵達後從容通關、領取行李與啟用 eSIM。', cost: '機票內含', address: 'Noi Bai International Airport T2' },
        { time: '10:30–12:15', kind: 'dining', title: '內排機場簡單午餐・整裝出發', desc: '於 T2 航廈輕鬆享用熱騰騰越式河粉、法國麵包或咖啡簡餐，墊好胃再搭車最舒服。', cost: '餐飲自理', address: 'Noi Bai International Airport T2' },
        { time: '12:15–15:00', kind: 'indoor', title: '專屬 7 人座 SUV 前往寧平並辦理入住', desc: '車程約 130 km（2.5 至 3 小時），直達所選稻田渡假村。', cost: '整車約 US$ 85 至 95', address: '__NB_ADDR__' },
        { time: '16:15–17:30', kind: 'outdoor', title: '午後輕鬆散步：太微廟田畔步道', desc: '沿著三谷平坦安靜的鄉間小路漫步約 20 至 30 分鐘，兩側盡是蓮花池、喀斯特石峰與金黃稻田，順訪清幽古樸的陳朝太微廟（Thái Vi Temple），免爬山、免騎車。', cost: '免費參觀', address: 'Thai Vi Temple, Tam Coc, Ninh Binh' },
        { time: '18:15', kind: 'dining', title: '晚餐推薦：l’Artisan Dining House', desc: '位於三谷文林村核心，溫潤傳統越式木構空間與細膩擺盤，主打升級版寧平風味料理與手調飲品；亦可改選氣氛優雅的法越花園餐館 Le Clos du Fil。', cost: '餐飲自理', address: 'Van Lam Village, Tam Coc, Ninh Binh' }
      ]
    },
    {
      day: 2,
      short: '寧平遊船',
      title: '__DAY2_TITLE__',
      stay: '__NB_STAY__',
      note: '發豔大教堂建議穿著遮肩及膝衣物；當日寧平境內短程與往返教堂皆搭 Grab 普通計程車即可。',
      photo: { src: 'img/tam-coc.webp', alt: '從高處俯瞰寧平三谷蜿蜒河道與金黃稻田', caption: '寧平喀斯特山水與稻田' },
      routeNodes: [
        { label: '__DAY2_BOAT_LABEL__', sub: '__DAY2_BOAT_SUB__', leg: '__DAY2_BOAT_LEG__' },
        { label: '寧平稻田旅宿', sub: '__DAY2_REST_SUB__', leg: 'Grab 45m' },
        { label: '發豔大教堂', sub: '14:30 石木殿堂', leg: 'Grab 40m' },
        { label: '碧洞古寺散步', sub: '16:45 賞夕陽', leg: '' }
      ],
      items: [
        { time: '__DAY2_BOAT_TIME__', kind: 'outdoor', isBoat: true, title: '__DAY2_BOAT_TITLE__', desc: '__DAY2_BOAT_DESC__', cost: '__DAY2_BOAT_COST__', address: '__DAY2_BOAT_ADDR__' },
        { time: '__DAY2_REST_TIME__', kind: 'indoor', title: '渡假村午休與泳池避暑時光', desc: '避開正午最強烈日照，回到涼爽舒適的精品住宿沖澡、享用午餐或在泳池畔翻書發呆。', cost: '餐飲自理', address: '__NB_ADDR__' },
        { time: '13:45–16:00', kind: 'culture', title: '發豔大教堂・東西方交融的百年石木殿堂', desc: '建於 1875 至 1899 年的國家歷史遺蹟，巧妙將石造新哥德式拱廊與越南傳統飛簷廟宇結合，52 根巨大鐵木柱撐起莊嚴祭壇。', cost: '免費參觀（Grab 計程車往返約 600k 至 800k VND）', address: '75 Phat Diem Dong, Kim Son, Ninh Binh' },
        { time: '16:45–18:00', kind: 'outdoor', title: '順遊碧洞古寺・三谷田畔散步', desc: '回程搭 Grab 計程車直接抵達碧洞古寺入口，輕鬆步行欣賞石橋荷池與山洞古寺，或於三谷田邊咖啡館散步看夕陽（體力充沛亦可順訪舞洞）。', cost: '碧洞免費／舞洞選配 150,000 VND', address: 'Bich Dong Pagoda, Ninh Binh' }
      ]
    },
    {
      day: 3,
      short: '海灣啟航',
      title: '包 SUV 直奔碼頭・三天兩夜海上秘境',
      stay: '__CRUISE__',
      note: '多數郵輪免費接駁僅涵蓋河內市區，寧平段建議直接包專屬 7 人座 SUV 直達貴賓休息室。',
      photo: { src: 'img/cruise-ship.webp', alt: '下龍灣喀斯特島群間航行的精品郵輪', caption: '三天兩夜海灣郵輪啟航' },
      routeNodes: [
        { label: '寧平稻田旅宿', sub: '08:00 退房出發', leg: 'SUV 3.5h' },
        { label: '海灣碼頭貴賓室', sub: '11:30 報到登船', leg: '航行' },
        { label: '__CRUISE_BAY__', sub: '午後獨木舟體驗', leg: '泊船' },
        { label: '海灣夜宿甲板', sub: '晚宴與夜釣小管', leg: '' }
      ],
      items: []
    },
    {
      day: 4,
      short: '秘境文化',
      title: '深入無人海灣・洞窟、文化與獨木舟',
      stay: '__CRUISE__',
      note: '海灣內 Wi-Fi 時有起伏，恰好專心沉浸於山海之間。',
      photo: { src: 'img/hero-halong.webp', alt: '晨曦薄霧灑落於下龍灣層疊喀斯特石灰岩島群，平靜海面上點綴傳統木船', caption: '下龍灣秘境山海與靜謐航行' },
      routeNodes: [
        { label: '海灣晨景甲板', sub: '睡到自然醒早餐', leg: '接駁船' },
        { label: '__CRUISE_D2_A__', sub: '深入秘境與村落', leg: '獨木舟' },
        { label: '__CRUISE_D2_B__', sub: '戲水與無人沙灘', leg: '返船' },
        { label: '靜謐海灣晚宴', sub: '星空甲板慢活', leg: '' }
      ],
      items: []
    },
    {
      day: 5,
      short: '返河內老城',
      title: '海灣晨光體驗 → 河內老城黃昏漫步',
      stay: 'La Siesta Classic Ma May',
      note: '聖約瑟夫大教堂開放至 17:00。',
      photo: { src: 'img/st-joseph-hanoi.webp', alt: '河內老城聖約瑟夫大教堂百年哥德式立面', caption: '聖約瑟夫大教堂與老城黃昏' },
      routeNodes: [
        { label: '海灣最後一站', sub: '清晨洞窟或竹筏', leg: '返港' },
        { label: '海灣碼頭下船', sub: '11:30 接駁出發', leg: '高速 2.5h' },
        { label: 'La Siesta 飯店', sub: '14:00 入住歇腳', leg: '步行 10m' },
        { label: '大教堂與薑黃烤魚', sub: '傍晚散策晚餐', leg: '' }
      ],
      items: [
        { time: '09:30–11:30', kind: 'dining', title: '悠閒退房・早午餐告別海灣', desc: '於甲板收進最後一眼喀斯特山海畫卷，享用豐盛早午餐後平穩返抵碼頭。', cost: '遊輪全包', address: 'Tuan Chau International Marina, Ha Long' },
        { time: '11:30–14:00', kind: 'indoor', title: '跨城專屬 SUV 或郵輪接駁前往河內老城區', desc: '高速車程約 155 km（2.5 小時），正午時段在冷氣車內舒適補眠，抵達後辦理入住歇腳。', cost: '整車約 US$ 65 至 85（或郵輪接駁）', address: '94 P. Ma May, Hoan Kiem, Hanoi' },
        { time: '15:45–18:00', kind: 'outdoor', title: '聖約瑟夫大教堂・還劍湖與玉山祠', desc: '趁傍晚涼風步行串聯老城區法越交融經典街景，感受河內獨有的優雅與活力。', cost: '玉山祠 50,000 VND', address: '40 P. Nha Chung, Hoan Kiem, Hanoi' },
        { time: '18:30', kind: 'dining', title: '晚餐：Chả Cá Thăng Long 古法薑黃烤魚', desc: '米其林必比登推介名店，金黃香氣四溢的現煎魚塊搭配鮮嫩蒔蘿與米粉，道地河內經典風味。', cost: '餐飲自理', address: '6B P. Duong Thanh, Hoan Kiem, Hanoi' }
      ]
    },
    {
      day: 6,
      short: '文化與一星',
      title: '雙遺產慢遊與米其林一星晚宴',
      stay: 'La Siesta Classic Ma May',
      note: '',
      photo: { src: 'img/hanoi-heritage.webp', alt: '河內文廟綠意盎然的對稱紅磚大道與百年山門', caption: '文廟－國子監古樹大道' },
      routeNodes: [
        { label: '昇龍皇城', sub: '10:00 世界遺產', leg: 'Grab 8m' },
        { label: '文廟周邊午餐', sub: '12:15 隨興歇腳', leg: '步行 5m' },
        { label: '文廟與 Craft Link', sub: '14:15 庭院慢步', leg: 'Grab 10m' },
        { label: '靜巷蛋咖啡與 Gia', sub: '16:00 歇腳・18:30', leg: '' }
      ],
      items: [
        { time: '10:00–12:00', kind: 'culture', title: '昇龍皇城遺址與 D67 越戰地下指揮所', desc: '園區遼闊具深度，從容細看歷代皇朝考古遺址、端門與保存完好的地下軍事歷史空間。', cost: '100,000 VND', address: '19C P. Hoang Dieu, Ba Dinh, Hanoi' },
        { time: '12:15–14:00', kind: 'dining', title: '巴亭與文廟周邊隨興午餐推薦', desc: '避開正午酷暑吹冷氣歇腳，可依當天胃口挑選：A Bản Mountain Dew（米其林入選山區料理）、KOTO Van Mieu（溫馨公益越菜）或文廟周邊道地河粉小館。', cost: '餐飲自理', address: '76 P. Tran Phu, Ba Dinh, Hanoi' },
        { time: '14:15–15:45', kind: 'culture', title: '文廟－國子監與 Craft Link 公平貿易工藝店', desc: '五進古樹庭院林蔭充沛，慢步欣賞千年進士石碑與越南第一座大學建築，順逛旁側 Craft Link 公平貿易織品刺繡。', cost: '文廟 70,000 VND', address: '58 P. Quoc Tu Giam, Dong Da, Hanoi' },
        { time: '16:00–17:00', kind: 'culture', title: 'Chân Cầm 靜巷小歇：Hiên Vân 陶藝與 Loading T', desc: '8 號一樓賞李陳朝古越柴燒灰釉陶，二樓優雅老宅慢品溫潤肉桂蛋咖啡；對面另有自烘館 Blackbird Coffee。', cost: '咖啡與選品自理', address: '8 P. Chan Cam, Hoan Kiem, Hanoi' },
        { time: '17:00–18:15', kind: 'indoor', title: '返回 La Siesta 沖澡換裝休息', desc: '保留充裕緩衝時間整理儀容，輕鬆迎接今晚的星級晚宴。', cost: '住宿內含', address: '94 P. Ma May, Hoan Kiem, Hanoi' },
        { time: '18:30–21:00', kind: 'dining', title: '米其林一星 Nhà hàng Gia 當代越菜晚宴', desc: '以風土採集與細膩發酵技法重新演繹越南 12 道季節品嚐菜單，另有精采佐餐飲 Pairing 可自由加購。', cost: '3,500,000 VND + 約 7%', address: '61 P. Van Mieu, Dong Da, Hanoi' }
      ]
    },
    {
      day: 7,
      short: '移師五星',
      title: '深度博物館散策 → 百年五星純放空',
      stay: 'Sofitel Legend Metropole Hanoi',
      note: '抵達 Metropole 時請先向禮賓部預約傍晚防空洞導覽。',
      photo: { src: 'img/hanoi-metropole.webp', alt: '河內百年傳奇 Sofitel Legend Metropole 法式殖民白樓外觀', caption: 'Sofitel Legend Metropole Hanoi' },
      routeNodes: [
        { label: 'La Siesta 退房', sub: '10:15 赴法國區', leg: 'Grab 10m' },
        { label: '__DAY7_MUSEUM__', sub: '10:45 深度參觀', leg: '步行 10m' },
        { label: '法國區隨興午餐', sub: '12:30 Luk Lak 等', leg: '步行 8m' },
        { label: 'Metropole 慢活', sub: '下午茶與防空洞', leg: '' }
      ],
      items: [
        { time: '10:15–10:30', kind: 'indoor', title: '退房搭 Grab 赴 Metropole 寄放行李', desc: '睡到自然醒悠閒退房，10 分鐘車程將行李交給百年傳奇飯店禮賓部並預約防空洞導覽。', cost: '短程 Grab', address: '15 P. Ngo Quyen, Hoan Kiem, Hanoi' },
        { time: '10:45–12:30', kind: 'culture', isMuseum: true, title: '__DAY7_MUSEUM_TITLE__', desc: '__DAY7_MUSEUM_DESC__', cost: '__DAY7_MUSEUM_COST__', address: '__DAY7_MUSEUM_ADDR__' },
        { time: '12:30–14:00', kind: 'dining', title: '法國區與歌劇院周邊隨興午餐推薦', desc: '靠近飯店無須奔波，推薦順道走訪 Luk Lak（米其林必比登山區風味越菜）、Madame Hien（法屬老宅越菜）或附近歐風咖啡輕食館。', cost: '餐飲自理', address: '4A P. Le Thanh Tong, Hoan Kiem, Hanoi' },
        { time: '14:00–16:45', kind: 'dining', title: '入住百年五星 Metropole・泳池放空與 Le Club 下午茶', desc: '推薦入住歌劇院翼或翻新歷史翼，於優雅白牆庭園與泳池畔放空，午後享受經典法越茶點時光。', cost: '下午茶約 750,000 VND', address: '15 P. Ngo Quyen, Hoan Kiem, Hanoi' },
        { time: '17:00 / 18:00', kind: 'culture', title: '住客專屬 Path of History 百年防空洞導覽', desc: '隨專人步入 1960 年代越戰期間真實使用、整修保存至今的地下歷史迴廊，感受傳奇飯店的時光厚度。', cost: '住客專屬免費', address: '15 P. Ngo Quyen, Hoan Kiem, Hanoi' },
        { time: '19:00', kind: 'dining', title: '館內晚餐：Spice Garden 或百年法菜 Le Beaulieu', desc: '整晚無須再搭車外出，在柔和燈光與優雅樂聲中品味傳奇飯店的經典晚宴。', cost: '約 NT$ 2,000 至 3,000／人', address: '15 P. Ngo Quyen, Hoan Kiem, Hanoi' }
      ]
    },
    {
      day: 8,
      short: '真工藝採買',
      title: '西湖永續織品・老城選物與精緻越式洗頭',
      stay: 'Sofitel Legend Metropole Hanoi',
      note: '中午買完手工黑巧克力後先送回飯店房間妥善保管，輕裝再出門逛街最愜意。',
      photo: { src: 'img/west-lake-hanoi.webp', alt: '河內西湖寧靜湖畔與城市遠景', caption: '西湖畔慢步與工藝採買' },
      routeNodes: [
        { label: '西湖畔選物', sub: '10:15 藍染與咖啡', leg: 'Grab 18m' },
        { label: '還劍湖南與 Marou', sub: '12:00 午餐可可', leg: 'Grab 8m' },
        { label: '回飯店放戰利品', sub: '13:30 輕裝續逛', leg: '步行 8m' },
        { label: '絲綢街與越式洗頭', sub: '14:00 選物・17:00', leg: '' }
      ],
      items: [
        { time: '10:15–11:45', kind: 'culture', title: '西湖畔慢步：Kilomet109 與 Oriberry 小農咖啡', desc: '睡飽後搭 Grab 赴西湖畔，選購登上倫敦設計雙年展的天然藍染永續服飾，順遊同街 28 號採買越南在地小農阿拉比卡精品豆。', cost: '採買自理', address: '64 P. Quang An, Tay Ho, Hanoi' },
        { time: '12:00–13:30', kind: 'dining', title: '還劍湖南側隨興午餐 ＋ Maison Marou 旗艦店', desc: '午餐推薦鄰近的 Phở 10 Lý Quốc Sư、烤肉米線或法國區小館，飯後步行至 Maison Marou 慢享熱可可並挑選單一產區黑巧克力禮盒。', cost: '餐飲與禮盒自理', address: '91 P. Tho Nhuom, Cua Nam, Hanoi' },
        { time: '13:30–14:00', kind: 'indoor', title: '回 Metropole 放戰利品・不午休輕裝續逛', desc: '把剛買好的手工黑巧克力與上午選品送回飯店房間保冷安置，不用特別午休，卸下提袋後馬上輕裝出發繼續逛。', cost: '住宿內含', address: '15 P. Ngo Quyen, Hoan Kiem, Hanoi' },
        { time: '14:00–16:45', kind: 'culture', title: '絲綢街與法國區職人選物巡禮', desc: '留足近三小時從容漫遊 Tanmy Design、SilkyVietnam、Hanoia Press Club 新旗艦（緊鄰飯店）與 Anne’s Maison 質感腰果禮盒，透明定價免殺價。', cost: '採買自理', address: '12 P. Ly Dao Thanh, Hoan Kiem, Hanoi' },
        { time: '17:00–19:00', kind: 'dining', title: '精緻越式草本洗頭體驗（或選配飯店 SPA）', desc: '安排 60 至 90 分鐘高質感越式養生洗頭（Gội đầu dưỡng sinh），包含溫熱草本湯浴、頭皮與肩頸深層舒壓及吹整。推薦口碑精品館：HIÊN — Vietnamese Wellness Spa（古宅木質調、十種草本客製）、Ve’Hanoi Wellness & Spa（Meritel 飯店內五星規格）或 La Spa（老城靜謐精品館）；若偏好留在飯店亦可改選 Le Spa du Metropole。', cost: '精品越式洗頭約 400k 至 800k VND（約 NT$ 520 至 1,040）', address: 'HIEN Vietnamese Wellness Spa, Hoan Kiem, Hanoi' }
      ]
    },
    {
      day: 9,
      short: '從容返台',
      title: '五星早餐睡到自然醒 → 搭機返台',
      stay: '溫暖的家',
      note: '易碎古越陶瓷、天然漆器與手工黑巧克力建議包裹妥當並隨身手提登機。',
      photo: { src: 'img/noi-bai-airport.webp', alt: '河內內排國際機場第二航廈登機門與現代玻璃帷幕外觀', caption: '河內內排國際機場從容返台' },
      routeNodes: [
        { label: 'Metropole 早餐', sub: '09:00 睡到自然醒', leg: 'Grab 45m' },
        { label: '內排國際機場 T2', sub: '12:45 寬裕報到', leg: '飛行 2h40m' },
        { label: '桃園國際機場 T2', sub: '19:20 溫暖返抵', leg: '' }
      ],
      items: [
        { time: '09:00–11:30', kind: 'dining', title: 'Metropole 睡到自然醒早餐與細心打包', desc: '告別早班機倉促，在傳奇白樓庭園慢享最後一頓豐盛早餐並從容整理行李。', cost: '住宿含早', address: '15 P. Ngo Quyen, Hoan Kiem, Hanoi' },
        { time: '11:45–12:45', kind: 'indoor', title: '搭 Grab 計程車赴內排國際機場 T2', desc: '車程僅約 45 分鐘，保留近 3 小時寬裕辦理登機與退稅。', cost: 'Grab 計程車約 350k 至 450k VND', address: 'Noi Bai International Airport T2' },
        { time: '15:40–19:20', kind: 'indoor', title: '星宇航空 JX716 溫暖返抵桃園 T2', desc: '飛行約 2 小時 40 分，傍晚抵台回家時間剛剛好。', cost: '機票內含', address: '台灣桃園國際機場 T2' }
      ]
    }
  ];

  var VERIFIED_GUIDE = [
    { id: 'hanoia-pc', name: 'Hanoia Press Club', cat: 'craft', badge: '精品合作天然漆器', day: 'Day 8 午後', hours: '每日 09:30 至 20:00', addr: '12 P. Ly Dao Thanh, Hoan Kiem, Hanoi', desc: '2025 年全新旗艦店，緊鄰 Metropole 飯店步行可達。每件生漆作品歷經上百天與十餘道手工打磨，光澤溫潤深邃。' },
    { id: 'hanoia-house', name: 'Hanoia House', cat: 'craft', badge: '老宅旗艦選物', day: 'Day 8 午後', hours: '每日 09:00 至 20:00', addr: '38 P. Hang Dao, Hoan Kiem, Hanoi', desc: '融合歷史建築氛圍的漆器旗艦店，托盤、珠寶盒與居家擺件品項最完整，提供精品級禮盒包裝。' },
    { id: 'hien-van', name: 'Hiên Vân Ceramics', cat: 'craft', badge: '古越灰釉柴燒陶', day: 'Day 6 下午', hours: '每日 09:00 至 18:00', addr: '8 P. Chan Cam, Hoan Kiem, Hanoi', desc: '深耕研究 11 世紀李陳朝古越陶瓷，採純天然稻殼灰釉柴燒，器形清雅且釉色獨一無二，到訪前可請飯店確認當日開放。' },
    { id: 'bat-trang', name: 'Authentic Bat Trang', cat: 'craft', badge: '窯場直營茶器', day: 'Day 8 選配', hours: '每日 08:00 至 23:00', addr: '115 P. Hang Gai, Hoan Kiem, Hanoi', desc: '直接對接鉢場 Gia Oanh 窯場，精選窯變青釉茶具與花器，在市區即可安心收藏職人手作。' },
    { id: 'kilomet109', name: 'Kilomet109', cat: 'textile', badge: '倫敦設計雙年展', day: 'Day 8 上午', hours: '週二至日 10:00 至 19:00', addr: '64 P. Quang An, Tay Ho, Hanoi', desc: '設計師 Thao Vu 攜手北越少數民族手織與天然藍染、烏木果染，打造備受國際讚譽的永續慢時尚服飾。' },
    { id: 'craft-link', name: 'Craft Link', cat: 'textile', badge: '公平貿易工藝', day: 'Day 6 上午', hours: '每日 09:00 至 18:00', addr: '51 P. Van Mieu, Dong Da, Hanoi', desc: '緊鄰文廟步行可達，定價公開透明，協助傳承與保存越南各族細緻刺繡與傳統織布技藝。' },
    { id: 'tanmy', name: 'Tanmy Design', cat: 'textile', badge: '三層樓選物旗艦', day: 'Day 8 午後', hours: '每日 08:00 至 20:00', addr: '61 P. Hang Gai, Hoan Kiem, Hanoi', desc: '絲綢街指標性設計選品店，集結純絲圍巾、服飾與傳統手工刺繡，空間優雅明亮且標價透明。' },
    { id: 'silky', name: 'SilkyVietnam', cat: 'textile', badge: '純絲植物天然染', day: 'Day 8 午後', hours: '每日 09:00 至 21:00', addr: '78 P. Hang Gai, Hoan Kiem, Hanoi', desc: '堅持越南 100% 純絲與植物天然染色工藝，花色現代耐看且觸感絲滑親膚。' },
    { id: 'marou', name: 'Maison Marou Flagship', cat: 'cafe', badge: '單一產區精品可可', day: 'Day 8 中午', hours: '每日 09:00 至 22:30', addr: '91 P. Tho Nhuom, Cua Nam, Hanoi', desc: '挑高寬敞的巧克力聖殿，可邊享現煮熱可可與甜點，邊挑選各省產區黑巧克力禮盒。' },
    { id: 'oriberry', name: 'Oriberry Coffee', cat: 'cafe', badge: '小農阿拉比卡', day: 'Day 8 上午', hours: '西湖店 07:30 至 21:00', addr: '28 P. Quang An, Tay Ho, Hanoi', desc: '與越南在地小農契作高品質阿拉比卡豆，風味乾淨醇厚，週末推薦造訪西湖 28 號門市。' },
    { id: 'loading-t', name: 'Loading T café', cat: 'cafe', badge: '法屬老宅肉桂蛋咖啡', day: 'Day 6 下午', hours: '每日 09:00 至 22:00', addr: '8 P. Chan Cam, Hoan Kiem, Hanoi', desc: '隱身於 Hiên Vân 陶藝館二樓，木格花磚老宅氛圍優雅靜謐，招牌肉桂蛋咖啡香醇滑順不甜膩。' },
    { id: 'blackbird', name: 'Blackbird Coffee', cat: 'cafe', badge: '自烘精品咖啡館', day: 'Day 6 順遊', hours: '每日 07:00 至 21:00', addr: '5 P. Chan Cam, Hoan Kiem, Hanoi', desc: '就在 Loading T 斜對面，河內極受口碑好評的自烘單品與配方咖啡豆選購點。' },
    { id: 'trung-nguyen', name: 'Trung Nguyên Legend', cat: 'cafe', badge: '經典濾壺禮盒', day: '自由順遊', hours: '每日 06:30 至 22:30', addr: '5 P. Ly Quoc Su, Hoan Kiem, Hanoi', desc: '適合挑選傳統越式滴滴壺（Phin）套組與典雅深焙禮盒，自用送禮兩相宜。' },
    { id: 'annes', name: 'Anne’s Maison', cat: 'gift', badge: '精選帶皮腰果禮盒', day: 'Day 8 午後', hours: '每日 09:00 至 22:00', addr: '119 P. Hang Buom, Hoan Kiem, Hanoi', desc: '門市整潔衛生、包裝體面精緻且支援刷卡，一站購齊飽滿腰果、果乾與咖啡好禮。' },
    { id: 'star-kitchen', name: 'Star Kitchen', cat: 'gift', badge: '日籍團隊嚴選品管', day: 'Day 8 選配', hours: '每日 09:00 至 21:00', addr: '15B P. Duong Thanh, Hoan Kiem, Hanoi', desc: '主打精緻獨立小包裝多口味腰果禮盒與餅乾，貼合台灣旅客送禮習慣。' },
    { id: 'trang-tien', name: 'Trang Tien Plaza', cat: 'gift', badge: '法式精品百貨', day: 'Day 8 選配', hours: '每日 09:00 至 22:00', addr: '24 P. Hai Ba Trung, Hoan Kiem, Hanoi', desc: '距 Metropole 步行 5 分鐘，空間優雅寬敞，適合午後順遊國際精品與居家香氛。' },
    { id: 'phat-diem', name: '發豔大教堂', cat: 'culture', badge: '國家歷史遺蹟', day: 'Day 2 下午', hours: '週一至六 05:00 至 18:00', addr: '75 Phat Diem Dong, Kim Son, Ninh Binh', desc: '1875 至 1899 年興建，石造新哥德與越南飛簷結構完美融合，52 根鐵木巨柱氣勢恢宏。' },
    { id: 'thang-long', name: '昇龍皇城與 D67 碉堡', cat: 'culture', badge: '世界文化遺產', day: 'Day 6 上午', hours: '週二至日 08:00 至 17:00', addr: '19C P. Hoang Dieu, Ba Dinh, Hanoi', desc: '見證歷代皇朝風華的考古遺址，以及保存完好的越戰地下軍事指揮空間。' },
    { id: 'women-museum', name: '越南婦女博物館', cat: 'culture', badge: '高水準人文策展', day: 'Day 7 上午', hours: '每日 08:00 至 17:00', addr: '36 P. Ly Thuong Kiet, Hoan Kiem, Hanoi', desc: '四層樓系統呈現各民族婚俗、織陶工藝與歷史角色，推薦租借多語語音導覽細細聆聽。' },
    { id: 'hoa-lo', name: '火爐監獄博物館', cat: 'culture', badge: '殖民與越戰原址', day: 'Day 7 選配', hours: '每日 08:00 至 17:00', addr: '1 P. Hoa Lo, Hoan Kiem, Hanoi', desc: '全室內史料展區規劃完善，是貼近並讀懂北越近現代史的經典據點。' },
    { id: 'hien-spa', name: 'HIÊN — Vietnamese Wellness Spa', cat: 'wellness', badge: '古宅草本越式洗頭', day: 'Day 8 傍晚', hours: '每日 09:00 至 22:00', addr: 'HIEN Vietnamese Wellness Spa, Hoan Kiem, Hanoi', desc: '高質感法越木質空間搭配鉢場陶器，主打十種天然草本客製養生洗頭（Gội đầu dưỡng sinh），頭皮與肩頸釋壓感極佳。' },
    { id: 'vehanoi-spa', name: 'Ve’Hanoi Wellness & Spa', cat: 'wellness', badge: '五星飯店規格洗頭', day: 'Day 8 傍晚', hours: '每日 09:00 至 22:00', addr: 'Meritel Hanoi, 151-153 Hang Bong, Hoan Kiem, Hanoi', desc: '座落於老城五星 Meritel Hanoi 飯店內，提供草本養生洗頭結合蒸氣與芳療體驗，環境靜謐且服務細緻。' },
    { id: 'gia', name: 'Nhà hàng Gia', cat: 'dining', badge: '米其林一星', day: 'Day 6 晚餐', hours: '週二至四 18:00 至 20:30 入座', addr: '61 P. Van Mieu, Dong Da, Hanoi', desc: '當代越南 Fine Dining 代表作，以風土研究與發酵技法構築 12 道令人驚豔的季節菜單。' },
    { id: 'luk-lak', name: 'Luk Lak', cat: 'dining', badge: '米其林必比登推介', day: 'Day 7 午餐', hours: '每日 07:30 至 21:30', addr: '4A P. Le Thanh Tong, Hoan Kiem, Hanoi', desc: '細膩詮釋北越山區風味的質感餐廳，招牌黃皮葉烤五花與糯米塞乳鴿極具記憶點。' },
    { id: 'a-ban', name: 'A Bản Mountain Dew', cat: 'dining', badge: '米其林入選', day: 'Day 6 午餐', hours: '10:00 至 14:00／17:00 至 23:00', addr: '76 P. Tran Phu, Ba Dinh, Hanoi', desc: '專注呈現北越少數民族料理的摩登空間，香氣鮮明立體，距昇龍皇城相當順路。' },
    { id: 'cha-ca', name: 'Chả Cá Thăng Long', cat: 'dining', badge: '米其林必比登推介', day: 'Day 5 晚餐', hours: '每日 10:00 至 22:00', addr: '6B P. Duong Thanh, Hoan Kiem, Hanoi', desc: '傳承古法的薑黃烤魚旗艦老店，熱騰騰鐵鍋拌炒青蔥蒔蘿，風味醇厚難忘。' }
  ];

  var QUALITY_CHOICES = [
    { pick: '發豔大教堂與寧平手搖船（三谷／長安二選一）', instead: '取代人工重建比例高的華閭古都，依喜好自由選盛黃稻浪或世界雙遺產壯闊水洞。' },
    { pick: 'Nhà hàng Gia 當代越菜一星', instead: '偏好真正具備研發深度、發酵技法與完整敘事的精緻品嚐菜單體驗。' },
    { pick: 'Loading T 靜巷老宅蛋咖啡', instead: '告別排隊喧囂的觀光熱點，在花磚老屋二樓優雅品味肉桂蛋咖啡。' },
    { pick: '越南婦女博物館深度策展', instead: '避開流水線劇院演出，在涼爽靜謐的四層展館讀懂越南多元人文底蘊。' },
    { pick: 'Hiên Vân 古越陶藝與窯場直營', instead: '省去批發市場摸索時間，直達具研究脈絡與原創美感的器物選品。' },
    { pick: 'Oriberry 小農精品阿拉比卡', instead: '支持永續透明契作，遠離香精調和或具爭議的咖啡商品。' },
    { pick: 'Anne’s Maison 與 Star Kitchen', instead: '以衛生密封、飽滿鮮脆且定價透明的質感禮盒，讓每一份伴手禮體面安心。' },
    { pick: 'Tanmy、SilkyVietnam、Kilomet109', instead: '嚴選品牌透明、堅持純絲與植物染色的設計館，逛街從容零殺價壓力。' }
  ];

  var CHECKLIST_DATA = [
    {
      id: 'g1',
      group: '出發前 2 至 3 個月：鎖定機票與夢想住宿',
      startRel: -90,
      endRel: -60,
      items: [
        { id: 'c1', text: '預訂星宇航空 JX715／JX716（首選週六去、隔週週日回，享有早去午回最佳節奏）' },
        { id: 'c2', text: '透過船公司官方業務或當地認證代理商洽詢所選 3 天 2 夜遊輪淡季專案價' },
        { id: 'c3', text: '訂船時確認房型位置安靜，並確認是否含下船後返回河內之接駁服務' },
        { id: 'c4', text: '預訂寧平稻田旅宿（2 晚）、河內 La Siesta（2 晚）與 Metropole 傳奇飯店（2 晚）' }
      ]
    },
    {
      id: 'g2',
      group: '出發前 3 至 4 週：星級餐飲預約',
      startRel: -28,
      endRel: -21,
      items: [
        { id: 'c5', text: '預訂 Day 6 晚餐 Nhà hàng Gia（18:30 入座）' },
        { id: 'c6', text: '向餐廳回報飲食禁忌，並確認是否加購佐餐飲 Pairing' }
      ]
    },
    {
      id: 'g3',
      group: '出發前 1 至 2 週：證件、專車與網路',
      startRel: -14,
      endRel: -7,
      items: [
        { id: 'c7', text: '於官網申請越南電子簽證（E-Visa，約 US$ 25／人）並列印紙本隨身攜帶' },
        { id: 'c8', text: '預約跨城專屬 7 人座 SUV（機場→寧平、寧平→碼頭、碼頭→河內）；其餘一般市區與寧平短程移動搭 Grab 普通計程車即可' },
        { id: 'c9', text: '預訂 A Bản Mountain Dew、Luk Lak 午餐與 Day 8 精緻越式洗頭（或 SPA）時段' },
        { id: 'c10', text: '開通越南 eSIM 上網方案，並預先下載 Grab 綁定信用卡方便市區短程叫車' }
      ]
    },
    {
      id: 'g4',
      group: '出發前 1 週：稻況與現金確認',
      startRel: -7,
      endRel: -2,
      items: [
        { id: 'c11', text: '請寧平住宿禮賓部回報當週三谷稻浪轉黃與收割進度' },
        { id: 'c12', text: '兌換足夠越盾現金小鈔（船票、小費與博物館門票使用）' },
        { id: 'c13', text: '出發前請飯店協助確認 Hiên Vân Ceramics 陶藝館當日開放時間' }
      ]
    },
    {
      id: 'g5',
      group: '五月下旬輕旅行裝備清單',
      startRel: null,
      endRel: null,
      items: [
        { id: 'c14', text: '輕便折疊傘與防曬小物（墨鏡、草帽、防曬乳與防蚊液）' },
        { id: 'c15', text: '泳裝、快乾衣物與輕便防水拖鞋（海灣獨木舟與白沙灘戲水必備）' },
        { id: 'c16', text: '遮肩及膝優雅輕裝（造訪發豔大教堂與米其林星級晚餐適用）' },
        { id: 'c17', text: '軟質衣物與氣泡袋，預留手提空間細心守護陶瓷、漆器與手工黑巧克力' }
      ]
    }
  ];

  return {
    FX_USD: FX_USD,
    FX_VND_1M: FX_VND_1M,
    WEEKDAY_ZH: WEEKDAY_ZH,
    CRUISES: CRUISES,
    NINH_BINH_STAYS: NINH_BINH_STAYS,
    HANOI_STAYS: HANOI_STAYS,
    DAY2_BOATS: DAY2_BOATS,
    DAY7_MUSEUMS: DAY7_MUSEUMS,
    ROUTE_STOPS: ROUTE_STOPS,
    PACE_DATA: PACE_DATA,
    BASE_ITINERARY: BASE_ITINERARY,
    VERIFIED_GUIDE: VERIFIED_GUIDE,
    QUALITY_CHOICES: QUALITY_CHOICES,
    CHECKLIST_DATA: CHECKLIST_DATA
  };
})();
