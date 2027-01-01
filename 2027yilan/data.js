// 2027 北海岸 × 宜蘭三日慢旅｜正式版 alpha（單一定案行程＋兩晚各 5 選 1 高評價住宿）
window.YILAN_DATA = (function () {
  'use strict';

  function mapsSearch(q) {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
  }

  function hotelsSearch(q, checkin, checkout) {
    return (
      'https://www.google.com/travel/hotels?hl=zh-TW&gl=TW&curr=TWD&q=' +
      encodeURIComponent(q + ' ' + checkin + ' 至 ' + checkout)
    );
  }

  var NORTH_STAYS = [
    {
      id: 'adagio',
      area: '金瓜石・山海慢旅',
      name: '緩慢金瓜石',
      rating: '4.8–4.9',
      priceMin: 3800,
      priceMax: 4800,
      priceLabel: '3,800–4,800 元／晚',
      priceNote: '平日雙人房參考（含早餐；可加購人氣「山月慢食」晚餐）',
      chips: ['山海景觀', '管家慢食體驗', '專屬免費停車'],
      highlight: '薰衣草森林旗下口碑傳奇民宿，山海視野＋書房香氛＋貼心管家，隔天從水湳洞接台 2 線南下進宜蘭最順。',
      view: '高處遠眺陰陽海、山城雲霧與基隆山景',
      onsen: '無溫泉（主打五感慢旅，把泡湯留給第 2 晚礁溪）',
      caveat: '停好專屬車位後需走一小段階梯步道上坡，建議帶輕便登機箱；房內不設電視。',
      officialUrl: 'https://www.theadagio.com.tw/',
      hotelsUrl: hotelsSearch('緩慢金瓜石', '2027-02-10', '2027-02-11'),
      mapsUrl: mapsSearch('緩慢金瓜石'),
      lat: 25.1157,
      lng: 121.8555
    },
    {
      id: 'somethingeasy',
      area: '九份・老街尾端山海景',
      name: '九份山城逸境',
      rating: '4.8',
      priceMin: 3500,
      priceMax: 5000,
      priceLabel: '3,500–5,000 元／晚',
      priceNote: '平日雙人房參考（不含早，附 24 小時免費 Mini Bar 與茶點）',
      chips: ['海景窗／臨窗浴缸', '24h 免費 Mini Bar', '情侶口碑極佳'],
      highlight: '九份最具質感的設計旅宿，大片觀景窗直望基隆嶼與太平洋夜景，夜晚老街人退去後極為迷人。',
      view: '房內窗景或陽台俯瞰九份山海與基隆嶼',
      onsen: '無溫泉（多數房型備有景觀大浴缸）',
      caveat: '無專屬車位，需停鄰近榮記或聖明宮停車場（步行 2–8 分鐘）。',
      officialUrl: 'https://www.somethingeasy195.com/',
      hotelsUrl: hotelsSearch('九份山城逸境', '2027-02-10', '2027-02-11'),
      mapsUrl: mapsSearch('九份山城逸境'),
      lat: 25.1097,
      lng: 121.8453
    },
    {
      id: 'twilight',
      area: '金山・近中角灣',
      name: '金山暮光民宿',
      rating: '4.6–4.8',
      priceMin: 4800,
      priceMax: 5200,
      priceLabel: '4,800–5,200 元／晚',
      priceNote: '平日雙人房參考（壓 5,000 邊緣，全自助無人管家）',
      chips: ['180° 海景落地窗', '全館僅 5 房極靜謐', '離北海岸咖啡最近'],
      highlight: '北海岸代表性純白極簡海景民宿，一進房就是整面太平洋海景，房內常貼心備有酒水點心，不被打擾。',
      view: '180 度正對太平洋海平線與中角灣海岸',
      onsen: '無溫泉（開車 5 分鐘可順泡金山湯屋）',
      caveat: '無附早餐、全自助入住；房價在 5,000 元上下，建議先確認 2/10 官網空房。',
      officialUrl: 'https://www.akumagroup.com/twilightbnb',
      hotelsUrl: hotelsSearch('金山暮光民宿 Twilight BnB', '2027-02-10', '2027-02-11'),
      mapsUrl: mapsSearch('金山暮光民宿'),
      lat: 25.2389,
      lng: 121.6352
    },
    {
      id: 'seaside',
      area: '三芝・淺水灣第一排',
      name: '三芝旅途中海邊民宿',
      rating: '4.6',
      priceMin: 2500,
      priceMax: 3500,
      priceLabel: '2,500–3,500 元／晚',
      priceNote: '平日雙人房參考（CP 值最高的海景第一排）',
      chips: ['淺水灣第一排', '推窗聽浪看夕陽', '高 CP 值'],
      highlight: '緊鄰淺水灣沙灘與海景咖啡一條街，下午在三芝放空喝完咖啡就能走路回房聽海聲，輕鬆零拉車。',
      view: '開窗即見淺水灣沙灘與海景夕陽',
      onsen: '無溫泉（主打輕鬆海濱民宿體驗）',
      caveat: '屬溫馨海濱小民宿；隔天 2/11 往宜蘭車程比金瓜石多約 35 分鐘。',
      officialUrl: 'https://tw-bnb.com/web/travelsea/',
      hotelsUrl: hotelsSearch('三芝旅途中海邊民宿', '2027-02-10', '2027-02-11'),
      mapsUrl: mapsSearch('三芝旅途中海邊民宿'),
      lat: 25.2528,
      lng: 121.4712
    },
    {
      id: 'dapu',
      area: '萬里・金山交界',
      name: '大埔硫磺溫泉商旅',
      rating: '4.5',
      priceMin: 2600,
      priceMax: 3200,
      priceLabel: '2,600–3,200 元／晚',
      priceNote: '平日雙人房參考（房內泡白磺溫泉的高口碑黑馬）',
      chips: ['房內白磺溫泉池', '距龜吼漁港 5 分', '免費咖啡吐司吧'],
      highlight: '想第一晚就在房內爽泡金山萬里白磺溫泉、又重視乾淨與高 CP 值的首選，開車去龜吼吃海鮮超近。',
      view: '商旅街景為主（無海景）',
      onsen: '房內獨立白磺溫泉浴池',
      caveat: '沒有海景視野，但房況維護極佳、好停車且 24 小時供應免費點心咖啡。',
      officialUrl: hotelsSearch('大埔硫磺溫泉商旅', '2027-02-10', '2027-02-11'),
      hotelsUrl: hotelsSearch('大埔硫磺溫泉商旅', '2027-02-10', '2027-02-11'),
      mapsUrl: mapsSearch('大埔硫磺溫泉商旅'),
      lat: 25.2131,
      lng: 121.6442
    }
  ];

  var YILAN_STAYS = [
    {
      id: 'yamagata',
      area: '礁溪・火車站旁',
      name: '山形閣',
      rating: '4.7–4.8',
      priceMin: 4800,
      priceMax: 5300,
      priceLabel: '4,800–5,300 元／晚',
      priceNote: '2/11 開工純平日參考（抓早鳥／訂房網有機會壓 5,000 上下）',
      chips: ['日系質感天花板', '房內超大景觀湯池', '附地下停車場'],
      highlight: '礁溪口碑數一數二的日系溫泉飯店，全房型配寬敞原石觀景湯池＋高質感大眾裸湯，服務細節滿分。',
      view: '高樓層眺望蘭陽平原與龜山島方向',
      onsen: '房內大石砌溫泉池 ＋ 館內男女裸湯大浴場',
      caveat: '距猿燒宜蘭店約 15 分鐘；響應環保不主動提供一次性備品（牙刷需自備）。',
      officialUrl: 'https://yamagatakaku.com.tw/',
      hotelsUrl: hotelsSearch('山形閣 礁溪', '2027-02-11', '2027-02-12'),
      mapsUrl: mapsSearch('山形閣 宜蘭礁溪'),
      lat: 24.8277,
      lng: 121.7745
    },
    {
      id: 'gamalan',
      area: '礁溪・鬧區核心',
      name: '葛瑪蘭之星飯店',
      rating: '4.6–4.7',
      priceMin: 4100,
      priceMax: 4800,
      priceLabel: '4,100–4,800 元／晚',
      priceNote: '2/11 平日雙人房參考（多含豐盛早餐，穩壓 5,000 內）',
      chips: ['房內月光石湯池', '頂樓露天 SPA／溫泉魚', '下樓即商圈'],
      highlight: '設備新穎的星級溫泉飯店，房內標配月光石獨立湯池與電動窗簾，頂樓有露天溫泉 SPA 與溫泉魚足浴。',
      view: '市景或頂樓露天蘭陽視野',
      onsen: '房內月光石溫泉池 ＋ 頂樓露天水療 SPA',
      caveat: '附免費停車場，距猿燒宜蘭店約 15 分鐘；位於鬧區逛街買宵夜最方便。',
      officialUrl: 'https://star.gamalanhotel.com/',
      hotelsUrl: hotelsSearch('葛瑪蘭之星飯店 礁溪', '2027-02-11', '2027-02-12'),
      mapsUrl: mapsSearch('葛瑪蘭之星飯店'),
      lat: 24.8266,
      lng: 121.7712
    },
    {
      id: 'orient',
      area: '礁溪・溫泉公園旁',
      name: '風華渡假酒店 礁溪館',
      rating: '4.6',
      priceMin: 4600,
      priceMax: 5300,
      priceLabel: '4,600–5,300 元／晚',
      priceNote: '2/11 平日雙人房參考（早鳥專案有機會壓在 5,000 內）',
      chips: ['10–12 坪大空間', '半露天景觀湯池', '環境清幽有泳池'],
      highlight: '現代雲霧美學新飯店，雙人房坪數在同級中特別寬敞，部分房型擁有半露天陽台溫泉池與高空視野。',
      view: '半露天陽台遠眺山景與溫泉公園綠意',
      onsen: '房內半露天／景觀溫泉池 ＋ 戶外泳池 SPA',
      caveat: '附免費停車場，距猿燒宜蘭店約 15 分鐘；訂房時留意比價不同專案是否含早。',
      officialUrl: 'https://jiaoxi.orientluxuryhotel.com.tw/',
      hotelsUrl: hotelsSearch('風華渡假酒店 礁溪館', '2027-02-11', '2027-02-12'),
      mapsUrl: mapsSearch('風華渡假酒店 礁溪館'),
      lat: 24.8323,
      lng: 121.7764
    },
    {
      id: 'justsleep',
      area: '礁溪・溫泉商圈',
      name: '捷絲旅宜蘭礁溪館',
      rating: '4.5–4.6',
      priceMin: 3200,
      priceMax: 4500,
      priceLabel: '3,200–4,500 元／晚',
      priceNote: '2/11 平日雙人房參考（9,300+ 則高口碑，含早與免費下午茶）',
      chips: ['超大石砌湯池', '晶華集團超穩定', '5 間裡 CP 值最高'],
      highlight: '老婆最初點名的安心首選！同價位房內湯池最大、館內另有露天風呂與免費迎賓茶點，早餐三星蔥油餅口碑極佳。',
      view: '大面採光窗景（以市景／遠山為主）',
      onsen: '房內超大獨立湯池 ＋ 館內男女裸湯 ＋ 露天風呂',
      caveat: '附免費停車場（先到先停），距猿燒宜蘭店約 15 分鐘，小酌搭計程車回飯店輕鬆又省。',
      officialUrl: 'https://www.justsleephotels.com/jiaoxi/ch',
      hotelsUrl: hotelsSearch('捷絲旅宜蘭礁溪館', '2027-02-11', '2027-02-12'),
      mapsUrl: mapsSearch('捷絲旅宜蘭礁溪館'),
      lat: 24.8303,
      lng: 121.7717
    },
    {
      id: 'oahotel',
      area: '頭城・烏石港第一排',
      name: '烏石港 OA Hotel',
      rating: '4.6',
      priceMin: 3400,
      priceMax: 4500,
      priceLabel: '3,400–4,500 元／晚',
      priceNote: '2/11 平日海景雙人房參考（頭城看海高口碑首選）',
      chips: ['正面看龜山島', '頂樓海景露天風呂', '超大免費停車場'],
      highlight: '如果第二天晚上也想看太平洋與龜山島！過馬路就是外澳沙灘，頂樓設有景觀露天溫泉風呂，氛圍輕鬆時髦。',
      view: '海景第一排眺望太平洋與龜山島',
      onsen: '頂樓「海景露天風呂」（依專案附贈或加購）',
      caveat: '房內無溫泉池；開車去猿燒宜蘭店約 25 分鐘（比礁溪多約 10 分鐘車程）。',
      officialUrl: 'https://www.oahotels.com.tw/',
      hotelsUrl: hotelsSearch('OA Hotel 連大烏石港度假村', '2027-02-11', '2027-02-12'),
      mapsUrl: mapsSearch('OA Hotel 連大烏石港度假村'),
      lat: 24.8726,
      lng: 121.8409
    }
  ];

  var YUANSHAO = {
    name: '猿燒日本料理（宜蘭店）',
    aka: '原猿燒酒居・近宜蘭火車站',
    address: '宜蘭市幸福路 96 號',
    phone: '03-932-8731',
    hours: '11:30–14:30、17:30–21:30（週一、二公休，2/11 週四正常營業）',
    signature: '毛毛蟲壽司、黑嚕嚕（墨魚炸花枝）、自製炸麻糬、單點或無菜單皆可',
    tip: '建議 1 月中下旬先電話確認春節後 2/11 正常營業並搶 18:00 座位；從礁溪飯店出發約 15–20 分鐘，想小酌可叫計程車往返。',
    mapsUrl: mapsSearch('猿燒日本料理 宜蘭市幸福路96號'),
    lat: 24.7565,
    lng: 121.7569
  };

  var DAYS = [
    {
      day: 1,
      date: '02.10',
      weekday: '週三',
      dateNote: '春節收假日・順向反車流',
      title: '北海岸喝咖啡看海、入住第一晚景觀旅宿',
      lead: '上午從台北輕鬆自駕出發，避開大家北上收假的車潮。挑 1–2 間有大面室內海景窗的咖啡廳發呆看浪，傍晚辦理入住、享受海風或山城夜景。',
      photo: 'img/shimen.webp',
      photoCaption: '石門北海岸老梅石槽',
      photoAlt: '新北石門北海岸的礁岩與海景',
      staySlot: 'n1',
      stops: [
        {
          time: '10:30',
          name: '台北自駕出發，往三芝／石門海岸前進',
          desc: '2/10 是春節連假最後一天，大部分人忙著收假回市區，往北海岸反而好走。',
          transit: '台北 → 三芝／石門約 50 分',
          tag: '順向出發'
        },
        {
          time: '11:30',
          name: '北海岸海景咖啡廳放空（挑 1～2 間）',
          desc: '優先選室內大片落地窗又好停車的店：三芝「我們在海邊」（需預約）、石門「白日夢 Tea & Café」（老梅國小舊址最好停）或金山「靠北過日子」。',
          rainTip: '2 月東北季風偏涼，坐室內窗邊聽海浪拍岸最舒服。',
          mapQuery: '白日夢 Tea & Café 新北石門',
          tag: '喝咖啡看海'
        },
        {
          time: '15:30',
          name: '金山獅頭山散步 或 提前 Check-in 放空',
          desc: '天氣好可到獅頭山公園看燭台雙嶼、中角灣吹海風；若飄雨或入住九份／金瓜石，就直接提早進房看山海或喝茶休息。',
          mapQuery: '金山獅頭山公園 燭台雙嶼',
          photo: 'img/jinshan.webp',
          photoCaption: '金山獅頭山遠眺燭台雙嶼'
        },
        {
          time: '18:00',
          name: '晚餐：龜吼漁港現流海鮮（或山城慢食）',
          desc: '若住金山／萬里／三芝，直奔龜吼漁港吃清蒸鮮魚、小卷與炒海瓜子；若選住緩慢金瓜石或九份山城逸境，可加購民宿「山月慢食」晚餐或散步九份老街吃熱湯小吃。',
          mapQuery: '龜吼漁港',
          tag: '吃海鮮'
        }
      ]
    },
    {
      day: 2,
      date: '02.11',
      weekday: '週四',
      dateNote: '開工純平日・清幽不塞車',
      title: '沿台 2 線東北角看海 → 礁溪泡湯 ＋ 猿燒晚餐',
      lead: '開工日路上人潮全退！退房後沿著太平洋台 2 線一路向南，經過鼻頭角、三貂角與頭城看龜山島喝午茶，傍晚進宜蘭溫泉飯店，晚上準時吃重頭戲「猿燒宜蘭店」。',
      photo: 'img/bitou.webp',
      photoCaption: '瑞芳鼻頭角海岸稜線',
      photoAlt: '新北瑞芳鼻頭角海岸與太平洋景色',
      staySlot: 'n2',
      stops: [
        {
          time: '10:30',
          name: '睡飽退房，出發走台 2 線看海',
          desc: '從第 1 晚旅宿從容出發，若住金山萬里可順停「山海芳園」喝杯早咖啡；若住金瓜石／九份，直接下水湳洞接台 2 線只要 10 分鐘。',
          mapQuery: '山海芳園景觀咖啡廳',
          transit: '萬里／瑞芳 → 鼻頭角約 15–35 分'
        },
        {
          time: '12:30',
          name: '東北角海岸巡禮：鼻頭角、三貂角燈塔、頭城海景午茶',
          desc: '一路欣賞太平洋斷崖海景，在三貂角燈塔吹海風拍照，下午開到頭城「九號咖啡石城館」或「滿山望海」配龜山島喝下午茶。',
          transit: '鼻頭角 → 頭城約 55 分',
          mapQuery: '三貂角燈塔',
          photo: 'img/sandiaojiao.webp',
          photoCaption: '三貂角燈塔與湛藍太平洋',
          tag: '台 2 線看海'
        },
        {
          time: '15:30',
          name: '宜蘭溫泉飯店 Check-in、先泡第一輪湯',
          desc: '開工週四房價最漂亮也最安靜！進房卸下行李、換上輕裝或先在房內泡個短湯洗去車程疲勞。',
          transit: '頭城 → 礁溪約 15 分'
        },
        {
          time: '18:00',
          name: '指定晚餐：猿燒日本料理（宜蘭店）',
          desc: '宜蘭市幸福路 96 號（電話 03-932-8731）。招牌必點毛毛蟲壽司、黑嚕嚕（墨魚炸花枝）、自製炸麻糬。想喝清酒小酌可直接從飯店叫計程車往返，餐後回房再泡一輪美人湯！',
          mapQuery: '猿燒日本料理 宜蘭市幸福路96號',
          phone: '03-932-8731',
          tag: '已定案・必訂位'
        }
      ]
    },
    {
      day: 3,
      date: '02.12',
      weekday: '週五',
      dateNote: '平日錯峰・15:00 前返台北',
      title: '睡到自然醒、宜蘭質感午餐、慢慢回台北',
      lead: '最後一天完全不趕早！早起再泡一次晨湯、悠閒吃飯店早餐，11:00 退房後吃一頓高口碑宜蘭海鮮午餐，買完伴手禮趁週五下午車潮前輕鬆過雪隧回家。',
      photo: 'img/jiaoxi.webp',
      photoCaption: '礁溪溫泉鄉慢早晨',
      photoAlt: '宜蘭礁溪溫泉與蘭陽晨景',
      staySlot: null,
      stops: [
        {
          time: '10:30',
          name: '睡到自然醒・退房前最後一泡',
          desc: '享受無壓力的飯店早餐與房內美人湯池，11:00 從容退房。',
          tag: '自然醒'
        },
        {
          time: '11:45',
          name: '宜蘭質感午餐：首推礁溪「里海咖啡」',
          desc: '名字叫咖啡廳，其實是宜蘭極高口碑的現流鮮魚定食名店！烤魚、生魚片、漁夫鍋都很精緻，門口大停車場且離交流道 10 分鐘（務必提前預約）；備選為「光鮮生活美食館」或「富美海鮮火鍋」。',
          mapQuery: '里海咖啡 宜蘭礁溪',
          photo: 'img/lanyang.webp',
          photoCaption: '宜蘭頭城蘭陽風光',
          tag: '必預約午餐'
        },
        {
          time: '13:45',
          name: '採買伴手禮 → 走國道五號慢慢回台北',
          desc: '順路帶奶凍捲或三星蔥蛋捲，14:30 前進雪隧避開週五下班與週末前夕車潮，約 1 小時舒服回到台北。',
          transit: '礁溪 → 台北約 55–65 分'
        }
      ]
    }
  ];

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
      note: '出發前建議再確認粉專週三營業公告',
      mapsUrl: mapsSearch('靠北過日子 金山')
    },
    {
      cat: 'cafe-north',
      catLabel: '北海岸咖啡',
      area: '萬里・國聖埔',
      name: '山海芳園',
      desc: '軍營改建的秘境海景咖啡，室內大窗直望礁岩浪花，離北海岸住宿區順路。',
      parking: '附設免費專屬停車場與公廁',
      note: 'Day 2 早咖啡或順停看浪皆宜',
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
      catLabel: '2/12 宜蘭午餐',
      area: '礁溪・玉龍路',
      name: '里海咖啡',
      desc: '名字叫咖啡廳，其實是宜蘭口碑極高的現流鮮魚定食名店！烤魚、生魚片、漁夫鍋都很精緻。',
      parking: '門口附寬敞免費停車場，上國 5 只要 10 分鐘',
      note: '2/12 回台北前午餐首選，建議提前預約',
      mapsUrl: mapsSearch('里海咖啡 礁溪')
    },
    {
      cat: 'lunch',
      catLabel: '2/12 宜蘭午餐',
      area: '礁溪・交流道旁',
      name: '光鮮生活美食館',
      desc: '將無菜單海鮮料理精緻化為個人獨享套餐（鮮魚、龍蝦等），空間舒適不吵雜。',
      parking: '門口超大免費停車場，吃完秒上國道五號',
      note: '適合兩人各自點喜歡的主餐',
      mapsUrl: mapsSearch('光鮮生活美食館 礁溪')
    },
    {
      cat: 'lunch',
      catLabel: '2/12 宜蘭午餐',
      area: '頭城・烏石港',
      name: 'OA Pizza（OA Hotel 2 樓）',
      desc: '海景第一排手工現烤披薩，融合頭城在地海鮮與義大利麵，邊吃午餐邊看最後一眼龜山島。',
      parking: '附設大型免費停車場',
      note: '若住 OA Hotel 或走頭城北返最順路',
      mapsUrl: mapsSearch('OA Pizza 烏石港')
    },
    {
      cat: 'lunch',
      catLabel: '2/12 宜蘭午餐',
      area: '宜蘭市',
      name: '富美海鮮火鍋（宜蘭店）',
      desc: '南方澳老字號海鮮跨足的質感火鍋，活海鮮拼盤澎湃、環境寬敞明亮，冬天吃鍋最暖胃。',
      parking: '鄰近停車方便',
      note: '若 2/12 天氣濕冷，吃海鮮鍋超加分',
      mapsUrl: mapsSearch('富美海鮮火鍋 宜蘭店')
    }
  ];

  var STATIC_POINTS = [
    { id: 'taipei', name: '台北出發／返程', lat: 25.0478, lng: 121.5170, kind: 'start', desc: '2/10 上午自駕出發，2/12 下午走雪隧約 1 小時返抵。' },
    { id: 'shimen', name: '石門／三芝海景咖啡區', lat: 25.2913, lng: 121.5476, kind: 'cafe', desc: '我們在海邊、白日夢 Tea & Café、拾浪咖啡都在這段海岸。' },
    { id: 'jinshan', name: '金山中角灣／龜吼漁港', lat: 25.2286, lng: 121.6481, kind: 'sea', desc: '靠北過日子咖啡、燭台雙嶼看海、龜吼現流海鮮。' },
    { id: 'bitou', name: '東北角鼻頭角／三貂角', lat: 25.1282, lng: 121.9234, kind: 'sea', desc: '2/11 沿台 2 線南下必看太平洋斷崖海岸線。' },
    { id: 'toucheng', name: '頭城外澳／滿山望海', lat: 24.8726, lng: 121.8409, kind: 'sea', desc: '看龜山島、九號咖啡石城館、滿山望海午茶。' },
    { id: 'yuanshao', name: '猿燒日本料理（宜蘭店）', lat: 24.7565, lng: 121.7569, kind: 'dinner', desc: '2/11 18:00 定案晚餐（03-932-8731）。' }
  ];

  return {
    NORTH_STAYS: NORTH_STAYS,
    YILAN_STAYS: YILAN_STAYS,
    YUANSHAO: YUANSHAO,
    DAYS: DAYS,
    SPOTS: SPOTS,
    STATIC_POINTS: STATIC_POINTS,
    hotelsSearch: hotelsSearch
  };
})();
