/* ==========================================================================
   2027 沖繩冬日慢旅 — 互動行程地圖＆即時預算腳本
   ========================================================================== */

(() => {
  'use strict';

  const DAY_COLORS = {
    1: '#0f4c5c',
    2: '#1b7a78',
    3: '#8a5a36',
    4: '#b83227',
    5: '#383f45',
  };

  /* 5 天完整不開車行程資料（一律中文為主＋必要原文括弧標註，範圍僅用 en-dash） */
  const TRIP_DAYS = [
    {
      day: 1,
      ordinal: '01_',
      dateLabel: '02.09 二｜台灣春節補假',
      title: '抵達那霸・西海岸慢步入夜',
      summary: '午後飛抵那霸後以專車直奔恩納・名護交界的部瀨名岬，當晚在飯店主餐廳從容享用晚餐與溫水泳池。',
      image: 'images/day1.jpg',
      imageAlt: '沖繩西海岸度假飯店黃昏露台海景餐廳',
      stops: [
        {
          id: '1-1',
          code: '1·1',
          time: '14:45–17:10',
          category: '班機抵達',
          title: '那霸機場（Naha Airport）入境',
          lat: 26.1958,
          lng: 127.6458,
          desc: '搭乘泰越捷航空 VZ568 桃園起飛、17:10 降落那霸國際線航廈；預估領取行李與通過海關約需 40–50 分鐘（17:50–18:00 出關）。',
          alert: '接駁提醒：沖繩機場接駁巴士（OAS）末班車 17:00 發車趕不上；預約專車接機最穩妥。',
          gmaps: 'https://maps.google.com/?q=26.1958,127.6458',
          transitToNext: {
            mode: '預約專車接機直達飯店',
            duration: '約 65–70 分',
            cost: '約 ¥13,000／車',
            note: '下機免拖行李等車！省錢備案：利木津巴士 CD 區 75 便（18:00 發車、20:03 到布森納，¥2,100／人，需無延誤且搶 50 分內趕上）；或搭山原急行巴士 19 便（18:40 發車，¥1,550 至許田再轉計程車 10 分鐘約 ¥2,000）。',
          },
        },
        {
          id: '1-2',
          code: '1·2',
          time: '19:05–19:25',
          category: '度假村入住',
          title: '布森納露台度假飯店（The Busena Terrace）',
          lat: 26.5446,
          lng: 127.9301,
          desc: '與海麗客蘭尼同為沖繩西海岸傳奇旗艦，坐擁獨立海岬半島；距離美麗海水族館僅 35–40 分車程，先辦妥入住與放行李。',
          alert: null,
          gmaps: 'https://maps.google.com/?q=26.5446,127.9301',
          transitToNext: null,
        },
        {
          id: '1-3',
          code: '1·3',
          time: '19:30–21:30',
          category: '館內晚餐',
          title: '飯店四選一海景晚餐・室內溫水泳池',
          lat: 26.5448,
          lng: 127.9305,
          desc: '週二（2/9）館內 4 間主餐廳皆營業至 22:00：首推提前預訂鐵板燒 龍潭（Ryutan）或和食 真南風（Mahae），亦可選自助餐 La Tida 或廣東料理 琉華菜苑；餐後可至全年開放的室內溫水泳池放鬆。',
          alert: '訂位建議：2 月日本職棒春訓期間房客多，鐵板燒 龍潭（Ryutan）與和食 真南風（Mahae）建議出發前先請飯店或透過官網訂位 19:30 席次。',
          gmaps: 'https://maps.google.com/?q=26.5448,127.9305',
          transitToNext: null,
        },
      ],
    },
    {
      day: 2,
      ordinal: '02_',
      dateLabel: '02.10 三｜日本平日',
      title: '美麗海水族館整日・本部半島漫遊',
      summary: '刻意選在日本國定假日前一天（週三平日）造訪美麗海水族館與備瀨福木林道，避開人潮並從容串聯本部半島美食。',
      image: 'images/day2.jpg',
      imageAlt: '沖繩美麗海水族館黑潮之海巨大觀景窗與鯨鯊',
      stops: [
        {
          id: '2-1',
          code: '2·1',
          time: '08:30–08:40',
          category: '早餐出發',
          title: '布森納露台海景早餐後出發',
          lat: 26.5446,
          lng: 127.9301,
          desc: '在 La Tida 或和食 真南風享用豐盛早餐後，由飯店門口直接搭預約計程車或全日包車北上本部町。',
          alert: null,
          gmaps: 'https://maps.google.com/?q=26.5446,127.9301',
          transitToNext: {
            mode: '預約計程車直達（或 8 小時包車）',
            duration: '約 40 分',
            cost: '單程約 ¥6,000（包車全日約 ¥34,000）',
            note: '經許田交流道北上本部沿海風景極佳，兩段定點計程車總價約 ¥13,500，預算比包車更省一半；想一次順遊今歸仁城跡則推薦 8 小時包車。',
          },
        },
        {
          id: '2-2',
          code: '2·2',
          time: '09:15–12:00',
          category: '整日核心',
          title: '沖繩美麗海水族館（Churaumi Aquarium）',
          lat: 26.6943,
          lng: 127.8779,
          desc: '上午時段搶先走入珊瑚礁旅途與巨型「黑潮之海」觀景窗，靜賞鯨鯊與鬼蝠魟群游；館方至 2027 年 3 月底前皆無休館日（門票 ¥2,180／人）。',
          alert: null,
          gmaps: 'https://maps.google.com/?q=26.6943,127.8779',
          transitToNext: {
            mode: '計程車前往本部町用餐',
            duration: '約 5–8 分',
            cost: '約 ¥800–1,000',
            note: '出口排班計程車充足，或由包車司機接應前往餐廳。',
          },
        },
        {
          id: '2-3',
          code: '2·3',
          time: '12:15–13:30',
          category: '在地午餐',
          title: '本部町午餐三選一',
          lat: 26.6788,
          lng: 127.8825,
          desc: '推薦手打麵名店 山原蕎麥麵（やんばるそば）、鮮魚定食 海人料理 海邦丸，或坐擁半山海景的古民家披薩 花人逢（かじんほう）。',
          alert: '公休提醒：百年老店 岸本食堂（きしもと食堂）每週三固定公休，2/10 造訪請改選上述三間名店！',
          gmaps: 'https://maps.google.com/?q=26.6788,127.8825',
          transitToNext: {
            mode: '計程車回海洋博公園免費區',
            duration: '約 5 分',
            cost: '約 ¥800',
            note: '回到海豚劇場與翡翠海灘所在之免費園區區域。',
          },
        },
        {
          id: '2-4',
          code: '2·4',
          time: '13:45–15:15',
          category: '海洋園區',
          title: '海豚劇場（オキちゃん劇場）＆海龜・海牛館',
          lat: 26.6961,
          lng: 127.8768,
          desc: '不需重複買門票即可暢遊海豚劇場下午場表演（通常為 13:00／15:00）、近距離觀察綠蠵龜與海牛，並沿著翡翠海灘漫步。',
          alert: null,
          gmaps: 'https://maps.google.com/?q=26.6961,127.8768',
          transitToNext: {
            mode: '步行或計程車北移',
            duration: '約 5–10 分',
            cost: '約 ¥0–600',
            note: '緊鄰海洋博公園北端出口，體力充足可直接步行前往。',
          },
        },
        {
          id: '2-5',
          code: '2·5',
          time: '15:30–16:45',
          category: '聚落散策',
          title: '備瀨福木林道（Bise Fukugi Tree Road）',
          lat: 26.7042,
          lng: 127.8789,
          desc: '穿梭三百年防風福木綠蔭古道與珊瑚礁海岸小徑。若當週為八重岳・今歸仁早櫻尾聲且採包車模式，可於 16:45 後順遊車程 12 分的 今歸仁城跡 賞 2 月寒緋櫻。',
          alert: null,
          gmaps: 'https://maps.google.com/?q=26.7042,127.8789',
          transitToNext: {
            mode: '請飯店或叫車軟體代叫計程車返程',
            duration: '約 40 分',
            cost: '約 ¥6,000',
            note: '沿國道 58 號海景公路返回部瀨名岬休息整裝。',
          },
        },
        {
          id: '2-6',
          code: '2·6',
          time: '18:30–20:30',
          category: '主題晚餐',
          title: '館內法餐 范努安（Fanuan）或名護阿古豬鍋物',
          lat: 26.5446,
          lng: 127.9301,
          desc: '週三恰好遇上布森納法式海景餐廳 范努安（Fanuan）營業日（僅週三四六日開席）；若想換換口味，亦可搭計程車 10 分至名護品嚐阿古豬涮涮鍋 豚匠 碧。',
          alert: null,
          gmaps: 'https://maps.google.com/?q=26.5446,127.9301',
          transitToNext: null,
        },
      ],
    },
    {
      day: 3,
      ordinal: '03_',
      dateLabel: '02.11 四｜日本建國紀念日',
      title: '飯店慢活上午・西海岸雙選半日遊',
      summary: '日本國定假日上午不移動塞車，留給度假村海景與步行可達的海中公園；下午視喜好選擇包車跑海岬夕陽，或出海賞 2 月限定座頭鯨。',
      image: 'images/day3.jpg',
      imageAlt: '沖繩萬座毛石灰岩斷崖與冬季清澈珊瑚礁海色',
      stops: [
        {
          id: '3-1',
          code: '3·1',
          time: '09:00–12:00',
          category: '步行體驗',
          title: '布森納慢活早晨＆部瀨名海中公園',
          lat: 26.5459,
          lng: 127.9261,
          desc: '上午徹底享受飯店室內溫水泳池與白沙灘散步，從飯店步行即達部瀨名海中展望塔（水深 5 公尺 360 度觀賞熱帶魚）與鯨魚玻璃底船（聯票 ¥2,100／人）。',
          alert: null,
          gmaps: 'https://maps.google.com/?q=26.5459,127.9261',
          transitToNext: {
            mode: '預約半日包車 4.5 小時（或賞鯨團飯店接送）',
            duration: '約 15–20 分',
            cost: '包車約 ¥22,000（賞鯨團含接送約 ¥5,500／人）',
            note: '方案 A 走西海岸包車經典線；方案 B 可改訂 2 月盛季限定「座頭鯨半日賞鯨團」，專車直接至飯店大廳接駁。',
          },
        },
        {
          id: '3-2',
          code: '3·2',
          time: '13:30–14:30',
          category: '地質奇景',
          title: '萬座毛（Cape Manzamo）',
          lat: 26.5049,
          lng: 127.8501,
          desc: '漫步象鼻海蝕琉球石灰岩斷崖與全景棧道，冬季海象乾淨透藍，拍照線條感絕佳。',
          alert: null,
          gmaps: 'https://maps.google.com/?q=26.5049,127.8501',
          transitToNext: {
            mode: '包車沿西海岸南下',
            duration: '約 30 分',
            cost: '含於半日包車方案內',
            note: '沿恩納・讀谷海景公路前往殘波岬。',
          },
        },
        {
          id: '3-3',
          code: '3·3',
          time: '15:00–17:30',
          category: '燈塔夕陽',
          title: '殘波岬燈塔（Cape Zanpa）＆北谷美國村夕陽',
          lat: 26.3164,
          lng: 127.7574,
          desc: '眺望 30 公尺高白色燈塔與陡峭礁岸後，續往北谷美國村海濱步道挑間咖啡館小憩，欣賞冬季西海岸落日餘暉。',
          alert: null,
          gmaps: 'https://maps.google.com/?q=26.3164,127.7574',
          transitToNext: {
            mode: '包車返回飯店',
            duration: '約 45 分',
            cost: '含於半日包車方案內',
            note: '日落前後沿沖繩自動車道返回部瀨名岬。',
          },
        },
        {
          id: '3-4',
          code: '3·4',
          time: '18:15–20:30',
          category: '黃昏儀式',
          title: '布森納夕陽薩克斯風與最後度假夜',
          lat: 26.5446,
          lng: 127.9301,
          desc: '傍晚在布森納池畔聆聽經典黃昏薩克斯風現場演奏，並享用前 3 晚最愜意的飯店晚餐。',
          alert: '泳池提醒：布森納戶外泳池預定於 2/12（退房日）起至 2/16 進行例行清洗，前 3 晚入住與全年室內溫水泳池皆完全不受影響。',
          gmaps: 'https://maps.google.com/?q=26.5446,127.9301',
          transitToNext: null,
        },
      ],
    },
    {
      day: 4,
      ordinal: '04_',
      dateLabel: '02.12 五｜日本平日',
      title: '首里城正殿重啟朝聖・那霸半日購物',
      summary: '退房南下那霸市區並寄放行李於新開幕的那霸西南大飯店，午後走進剛修復重啟的首里城正殿，並展開免稅店與國際通半日採買。',
      image: 'images/day4.jpg',
      imageAlt: '修復落成後的朱紅色首里城正殿外觀',
      stops: [
        {
          id: '4-1',
          code: '4·1',
          time: '09:45–10:00',
          category: '退房南下',
          title: '布森納露台退房出發',
          lat: 26.5446,
          lng: 127.9301,
          desc: '退房時現場以日幣支付沖繩縣 2% 住宿稅，接著搭乘專車直奔那霸市中心飯店（亦可搭巴士省預算）。',
          alert: null,
          gmaps: 'https://maps.google.com/?q=26.5446,127.9301',
          transitToNext: {
            mode: '預約專車直達那霸西南（或 OAS 巴士／利木津）',
            duration: '專車約 65 分（巴士約 110 分）',
            cost: '專車約 ¥13,000／車（OAS 巴士 ¥1,800／人）',
            note: '省錢備案：OAS 6 便 09:58 由喜璃癒志海灘前發車，11:48 到旭橋那霸巴士總站（¥1,800／人）；或利木津巴士約 10:45 自布森納發車。',
          },
        },
        {
          id: '4-2',
          code: '4·2',
          time: '11:00–11:45',
          category: '市區寄放',
          title: '那霸西南大飯店（Southwest Grand Hotel）寄放行李＆午餐',
          lat: 26.2145,
          lng: 127.6829,
          desc: '捨棄超過 10 年未全面整修的那霸凱悅，改選 2023 年 6 月新開幕的那霸西南大飯店。先寄放行李，步行赴國際通周邊享用午餐：推薦 沖繩麵 EIBUN 或 JUMBO STEAK HAN’S。',
          alert: null,
          gmaps: 'https://maps.google.com/?q=26.2145,127.6829',
          transitToNext: {
            mode: '沖繩都市單軌電車（縣廳前站 → 首里站）',
            duration: '約 15 分＋步行 15 分',
            cost: '¥300／人（或直接搭計程車約 15 分 ¥1,400 至守禮門）',
            note: '推薦多加利用計程車直達守禮門可省去上坡路程。',
          },
        },
        {
          id: '4-3',
          code: '4·3',
          time: '12:30–14:30',
          category: '歷史名城',
          title: '首里城公園・正殿重啟參觀（Shuri Castle）',
          lat: 26.2170,
          lng: 127.7195,
          desc: '首里城正殿已於 2026 年 11 月 23 日重建重啟！2027 年 2 月份場次已自 2026 年 12 月 1 日 13:00 起於 Webket 開放線上預約，建議預訂 12:30 或 13:00 場次（成人門票 ¥1,000）。',
          alert: '入殿提醒：進入全新木造正殿須脫鞋並自行裝袋攜帶，務必自備輕便環保鞋袋或塑膠袋，並先完成 Webket 時段預約。',
          gmaps: 'https://maps.google.com/?q=26.2170,127.7195',
          transitToNext: {
            mode: '沖繩都市單軌電車（首里站 → 歌町站）',
            duration: '約 10 分',
            cost: '¥250／人',
            note: '出歌町站即直結免稅購物區，不需搬運行李。',
          },
        },
        {
          id: '4-4',
          code: '4·4',
          time: '15:00–18:30',
          category: '半日購物',
          title: '沖繩 DFS 免稅店（T Galleria）＆國際通採買',
          lat: 26.2244,
          lng: 127.6947,
          desc: '前半段逛歌町 沖繩 DFS 免稅店（T Galleria）與鄰近的 那霸 Main Place 百貨；後半段搭單軌返國際通、平和通商店街與驚安殿堂，一次採齊精品免稅品、雪鹽甜點與藥妝伴手禮。',
          alert: null,
          gmaps: 'https://maps.google.com/?q=26.2244,127.6947',
          transitToNext: {
            mode: '步行返回飯店放置戰利品',
            duration: '約 5 分',
            cost: '¥0',
            note: '飯店距離國際通主街僅步行 1 分鐘。',
          },
        },
        {
          id: '4-5',
          code: '4·5',
          time: '19:00–22:00',
          category: '都會度假',
          title: '入住那霸西南・頂樓溫水泳池＆國際通晚餐',
          lat: 26.2145,
          lng: 127.6829,
          desc: '辦理入住後步行吃琉球三線料理 波照間（波照間 国際通り店）或石垣牛燒肉，回飯店再到頂樓體驗全年開放的溫水無邊際泳池、熱水按摩池與芬蘭桑拿。',
          alert: null,
          gmaps: 'https://maps.google.com/?q=26.2145,127.6829',
          transitToNext: null,
        },
      ],
    },
    {
      day: 5,
      ordinal: '05_',
      dateLabel: '02.13 六｜最終日',
      title: '悠閒早餐・最後購物與海風露台返台',
      summary: '睡飽享用口碑早餐後退房，午後串聯機場旁的 Outlet 購物與瀨長島海景白色露台，傍晚從容搭機返台。',
      image: 'images/day5.jpg',
      imageAlt: '沖繩瀨長島海風露台白色階梯建築與藍海景觀',
      stops: [
        {
          id: '5-1',
          code: '5·1',
          time: '09:00–10:30',
          category: '退房整裝',
          title: '那霸西南大飯店豐盛早餐與退房',
          lat: 26.2145,
          lng: 127.6829,
          desc: '享受不趕時間的早晨，11:00 前退房；可將行李帶往機場國內線寄物櫃，或直接隨身搭計程車跑最後兩個順路點。',
          alert: null,
          gmaps: 'https://maps.google.com/?q=26.2145,127.6829',
          transitToNext: {
            mode: '計程車南下豐見城（或 95 號直達公車）',
            duration: '約 20 分',
            cost: '約 ¥2,300（公車 ¥260／人）',
            note: '帶著行李箱直接搭計程車最輕鬆，20 分鐘即達。',
          },
        },
        {
          id: '5-2',
          code: '5·2',
          time: '11:00–13:30',
          category: '最終血拼',
          title: '沖繩 Outlet Mall Ashibinaa 加碼採購',
          lat: 26.1592,
          lng: 127.6562,
          desc: '集結逾百間日系與國際品牌，現場亦有投幣式大型行李寄物櫃。備選替代路線：改往海景商城 SAN-A 浦添西海岸 PARCO CITY，或上午先去 第一牧志公設市場＋與儀公園 賞 2 月早開寒緋櫻。',
          alert: null,
          gmaps: 'https://maps.google.com/?q=26.1592,127.6562',
          transitToNext: {
            mode: '計程車往瀨長島',
            duration: '約 10 分',
            cost: '約 ¥1,200',
            note: '跨過跨海堤道即抵達空港南側白色海島平台。',
          },
        },
        {
          id: '5-3',
          code: '5·3',
          time: '13:45–15:15',
          category: '海景下午茶',
          title: '瀨長島 海風露台（Umikaji Terrace）',
          lat: 26.1763,
          lng: 127.6401,
          desc: '沿著白色地中海風露台喝海景咖啡、遠眺那霸機場跑道飛機起降；想吃人氣美食 幸福鬆餅（幸せのパンケーキ）建議出發前兩週線上搶先預約。',
          alert: null,
          gmaps: 'https://maps.google.com/?q=26.1763,127.6401',
          transitToNext: {
            mode: '計程車直達那霸機場國際線航廈',
            duration: '約 15 分',
            cost: '約 ¥1,800',
            note: '距離機場極近，完全不必擔心塞車誤機。',
          },
        },
        {
          id: '5-4',
          code: '5·4',
          time: '15:40–18:50',
          category: '返程飛抵',
          title: '那霸機場報到・泰越捷 VZ569 返抵桃園',
          lat: 26.1958,
          lng: 127.6458,
          desc: '15:40（起飛前 2.5 小時）完成報到與託運，可在國內線連通區最後補買豬肉蛋飯糰與黑糖菓子；18:10 起飛，18:50（台灣時間）平安返抵桃園。',
          alert: null,
          gmaps: 'https://maps.google.com/?q=26.1958,127.6458',
          transitToNext: null,
        },
      ],
    },
  ];

  /* 計算機選項與固定項目 */
  const BUDGET_CONFIG = {
    resorts: {
      busena: {
        name: '布森納露台度假飯店（推薦首選）',
        nightlyNtd: 7131,
        nights: 3,
        approxRoomJpyPerNight: 34000,
        note: 'Klook 含稅費 3 晚約 NT$21,393；室內溫水泳池＋4 廳開至 22:00',
      },
      oriental: {
        name: '沖繩東方飯店（2024 翻新＋送券）',
        nightlyNtd: 5618,
        nights: 3,
        approxRoomJpyPerNight: 26800,
        note: 'Klook 含稅費 3 晚約 NT$16,854；不開車搭巴士入住加贈館內券 ¥4,000／2 人',
      },
      alamahaina: {
        name: '阿拉瑪哈伊納（近水族館 5 分）',
        nightlyNtd: 6054,
        nights: 3,
        approxRoomJpyPerNight: 28900,
        note: 'Vio / Booking 3 晚約 NT$18,162；18:40 山原急行巴士直達門口',
      },
    },
    baggage: {
      carryon: {
        name: '僅 7kg 手提隨身（裸票）',
        totalNtd: 20510,
        note: '泰越捷 VZ568/VZ569 2/9–2/13 實查 NT$10,255／人 × 2（含稅無託運）',
      },
      share1: {
        name: '兩人共用 1 件 20kg 託運（最省）',
        totalNtd: 23797,
        note: '2 人裸票 NT$20,510 ＋ 單件 20kg 往返加購 NT$3,287 ＝ 約 NT$11,899／人',
      },
      both20: {
        name: '兩人各含 20kg 託運（OTA 套票）',
        totalNtd: 26568,
        note: 'Trip.com 20kg 組合實查 NT$13,284／人 × 2，採買餘裕最大',
      },
    },
    transit: {
      comfort: {
        name: '從容專車＋半日包車（不開車首選）',
        totalNtd: 14500,
        note: '機場去回專車 ¥26,000 ＋ Day 2 計程車 ¥14,000 ＋ Day 3 半日包車 ¥22,000 ＋ 市區單軌＆計程車 ¥7,000',
      },
      value: {
        name: '高 CP 機場巴士＋計程車備案',
        totalNtd: 7600,
        note: '利木津／山原急行／OAS 巴士接駁 ＋ 本部定點計程車 ＋ 那霸單軌與機場短程計程車',
      },
    },
    fixed: {
      nahaHotelNtd: 8288,         // 那霸西南大飯店 2/12 1 晚（Klook 實查）
      nahaRoomJpyPerNight: 39500, // 對應住宿稅試算基準（約 ¥39,500／室）
      diningNtd: 21000,           // 2 人 5 天餐飲（含布森納館內晚餐 2 晚＋那霸海鮮／燒肉）
      ticketsNtd: 1900,           // 美麗海 ¥2,180×2 ＋ 首里城 ¥1,000×2 ＋ 海中公園 ¥1,050×2
    },
  };

  /* 狀態變數 */
  const state = {
    activeDay: 'all',
    selectedStopId: '1-1',
    activeTransitKey: null, // `${fromId}->${toId}`
    isFullscreen: false,
    isMobileMapOpen: false,
    usingSvgFallback: false,
  };

  /* Leaflet 參考物件 */
  let map = null;
  let markersById = {};
  let dayPolylines = {};
  let activeTransitLine = null;
  let activeTransitBadge = null;

  /* 查詢快取工具 */
  const allStops = [];
  const stopMap = {};
  TRIP_DAYS.forEach((d) => {
    d.stops.forEach((s) => {
      const entry = { ...s, day: d.day, dayColor: DAY_COLORS[d.day] };
      allStops.push(entry);
      stopMap[s.id] = entry;
    });
  });

  function formatTwd(val) {
    return 'NT$' + Math.round(val).toLocaleString('en-US');
  }

  /* ==========================================================================
     1. 渲染左側時間軸＆交通連接列
     ========================================================================== */
  function renderTimeline() {
    const container = document.getElementById('timeline-container');
    if (!container) return;

    const visibleDays =
      state.activeDay === 'all'
        ? TRIP_DAYS
        : TRIP_DAYS.filter((d) => String(d.day) === String(state.activeDay));

    container.innerHTML = '';

    visibleDays.forEach((dayObj) => {
      const dayEl = document.createElement('article');
      dayEl.className = 'day-block';
      dayEl.dataset.day = String(dayObj.day);

      const banner = document.createElement('div');
      banner.className = 'day-banner';
      banner.innerHTML = `
        <div class="day-banner-text">
          <div>
            <div class="day-banner-top">
              <span class="day-ordinal" style="color:${DAY_COLORS[dayObj.day]}">${dayObj.ordinal}</span>
              <span class="day-date-badge">${dayObj.dateLabel}</span>
            </div>
            <h3 class="day-title">${dayObj.title}</h3>
          </div>
          <p class="day-summary">${dayObj.summary}</p>
        </div>
        <div class="day-banner-photo">
          <img src="${dayObj.image}" alt="${dayObj.imageAlt}" loading="lazy">
        </div>
      `;
      dayEl.appendChild(banner);

      const listEl = document.createElement('div');
      listEl.className = 'stops-list';

      dayObj.stops.forEach((stop, idx) => {
        const card = document.createElement('div');
        card.className = 'stop-card' + (state.selectedStopId === stop.id ? ' is-selected' : '');
        card.id = `stop-card-${stop.id}`;
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `定位地圖至 ${stop.code} ${stop.title}`);

        const alertHtml = stop.alert
          ? `<div class="stop-alert">${stop.alert}</div>`
          : '';

        card.innerHTML = `
          <div class="stop-head">
            <div class="stop-head-left">
              <span class="stop-pin-badge" style="background-color:${DAY_COLORS[dayObj.day]}">${stop.code}</span>
              <span class="stop-time">${stop.time}</span>
            </div>
            <span class="stop-category">${stop.category}</span>
          </div>
          <h4 class="stop-title">${stop.title}</h4>
          <p class="stop-desc">${stop.desc}</p>
          ${alertHtml}
          <div class="stop-actions">
            <a class="text-link" href="${stop.gmaps}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">開啟 Google 地圖 →</a>
            <span class="text-link" data-focus-stop="${stop.id}">在地圖顯示位置</span>
          </div>
        `;

        card.addEventListener('click', () => selectStop(stop.id, { scrollCard: false, openPopup: true }));
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            selectStop(stop.id, { scrollCard: false, openPopup: true });
          }
        });

        listEl.appendChild(card);

        /* 若此點位有往下一點的交通連接資料，插入可點擊交通連接列 */
        const nextStop = dayObj.stops[idx + 1];
        if (stop.transitToNext && nextStop) {
          const tKey = `${stop.id}->${nextStop.id}`;
          const tBtn = document.createElement('button');
          tBtn.type = 'button';
          tBtn.className =
            'transit-connector' + (state.activeTransitKey === tKey ? ' is-active' : '');
          tBtn.dataset.transitKey = tKey;
          tBtn.title = stop.transitToNext.note;
          tBtn.innerHTML = `
            <span class="transit-main">
              <span class="transit-arrow">↓</span>
              <span><strong>${stop.transitToNext.mode}</strong> · ${stop.transitToNext.duration}</span>
            </span>
            <span class="transit-cost">${stop.transitToNext.cost}</span>
          `;
          tBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleTransitHighlight(stop, nextStop, tKey);
          });
          listEl.appendChild(tBtn);
        }
      });

      dayEl.appendChild(listEl);
      container.appendChild(dayEl);
    });
  }

  /* ==========================================================================
     2. 日期篩選分頁
     ========================================================================== */
  function initDayTabs() {
    const tabs = document.querySelectorAll('.day-tab');
    const liveStatus = document.getElementById('day-status-live');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const chosen = tab.dataset.day;
        state.activeDay = chosen;
        state.activeTransitKey = null;

        tabs.forEach((t) => {
          const active = t.dataset.day === chosen;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        if (liveStatus) {
          if (chosen === 'all') {
            liveStatus.textContent = '目前顯示：全部 5 天行程（2/9–2/13，共 22 個停靠點）';
          } else {
            const dObj = TRIP_DAYS.find((d) => String(d.day) === chosen);
            liveStatus.textContent = dObj
              ? `目前顯示：Day ${dObj.day}（${dObj.dateLabel}）— ${dObj.title}`
              : '';
          }
        }

        if (chosen !== 'all') {
          const dObj = TRIP_DAYS.find((d) => String(d.day) === chosen);
          if (dObj && dObj.stops[0]) {
            state.selectedStopId = dObj.stops[0].id;
          }
        }

        renderTimeline();
        syncMapDayFilter();
      });
    });
  }

  /* ==========================================================================
     3. 互動地圖引擎（Leaflet + CartoDB Positron ＋ 自動 SVG 建築地圖備援）
     ========================================================================== */
  function initMap() {
    const mapContainer = document.getElementById('okinawa-map');
    if (!mapContainer) return;

    if (typeof window.L === 'undefined') {
      switchToSvgFallback();
      return;
    }

    try {
      map = L.map(mapContainer, {
        zoomControl: true,
        scrollWheelZoom: true,
      }).setView([26.44, 127.79], 10);

      let tilesLoaded = 0;
      let tileErrors = 0;
      let fallbackTimer = null;

      const tileLayer = L.tileLayer(
        'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
        {
          attribution: '&copy; OpenStreetMap contributors',
          maxZoom: 19,
        }
      );

      tileLayer.on('tileload', () => {
        tilesLoaded += 1;
        if (fallbackTimer) {
          clearTimeout(fallbackTimer);
          fallbackTimer = null;
        }
      });

      tileLayer.on('tileerror', () => {
        tileErrors += 1;
        if (tilesLoaded === 0 && tileErrors >= 4 && !state.usingSvgFallback) {
          switchToSvgFallback();
        }
      });

      fallbackTimer = setTimeout(() => {
        if (tilesLoaded === 0 && tileErrors > 0 && !state.usingSvgFallback) {
          switchToSvgFallback();
        }
      }, 4500);

      tileLayer.addTo(map);
      renderLeafletLayers();
    } catch (_err) {
      switchToSvgFallback();
    }
  }

  function renderLeafletLayers() {
    if (!map) return;

    TRIP_DAYS.forEach((dayObj) => {
      const coords = dayObj.stops.map((s) => [s.lat, s.lng]);
      const line = L.polyline(coords, {
        color: DAY_COLORS[dayObj.day],
        weight: 3,
        opacity: 0.78,
        dashArray: dayObj.day % 2 === 0 ? null : '6, 6',
      }).addTo(map);
      dayPolylines[dayObj.day] = line;

      dayObj.stops.forEach((stop) => {
        const icon = createPinIcon(stop.code, DAY_COLORS[dayObj.day], stop.id === state.selectedStopId, false);
        const marker = L.marker([stop.lat, stop.lng], { icon }).addTo(map);

        const popupHtml = `
          <div class="map-popup">
            <div class="map-popup-meta">DAY ${dayObj.day} · ${stop.code} · ${stop.time}</div>
            <div class="map-popup-title">${stop.title}</div>
            <p class="map-popup-desc">${stop.desc}</p>
            <a class="text-link" href="${stop.gmaps}" target="_blank" rel="noopener noreferrer">開啟 Google 地圖 →</a>
          </div>
        `;
        marker.bindPopup(popupHtml, {
          maxWidth: 265,
          autoPan: true,
          autoPanPaddingTopLeft: L.point(20, 96),
          autoPanPaddingBottomRight: L.point(20, 24),
        });
        marker.on('click', () => {
          selectStop(stop.id, { scrollCard: true, openPopup: false });
        });
        markersById[stop.id] = marker;
      });
    });

    syncMapDayFilter();
  }

  function createPinIcon(code, color, isActive, isDimmed) {
    const cls = ['map-pin', isActive ? 'is-active' : '', isDimmed ? 'is-dimmed' : '']
      .filter(Boolean)
      .join(' ');
    return L.divIcon({
      className: 'custom-pin-icon',
      html: `<div class="${cls}" style="background-color:${color}">${code}</div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 16],
      popupAnchor: [0, -14],
    });
  }

  function syncMapDayFilter() {
    if (state.usingSvgFallback) {
      renderSvgMapContents();
      return;
    }
    if (!map) return;

    clearActiveTransitOverlay();

    const boundsCoords = [];
    TRIP_DAYS.forEach((dayObj) => {
      const showDay =
        state.activeDay === 'all' || String(dayObj.day) === String(state.activeDay);
      const poly = dayPolylines[dayObj.day];
      if (poly) {
        poly.setStyle({
          opacity: showDay ? 0.85 : 0.14,
          weight: showDay ? 3.5 : 1.5,
        });
      }

      dayObj.stops.forEach((stop) => {
        const marker = markersById[stop.id];
        if (!marker) return;
        const isActive = stop.id === state.selectedStopId;
        marker.setIcon(
          createPinIcon(stop.code, DAY_COLORS[dayObj.day], isActive, !showDay)
        );
        marker.setZIndexOffset(isActive ? 800 : showDay ? 200 : 0);
        if (showDay) {
          boundsCoords.push([stop.lat, stop.lng]);
        }
      });
    });

    if (boundsCoords.length > 0) {
      map.fitBounds(L.latLngBounds(boundsCoords), { padding: [36, 36], maxZoom: 13 });
    }
  }

  function selectStop(stopId, options = { scrollCard: false, openPopup: true }) {
    const stop = stopMap[stopId];
    if (!stop) return;

    state.selectedStopId = stopId;
    state.activeTransitKey = null;

    document.querySelectorAll('.stop-card').forEach((el) => {
      el.classList.toggle('is-selected', el.id === `stop-card-${stopId}`);
    });
    document.querySelectorAll('.transit-connector').forEach((el) => {
      el.classList.remove('is-active');
    });

    if (options.scrollCard) {
      const card = document.getElementById(`stop-card-${stopId}`);
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }

    if (state.usingSvgFallback) {
      renderSvgMapContents();
      return;
    }

    if (!map) return;
    clearActiveTransitOverlay();

    allStops.forEach((s) => {
      const marker = markersById[s.id];
      if (!marker) return;
      const inDayFilter =
        state.activeDay === 'all' || String(s.day) === String(state.activeDay);
      const dimmed = state.activeDay === 'all' ? s.day !== stop.day : !inDayFilter;
      marker.setIcon(createPinIcon(s.code, s.dayColor, s.id === stopId, dimmed));
      marker.setZIndexOffset(s.id === stopId ? 900 : dimmed ? 0 : 300);
    });

    TRIP_DAYS.forEach((d) => {
      const poly = dayPolylines[d.day];
      if (!poly) return;
      const focused = state.activeDay === 'all' ? d.day === stop.day : String(d.day) === String(state.activeDay);
      poly.setStyle({
        opacity: focused ? 0.9 : 0.16,
        weight: focused ? 4 : 1.5,
      });
    });

    const targetMarker = markersById[stopId];
    if (targetMarker) {
      const targetZoom = Math.max(map.getZoom(), 12);
      map.setView([stop.lat, stop.lng], targetZoom, { animate: false });
      if (options.openPopup) {
        targetMarker.openPopup();
      }
    }
  }

  function clearActiveTransitOverlay() {
    if (!map) return;
    if (activeTransitLine) {
      map.removeLayer(activeTransitLine);
      activeTransitLine = null;
    }
    if (activeTransitBadge) {
      map.removeLayer(activeTransitBadge);
      activeTransitBadge = null;
    }
  }

  function toggleTransitHighlight(fromStop, toStop, tKey) {
    if (state.activeTransitKey === tKey) {
      state.activeTransitKey = null;
      document.querySelectorAll('.transit-connector').forEach((el) => el.classList.remove('is-active'));
      if (state.usingSvgFallback) {
        renderSvgMapContents();
      } else {
        clearActiveTransitOverlay();
      }
      return;
    }

    state.activeTransitKey = tKey;
    document.querySelectorAll('.transit-connector').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.transitKey === tKey);
    });

    const labelText = `${fromStop.transitToNext.mode} · ${fromStop.transitToNext.duration} · ${fromStop.transitToNext.cost}`;

    if (state.usingSvgFallback) {
      renderSvgMapContents(fromStop, toStop, labelText);
      return;
    }

    if (!map) return;
    clearActiveTransitOverlay();

    const p1 = [fromStop.lat, fromStop.lng];
    const p2 = [toStop.lat, toStop.lng];

    activeTransitLine = L.polyline([p1, p2], {
      color: '#e3251b',
      weight: 5,
      opacity: 0.95,
    }).addTo(map);

    const mid = [(fromStop.lat + toStop.lat) / 2, (fromStop.lng + toStop.lng) / 2];
    activeTransitBadge = L.marker(mid, {
      interactive: false,
      icon: L.divIcon({
        className: 'transit-mid-badge',
        html: `<div class="transit-mid-pill">${labelText}</div>`,
        iconSize: [240, 26],
        iconAnchor: [120, 13],
      }),
    }).addTo(map);

    map.fitBounds(L.latLngBounds([p1, p2]), { padding: [54, 54], maxZoom: 13 });
  }

  /* 離線或底圖載入失敗時的建築風沖繩 SVG 備援互動地圖 */
  function switchToSvgFallback() {
    if (state.usingSvgFallback) return;
    state.usingSvgFallback = true;
    if (map) {
      try {
        map.remove();
      } catch (_e) {
        // ignore
      }
      map = null;
    }
    renderSvgMapContents();
  }

  function projectLatLng(lat, lng) {
    // 沖繩本島互動範圍：lat [26.12, 26.74], lng [127.60, 128.05]
    const minLat = 26.12;
    const maxLat = 26.74;
    const minLng = 127.58;
    const maxLng = 128.06;
    const x = 60 + ((lng - minLng) / (maxLng - minLng)) * 480;
    const y = 660 - ((lat - minLat) / (maxLat - minLat)) * 600;
    return { x, y };
  }

  function renderSvgMapContents(hopFrom = null, hopTo = null, hopLabel = '') {
    const mapContainer = document.getElementById('okinawa-map');
    if (!mapContainer) return;

    const selected = stopMap[state.selectedStopId] || allStops[0];

    // 簡化沖繩中北部與那霸輪廓座標
    const coastCoords = [
      [26.14, 127.65], [26.18, 127.64], [26.21, 127.67], [26.27, 127.72],
      [26.32, 127.75], [26.43, 127.71], [26.44, 127.76], [26.50, 127.84],
      [26.54, 127.92], [26.60, 127.96], [26.68, 127.88], [26.71, 127.88],
      [26.72, 127.95], [26.69, 128.02], [26.62, 128.04], [26.52, 127.99],
      [26.41, 127.92], [26.31, 127.87], [26.21, 127.77], [26.14, 127.74],
    ];
    const coastPath = coastCoords
      .map((c, idx) => {
        const pt = projectLatLng(c[0], c[1]);
        return `${idx === 0 ? 'M' : 'L'}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
      })
      .join(' ') + ' Z';

    const dayPathsHtml = TRIP_DAYS.map((d) => {
      const visible = state.activeDay === 'all' || String(d.day) === String(state.activeDay);
      const pts = d.stops.map((s) => projectLatLng(s.lat, s.lng));
      const dStr = pts
        .map((p, idx) => `${idx === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
        .join(' ');
      return `<path d="${dStr}" fill="none" stroke="${DAY_COLORS[d.day]}" stroke-width="${visible ? 2.5 : 1}" stroke-opacity="${visible ? 0.85 : 0.16}" stroke-dasharray="${d.day % 2 === 0 ? '' : '5,4'}" />`;
    }).join('');

    let hopSvg = '';
    if (hopFrom && hopTo) {
      const p1 = projectLatLng(hopFrom.lat, hopFrom.lng);
      const p2 = projectLatLng(hopTo.lat, hopTo.lng);
      const mx = (p1.x + p2.x) / 2;
      const my = (p1.y + p2.y) / 2;
      hopSvg = `
        <line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}" stroke="#e3251b" stroke-width="4" />
        <rect x="${Math.max(10, mx - 115).toFixed(1)}" y="${(my - 14).toFixed(1)}" width="230" height="24" rx="12" fill="#e3251b" stroke="#ffffff" stroke-width="1.5" />
        <text x="${Math.max(125, mx).toFixed(1)}" y="${(my + 2).toFixed(1)}" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="600">${hopLabel.slice(0, 34)}</text>
      `;
    }

    const pinsHtml = allStops
      .map((s) => {
        const pt = projectLatLng(s.lat, s.lng);
        const visible = state.activeDay === 'all' || String(s.day) === String(state.activeDay);
        const isActive = s.id === state.selectedStopId;
        const r = isActive ? 14 : 11;
        return `
          <g class="svg-pin" data-stop-id="${s.id}" style="cursor:pointer;opacity:${visible ? 1 : 0.25}">
            <circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="${r}" fill="${s.dayColor}" stroke="${isActive ? '#000000' : '#ffffff'}" stroke-width="${isActive ? 2.5 : 1.5}" />
            <text x="${pt.x.toFixed(1)}" y="${(pt.y + 3.5).toFixed(1)}" text-anchor="middle" fill="#ffffff" font-size="9" font-weight="700">${s.code}</text>
          </g>
        `;
      })
      .join('');

    mapContainer.innerHTML = `
      <div class="svg-map-fallback">
        <svg viewBox="0 0 600 700" role="img" aria-label="沖繩本島互動建築線條地圖">
          <rect width="600" height="700" fill="#f0f2f2" />
          <path d="${coastPath}" fill="#ffffff" stroke="#b8bebd" stroke-width="1.5" />
          <text x="120" y="95" fill="#68717a" font-size="11" font-weight="600" letter-spacing="2">本部半島・美麗海區</text>
          <text x="360" y="295" fill="#68717a" font-size="11" font-weight="600" letter-spacing="2">名護・部瀨名岬</text>
          <text x="125" y="575" fill="#68717a" font-size="11" font-weight="600" letter-spacing="2">那霸・首里・空港區</text>
          ${dayPathsHtml}
          ${hopSvg}
          ${pinsHtml}
        </svg>
        <div style="padding:0.75rem 1rem;background:#fff;border-top:1px solid #000;font-size:0.82rem;">
          <strong>Day ${selected.day} · ${selected.code} ${selected.title}</strong>
          <div style="color:#4e5862;margin-top:0.2rem;">${selected.time} ｜ <a class="text-link" href="${selected.gmaps}" target="_blank" rel="noopener noreferrer">開啟 Google 地圖 →</a></div>
        </div>
      </div>
    `;

    mapContainer.querySelectorAll('.svg-pin').forEach((g) => {
      g.addEventListener('click', () => {
        selectStop(g.dataset.stopId, { scrollCard: true, openPopup: false });
      });
    });
  }

  /* ==========================================================================
     4. 全螢幕地圖切換＆手機懸浮按鈕
     ========================================================================== */
  function initMapModalControls() {
    const mapCol = document.getElementById('map-column');
    const toggleBtn = document.getElementById('map-fullscreen-btn');
    const mobileFab = document.getElementById('mobile-map-fab');

    if (!mapCol) return;

    function syncBodyLock() {
      const locked = state.isFullscreen || state.isMobileMapOpen;
      document.body.style.overflow = locked ? 'hidden' : '';
      if (toggleBtn) {
        toggleBtn.textContent = locked ? '✕ 關閉全螢幕地圖' : '展開全螢幕地圖 →';
      }
    }

    function refreshMapSize() {
      const runRefit = () => {
        if (map) {
          map.invalidateSize({ animate: false });
          syncMapDayFilter();
        }
      };
      requestAnimationFrame(runRefit);
      setTimeout(runRefit, 260);
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        if (window.innerWidth < 1024) {
          state.isMobileMapOpen = false;
          mapCol.classList.remove('is-mobile-open');
        } else {
          state.isFullscreen = !state.isFullscreen;
          mapCol.classList.toggle('is-fullscreen', state.isFullscreen);
        }
        syncBodyLock();
        refreshMapSize();
      });
    }

    if (mobileFab) {
      mobileFab.addEventListener('click', () => {
        state.isMobileMapOpen = true;
        mapCol.classList.add('is-mobile-open');
        syncBodyLock();
        refreshMapSize();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && (state.isFullscreen || state.isMobileMapOpen)) {
        state.isFullscreen = false;
        state.isMobileMapOpen = false;
        mapCol.classList.remove('is-fullscreen', 'is-mobile-open');
        syncBodyLock();
        refreshMapSize();
      }
    });
  }

  /* ==========================================================================
     5. 互動預算試算引擎（含 2027/2/1 沖繩縣 2% 住宿稅現場試算）
     ========================================================================== */
  function initBudgetCalculator() {
    const selected = {
      resort: 'busena',
      baggage: 'share1',
      transit: 'comfort',
    };

    function recalculate() {
      const resort = BUDGET_CONFIG.resorts[selected.resort];
      const baggage = BUDGET_CONFIG.baggage[selected.baggage];
      const transit = BUDGET_CONFIG.transit[selected.transit];
      const fixed = BUDGET_CONFIG.fixed;

      const resortTotalNtd = resort.nightlyNtd * resort.nights;
      const flightsNtd = baggage.totalNtd;
      const nahaNtd = fixed.nahaHotelNtd;
      const transitNtd = transit.totalNtd;
      const diningNtd = fixed.diningNtd;
      const ticketsNtd = fixed.ticketsNtd;

      const grandTotalNtd =
        flightsNtd + resortTotalNtd + nahaNtd + transitNtd + diningNtd + ticketsNtd;
      const perPersonNtd = Math.round(grandTotalNtd / 2);

      // 2027/2/1 起開徵沖繩縣 2% 住宿稅：依每人每晚房價 × 2% 計算，每人每晚上限 ¥2,000
      const resortTaxPerPersonPerNight = Math.min(
        2000,
        Math.round((resort.approxRoomJpyPerNight / 2) * 0.02)
      );
      const nahaTaxPerPersonPerNight = Math.min(
        2000,
        Math.round((fixed.nahaRoomJpyPerNight / 2) * 0.02)
      );
      const totalTaxJpy =
        resortTaxPerPersonPerNight * 2 * resort.nights +
        nahaTaxPerPersonPerNight * 2 * 1;
      const totalTaxNtdApprox = Math.round(totalTaxJpy * 0.21);

      const elTotal = document.getElementById('budget-total-twd');
      const elPer = document.getElementById('budget-per-person-twd');
      const elTax = document.getElementById('budget-tax-jpy');
      const elBreakdown = document.getElementById('budget-breakdown-list');

      if (elTotal) elTotal.textContent = formatTwd(grandTotalNtd);
      if (elPer) elPer.textContent = formatTwd(perPersonNtd);
      if (elTax) {
        elTax.innerHTML = `4 晚雙人住宿稅現地預估約 <strong>¥${totalTaxJpy.toLocaleString('en-US')}</strong>（約 ${formatTwd(totalTaxNtdApprox)}，於各飯店退房／入住時另付日幣；2027/2/1 起開徵，每人每晚房價 2%、上限 ¥2,000）`;
      }

      if (elBreakdown) {
        const rows = [
          { label: `機票來回（${baggage.name}）`, val: flightsNtd },
          { label: `北部度假村 3 晚（${resort.name}）`, val: resortTotalNtd },
          { label: '第 4 晚：那霸西南大飯店 1 晚', val: nahaNtd },
          { label: `不開車交通（${transit.name}）`, val: transitNtd },
          { label: '5 日餐飲估列（含館內餐廳 2 晚＋那霸美食）', val: diningNtd },
          { label: '景點門票（美麗海＋首里城正殿＋海中公園）', val: ticketsNtd },
        ];

        elBreakdown.innerHTML = rows
          .map((r) => {
            const pct = Math.round((r.val / grandTotalNtd) * 100);
            return `
              <div class="breakdown-row">
                <div class="breakdown-head">
                  <span>${r.label}</span>
                  <strong>${formatTwd(r.val)}（${pct}%）</strong>
                </div>
                <div class="breakdown-bar-track">
                  <div class="breakdown-bar-fill" style="width:${pct}%"></div>
                </div>
              </div>
            `;
          })
          .join('');
      }
    }

    document.querySelectorAll('.choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const group = btn.dataset.group;
        const value = btn.dataset.value;
        if (!group || !value) return;

        selected[group] = value;

        document
          .querySelectorAll(`.choice-btn[data-group="${group}"]`)
          .forEach((b) => {
            const active = b.dataset.value === value;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', active ? 'true' : 'false');
          });

        recalculate();
      });
    });

    recalculate();
  }

  /* 啟動初始化 */
  document.addEventListener('DOMContentLoaded', () => {
    renderTimeline();
    initDayTabs();
    initMap();
    initMapModalControls();
    initBudgetCalculator();
  });
})();
