// 2027 北海岸 × 宜蘭｜三日山海溫泉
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
      area: '金瓜石',
      name: '緩慢金瓜石',
      rating: '4.8–4.9',
      priceMin: 3800,
      priceMax: 4800,
      priceLabel: '3,800–4,800 元／晚',
      priceNote: '平日雙人房含早餐',
      chips: ['山海視野', '管家慢食', '免費停車場'],
      highlight: '隱身金瓜石山坡的五感慢旅民宿，結合山海景致、書房香氛與在地「山月慢食」晚餐，翌日下水湳洞即銜接台 2 線海岸。',
      view: '遠眺陰陽海、基隆山與山城雲霧',
      onsen: '無溫泉（主打靜謐山居體驗）',
      caveat: '停好車後須步行一小段階梯上坡，建議攜帶輕便行李；房內不設電視。',
      officialUrl: 'https://www.theadagio.com.tw/',
      hotelsUrl: hotelsSearch('緩慢金瓜石', '2027-02-10', '2027-02-11'),
      mapsUrl: mapsSearch('緩慢金瓜石'),
      lat: 25.1157,
      lng: 121.8555
    },
    {
      id: 'somethingeasy',
      area: '九份',
      name: '九份山城逸境',
      rating: '4.8',
      priceMin: 3500,
      priceMax: 5000,
      priceLabel: '3,500–5,000 元／晚',
      priceNote: '平日雙人房，含 24 小時茶點吧',
      chips: ['海景窗浴缸', '24h 免費茶點', '鬧中取靜'],
      highlight: '座落基山街尾端的高質感設計旅宿，大片觀景窗直望基隆嶼與太平洋夜色，入夜後老街靜謐如畫。',
      view: '俯瞰九份山海與基隆嶼海景',
      onsen: '無溫泉（多數房型設景觀浴缸）',
      caveat: '無專屬車位，可停鄰近榮記或聖明宮停車場（步行約 2–8 分鐘）。',
      officialUrl: 'https://www.somethingeasy195.com/',
      hotelsUrl: hotelsSearch('九份山城逸境', '2027-02-10', '2027-02-11'),
      mapsUrl: mapsSearch('九份山城逸境'),
      lat: 25.1097,
      lng: 121.8453
    },
    {
      id: 'twilight',
      area: '金山 中角灣',
      name: '金山暮光民宿',
      rating: '4.6–4.8',
      priceMin: 4800,
      priceMax: 5200,
      priceLabel: '4,800–5,200 元／晚',
      priceNote: '平日雙人房，自助入住',
      chips: ['180° 落地海景', '全館僅 5 房', '臨北海岸咖啡'],
      highlight: '純白極簡的濱海旅宿，推門即是整面太平洋海平線，全自助無打擾空間，適合徹底放空聽浪。',
      view: '180 度正對太平洋與中角灣海岸',
      onsen: '無溫泉（車程 5 分鐘可抵金山湯屋）',
      caveat: '不供早餐、採全自助入住；房數極少建議提早確認空房。',
      officialUrl: 'https://www.akumagroup.com/twilightbnb',
      hotelsUrl: hotelsSearch('金山暮光民宿 Twilight BnB', '2027-02-10', '2027-02-11'),
      mapsUrl: mapsSearch('金山暮光民宿'),
      lat: 25.2389,
      lng: 121.6352
    },
    {
      id: 'seaside',
      area: '三芝 淺水灣',
      name: '三芝旅途中海邊民宿',
      rating: '4.6',
      priceMin: 2500,
      priceMax: 3500,
      priceLabel: '2,500–3,500 元／晚',
      priceNote: '平日雙人房',
      chips: ['淺水灣第一排', '推窗聽浪', '臨咖啡聚落'],
      highlight: '緊鄰淺水灣沙灘與海景咖啡館，午後散步踏浪、傍晚回房看夕陽海色，節奏自在寫意。',
      view: '開窗即見淺水灣沙灘與海平線',
      onsen: '無溫泉（濱海輕旅宿）',
      caveat: '翌日南下宜蘭車程較金瓜石多約 35 分鐘。',
      officialUrl: 'https://tw-bnb.com/web/travelsea/',
      hotelsUrl: hotelsSearch('三芝旅途中海邊民宿', '2027-02-10', '2027-02-11'),
      mapsUrl: mapsSearch('三芝旅途中海邊民宿'),
      lat: 25.2528,
      lng: 121.4712
    },
    {
      id: 'dapu',
      area: '萬里 金山',
      name: '大埔硫磺溫泉商旅',
      rating: '4.5',
      priceMin: 2600,
      priceMax: 3200,
      priceLabel: '2,600–3,200 元／晚',
      priceNote: '平日雙人房，含 24 小時輕食吧',
      chips: ['房內白磺溫泉', '近龜吼漁港', '好停車'],
      highlight: '位於金山萬里交界，每房皆備獨立白磺溫泉池，客房寬敞潔淨，距龜吼漁港僅五分鐘車程。',
      view: '街景客房（無海景）',
      onsen: '房內獨立白磺溫泉浴池',
      caveat: '無海景視野，主打房內泡湯與往返漁港之便利性。',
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
      area: '礁溪 車站旁',
      name: '山形閣',
      rating: '4.7–4.8',
      priceMin: 4800,
      priceMax: 5300,
      priceLabel: '4,800–5,300 元／晚',
      priceNote: '平日雙人房',
      chips: ['日系質感溫泉', '原石景觀大湯池', '地下停車場'],
      highlight: '融合日本山形美學與宜蘭風土的精緻溫泉飯店，全房型配備寬敞景觀湯池與高質感男女裸湯。',
      view: '高樓層遠眺蘭陽平原與龜山島方向',
      onsen: '房內原石溫泉池 ＋ 館內男女裸湯',
      caveat: '距猿燒宜蘭店約 15 分鐘車程；客房依環保規範不主動提供一次性備品。',
      officialUrl: 'https://yamagatakaku.com.tw/',
      hotelsUrl: hotelsSearch('山形閣 礁溪', '2027-02-11', '2027-02-12'),
      mapsUrl: mapsSearch('山形閣 宜蘭礁溪'),
      lat: 24.8277,
      lng: 121.7745
    },
    {
      id: 'gamalan',
      area: '礁溪 鬧區',
      name: '葛瑪蘭之星飯店',
      rating: '4.6–4.7',
      priceMin: 4100,
      priceMax: 4800,
      priceLabel: '4,100–4,800 元／晚',
      priceNote: '平日雙人房多含早餐',
      chips: ['月光石湯池', '頂樓露天 SPA', '商圈核心'],
      highlight: '星級現代溫泉飯店，客房標配月光石獨立湯池與電動窗簾，頂樓設露天水療與溫泉魚足浴。',
      view: '市景或頂樓露天蘭陽視野',
      onsen: '房內月光石溫泉池 ＋ 頂樓露天 SPA',
      caveat: '附免費停車場，距猿燒宜蘭店約 15 分鐘，夜間散步商圈最為便利。',
      officialUrl: 'https://star.gamalanhotel.com/',
      hotelsUrl: hotelsSearch('葛瑪蘭之星飯店 礁溪', '2027-02-11', '2027-02-12'),
      mapsUrl: mapsSearch('葛瑪蘭之星飯店'),
      lat: 24.8266,
      lng: 121.7712
    },
    {
      id: 'orient',
      area: '礁溪 溫泉公園旁',
      name: '風華渡假酒店 礁溪館',
      rating: '4.6',
      priceMin: 4600,
      priceMax: 5300,
      priceLabel: '4,600–5,300 元／晚',
      priceNote: '平日雙人房',
      chips: ['10–12 坪大空間', '半露天湯池', '清幽泳池'],
      highlight: '現代雲霧美學度假飯店，雙人房格局寬敞舒朗，部分房型享半露天陽台溫泉池與綠意山景。',
      view: '半露天陽台遠眺山景與溫泉公園',
      onsen: '房內半露天溫泉池 ＋ 戶外泳池 SPA',
      caveat: '附免費停車場，距猿燒宜蘭店約 15 分鐘；預訂時可留意含早專案。',
      officialUrl: 'https://jiaoxi.orientluxuryhotel.com.tw/',
      hotelsUrl: hotelsSearch('風華渡假酒店 礁溪館', '2027-02-11', '2027-02-12'),
      mapsUrl: mapsSearch('風華渡假酒店 礁溪館'),
      lat: 24.8323,
      lng: 121.7764
    },
    {
      id: 'justsleep',
      area: '礁溪 溫泉商圈',
      name: '捷絲旅宜蘭礁溪館',
      rating: '4.5–4.6',
      priceMin: 3200,
      priceMax: 4500,
      priceLabel: '3,200–4,500 元／晚',
      priceNote: '平日雙人房含早與迎賓茶點',
      chips: ['超大石砌湯池', '露天風呂裸湯', '晶華集團'],
      highlight: '晶華集團旗下溫泉設計旅店，房內備有寬敞石砌湯池，館內另有男女裸湯、露天風呂與迎賓下午茶。',
      view: '大面採光窗景（市景或遠山）',
      onsen: '房內超大湯池 ＋ 男女裸湯 ＋ 露天風呂',
      caveat: '附免費停車場（先到先停），距猿燒宜蘭店約 15 分鐘車程。',
      officialUrl: 'https://www.justsleephotels.com/jiaoxi/ch',
      hotelsUrl: hotelsSearch('捷絲旅宜蘭礁溪館', '2027-02-11', '2027-02-12'),
      mapsUrl: mapsSearch('捷絲旅宜蘭礁溪館'),
      lat: 24.8303,
      lng: 121.7717
    },
    {
      id: 'oahotel',
      area: '頭城 烏石港',
      name: '烏石港 OA Hotel',
      rating: '4.6',
      priceMin: 3400,
      priceMax: 4500,
      priceLabel: '3,400–4,500 元／晚',
      priceNote: '平日海景雙人房',
      chips: ['直望龜山島', '頂樓海景風呂', '大型免費停車'],
      highlight: '緊鄰外澳沙灘與烏石港的海濱設計飯店，客房面太平洋與龜山島，頂樓另設露天海景風呂。',
      view: '海景第一排眺望太平洋與龜山島',
      onsen: '頂樓海景露天風呂（依專案附贈或加購）',
      caveat: '房內無溫泉池；開車往返猿燒宜蘭店約 25 分鐘。',
      officialUrl: 'https://www.oahotels.com.tw/',
      hotelsUrl: hotelsSearch('OA Hotel 連大烏石港度假村', '2027-02-11', '2027-02-12'),
      mapsUrl: mapsSearch('OA Hotel 連大烏石港度假村'),
      lat: 24.8726,
      lng: 121.8409
    }
  ];

  var YUANSHAO = {
    name: '猿燒日本料理（宜蘭店）',
    address: '宜蘭市幸福路 96 號',
    phone: '03-932-8731',
    hours: '11:30–14:30、17:30–21:30（週一、二公休）',
    signature: '毛毛蟲壽司、黑嚕嚕（墨魚炸花枝）、自製炸麻糬',
    mapsUrl: mapsSearch('猿燒日本料理 宜蘭市幸福路96號'),
    lat: 24.7565,
    lng: 121.7569
  };

  var DAYS = [
    {
      day: 1,
      date: '02.10',
      weekday: '週三',
      title: '北海岸海景咖啡與山海暮色',
      lead: '上午自台北悠閒啟程，沿淡金公路穿梭三芝、石門與金山海岸，在臨海咖啡館賞浪放空，傍晚下榻山海旅宿、品嚐漁港鮮味。',
      photo: 'img/shimen.webp',
      photoCaption: '石門北海岸老梅石槽',
      photoAlt: '新北石門北海岸的礁岩與海景',
      staySlot: 'n1',
      stops: [
        {
          time: '10:30',
          name: '台北啟程，沿淡金公路北行',
          desc: '乘著春節收假日反方向車流，不到一小時即見開闊北海岸線。',
          transit: '台北 → 三芝／石門約 50 分'
        },
        {
          time: '11:30',
          name: '北海岸海景咖啡慢歇',
          desc: '於三芝「我們在海邊」、石門「白日夢 Tea & Café」或金山「靠北過日子」任選一兩處臨窗看海，品味手沖咖啡與甜點。',
          rainTip: '若遇東北季風微雨，室內落地海景窗依然保有極佳觀浪視野。',
          mapQuery: '白日夢 Tea & Café 新北石門',
          tag: '海景咖啡'
        },
        {
          time: '15:30',
          name: '獅頭山眺望燭台雙嶼與旅宿入住',
          desc: '晴時散步金山獅頭山步道遠眺海上雙礁，隨後前往第一晚山海旅宿辦理入住、卸下行李。',
          mapQuery: '金山獅頭山公園 燭台雙嶼',
          photo: 'img/jinshan.webp',
          photoCaption: '金山獅頭山遠眺燭台雙嶼'
        },
        {
          time: '18:00',
          name: '漁港現流海鮮或山城慢食晚餐',
          desc: '入住金山萬里一帶可赴龜吼漁港大啖現撈鮮魚與小卷；入住金瓜石或九份則可於旅宿品嚐「山月慢食」或漫步山城夜景。',
          mapQuery: '龜吼漁港',
          tag: '在地海味'
        }
      ]
    },
    {
      day: 2,
      date: '02.11',
      weekday: '週四',
      title: '台 2 線東北角海岸、礁溪溫泉與猿燒',
      lead: '開工平日的濱海公路格外清朗。沿台 2 線經鼻頭角、三貂角一路南下蘭陽，午後抵頭城望龜山島喝茶，入夜饗宴猿燒日本料理並沉浸美人湯。',
      photo: 'img/bitou.webp',
      photoCaption: '瑞芳鼻頭角海岸稜線',
      photoAlt: '新北瑞芳鼻頭角海岸與太平洋景色',
      staySlot: 'n2',
      stops: [
        {
          time: '10:30',
          name: '從容退房，沿台 2 線啟程',
          desc: '享完晨間早餐後南行，可順停萬里「山海芳園」看礁岩早浪，或由水湳洞直入東北角海岸。',
          mapQuery: '山海芳園景觀咖啡廳',
          transit: '萬里／瑞芳 → 鼻頭角約 15–35 分'
        },
        {
          time: '12:30',
          name: '鼻頭角、三貂角燈塔與頭城海景午茶',
          desc: '行經東北角壯闊海岬與白色燈塔，午後於頭城「九號咖啡石城館」或「滿山望海」配龜山島海色小憩。',
          transit: '鼻頭角 → 頭城約 55 分',
          mapQuery: '三貂角燈塔',
          photo: 'img/sandiaojiao.webp',
          photoCaption: '三貂角燈塔與太平洋',
          tag: '濱海公路'
        },
        {
          time: '15:30',
          name: '蘭陽水岸順遊與礁溪溫泉飯店入住',
          desc: '途經頭城烏石港與蘭陽博物館水岸稍作散步，隨後抵達溫泉飯店辦理入住，先在房內湯池或露天風呂洗去旅途微涼海風。',
          transit: '頭城 → 礁溪約 15 分',
          mapQuery: '蘭陽博物館',
          photo: 'img/lanyang.webp',
          photoCaption: '頭城蘭陽博物館水岸風光'
        },
        {
          time: '18:00',
          name: '晚餐：猿燒日本料理（宜蘭店）',
          desc: '宜蘭在地人氣日式居酒屋，推薦毛毛蟲壽司、墨魚炸花枝「黑嚕嚕」與自製炸麻糬。飯後返飯店再享夜間溫泉。',
          mapQuery: '猿燒日本料理 宜蘭市幸福路96號',
          phone: '03-932-8731',
          tag: '預約晚餐'
        }
      ]
    },
    {
      day: 3,
      date: '02.12',
      weekday: '週五',
      title: '晨湯自然醒與蘭陽鮮魚餐桌賦歸',
      lead: '沒有鬧鐘的早晨，再泡一次熱湯、慢用早餐。退房後以礁溪口碑現流鮮魚定食為旅程收尾，午後輕鬆經雪山隧道返回台北。',
      photo: 'img/jiaoxi.webp',
      photoCaption: '礁溪溫泉鄉晨景',
      photoAlt: '宜蘭礁溪溫泉與蘭陽晨景',
      staySlot: null,
      stops: [
        {
          time: '10:30',
          name: '晨間泡湯與自然醒退房',
          desc: '悠閒享用飯店早餐與最後一輪美人湯，十一點從容退房。',
          tag: '慢早晨'
        },
        {
          time: '11:45',
          name: '午餐：礁溪里海咖啡鮮魚定食',
          desc: '嚴選宜蘭海域當季現流魚獲，提供現烤鮮魚、生魚片與季節漁夫鍋；亦可視心情改選光鮮生活美食館或富美海鮮火鍋。',
          mapQuery: '里海咖啡 宜蘭礁溪',
          tag: '預約午餐'
        },
        {
          time: '13:45',
          name: '伴手禮採買，經國道五號返台北',
          desc: '順路帶上奶凍捲與三星蔥點心，趁週五下午離峰時段過雪隧返回市區。',
          transit: '礁溪 → 台北約 55–65 分'
        }
      ]
    }
  ];

  var SPOTS = [
    {
      cat: 'cafe-north',
      catLabel: '北海岸咖啡',
      area: '三芝 淺水灣',
      name: '我們在海邊',
      desc: '大片落地窗正對淺水灣，復古木質室內空間靜謐舒適，招牌重乳酪蛋糕與手沖咖啡備受喜愛。',
      parking: '淺水灣公有停車場步行 5 分',
      note: '採預約制，接待 12 歲以上貴賓',
      mapsUrl: mapsSearch('我們在海邊 三芝')
    },
    {
      cat: 'cafe-north',
      catLabel: '北海岸咖啡',
      area: '石門 老梅',
      name: '白日夢 Tea & Café',
      desc: '由老梅國小舊校舍改建，位處高地視野遼闊，課桌椅與大片海景交織出懷舊氛圍。',
      parking: '校舍腹地寬敞好停',
      note: '免預約，室內觀海視野佳',
      mapsUrl: mapsSearch('白日夢 Tea & Café 石門')
    },
    {
      cat: 'cafe-north',
      catLabel: '北海岸咖啡',
      area: '石門 草里',
      name: '拾浪咖啡',
      desc: '純白兩層獨棟海景咖啡館，一二樓皆設面海吧台窗位，採光通透舒朗。',
      parking: '門口車位或草里漁港步行 6 分',
      note: '臨海短停放空首選',
      mapsUrl: mapsSearch('拾浪咖啡 石門')
    },
    {
      cat: 'cafe-north',
      catLabel: '北海岸咖啡',
      area: '金山 中角灣',
      name: '靠北過日子',
      desc: '中角灣旁醒目湛藍老屋，結合戶外選物與海景餐飲，推薦熱鐵鍋鬆餅與特調飲品。',
      parking: '中角灣公有停車場步行即達',
      note: '出發前建議確認當週營業公告',
      mapsUrl: mapsSearch('靠北過日子 金山')
    },
    {
      cat: 'cafe-north',
      catLabel: '北海岸咖啡',
      area: '萬里 國聖埔',
      name: '山海芳園',
      desc: '舊軍營改造的秘境海岸咖啡，隔著寬幅玻璃欣賞浪花拍岸與海蝕礁岩。',
      parking: '附免費專屬停車場',
      note: '順遊東北角前早咖啡良選',
      mapsUrl: mapsSearch('山海芳園景觀咖啡廳 萬里')
    },
    {
      cat: 'cafe-yilan',
      catLabel: '宜蘭海景咖啡',
      area: '頭城 外澳',
      name: '滿山望海',
      desc: '純白度假風二層海景咖啡館，落地窗與露台將龜山島與太平洋海色完整收藏。',
      parking: '外澳周邊停車空間',
      note: '人氣高，建議事先線上預約',
      mapsUrl: mapsSearch('滿山望海 頭城')
    },
    {
      cat: 'cafe-yilan',
      catLabel: '宜蘭海景咖啡',
      area: '頭城 石城',
      name: '九號咖啡石城館',
      desc: '倚靠太平洋與鐵道秘境的懸崖咖啡館，二樓海景視野開闊迷人。',
      parking: '石城服務區停車場步行即達',
      note: '二樓景觀區採線上預約',
      mapsUrl: mapsSearch('九號咖啡石城館')
    },
    {
      cat: 'lunch',
      catLabel: '宜蘭午餐',
      area: '礁溪 玉龍路',
      name: '里海咖啡',
      desc: '宜蘭高口碑現流鮮魚定食名店，供應當日漁獲烤魚、生魚片與季節漁夫鍋。',
      parking: '門口寬敞免費停車場',
      note: '建議提前預約，近國道五號',
      mapsUrl: mapsSearch('里海咖啡 礁溪')
    },
    {
      cat: 'lunch',
      catLabel: '宜蘭午餐',
      area: '礁溪 交流道旁',
      name: '光鮮生活美食館',
      desc: '以個人精緻海鮮套餐呈現宜蘭無菜單風味，環境舒適清幽。',
      parking: '門口大型免費停車場',
      note: '近交流道，返程順路',
      mapsUrl: mapsSearch('光鮮生活美食館 礁溪')
    },
    {
      cat: 'lunch',
      catLabel: '宜蘭午餐',
      area: '頭城 烏石港',
      name: 'OA Pizza（OA Hotel 2 樓）',
      desc: '海景第一排手工現烤披薩，融合在地海鮮與義式輕食，伴隨龜山島海景用餐。',
      parking: '附設大型免費停車場',
      note: '烏石港海景餐桌',
      mapsUrl: mapsSearch('OA Pizza 烏石港')
    },
    {
      cat: 'lunch',
      catLabel: '宜蘭午餐',
      area: '宜蘭市',
      name: '富美海鮮火鍋（宜蘭店）',
      desc: '南方澳海鮮老字號跨足的質感鍋物，活海鮮拼盤澎湃鮮甜，冬日暖胃良選。',
      parking: '周邊停車便利',
      note: '雨天暖心鍋物首選',
      mapsUrl: mapsSearch('富美海鮮火鍋 宜蘭店')
    }
  ];

  var STATIC_POINTS = [
    { id: 'taipei', name: '台北出發／返程', lat: 25.0478, lng: 121.5170, kind: 'start', desc: '自駕啟程點，第三天由雪山隧道返回。' },
    { id: 'shimen', name: '石門／三芝海景咖啡區', lat: 25.2913, lng: 121.5476, kind: 'cafe', desc: '我們在海邊、白日夢 Tea & Café、拾浪咖啡。' },
    { id: 'jinshan', name: '金山中角灣／龜吼漁港', lat: 25.2286, lng: 121.6481, kind: 'sea', desc: '獅頭山燭台雙嶼、靠北過日子與龜吼現流海鮮。' },
    { id: 'bitou', name: '東北角鼻頭角／三貂角', lat: 25.1282, lng: 121.9234, kind: 'sea', desc: '台 2 線太平洋斷崖海岸與白色燈塔。' },
    { id: 'toucheng', name: '頭城外澳／滿山望海', lat: 24.8726, lng: 121.8409, kind: 'sea', desc: '眺望龜山島、九號咖啡石城館與滿山望海。' },
    { id: 'yuanshao', name: '猿燒日本料理（宜蘭店）', lat: 24.7565, lng: 121.7569, kind: 'dinner', desc: '第二晚 18:00 預約晚餐（03-932-8731）。' }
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
