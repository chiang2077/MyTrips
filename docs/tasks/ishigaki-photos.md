# 石垣島頁：補真實照片

- 來源：使用者 2026-12-13「加入真實照片，你由網路抓取，我單純私人使用不商用，所以看到好照片直接使用」
- 為什麼還沒做：當時的雲端工作階段連不到 commons.wikimedia.org／upload.wikimedia.org。
  已另建個人環境「MyTrips」（允許上述網域），**請在該環境開新工作階段執行本任務**。
- 樣式已備妥（`2027ishigaki/style.css` 的 `.hero-photo`、`.day-photo`），只需放檔案與 HTML。

## 要放的照片（六張）

| 檔名 | 位置 | 想要的畫面 | 搜尋關鍵字 |
|---|---|---|---|
| `images/hero.webp` | 封面右欄（手機在標題上方） | 川平灣，晴天、看得到水色層次 | Kabira Bay |
| `images/d1.webp` | 2/9 標題下 | 石垣市公設市場或尤格雷那商店街 | Ishigaki public market／Euglena Mall |
| `images/d2.webp` | 2/10 標題下 | 由布島水牛車過淺灘 | Yubu island water buffalo |
| `images/d3.webp` | 2/11 標題下 | 玉取崎展望台或川平灣玻璃底船 | Tamatorizaki |
| `images/d4.webp` | 2/12 標題下 | 真榮里海灘（洲際前）或夕陽 | Maezato beach Ishigaki |
| `images/d5.webp` | 2/13 標題下 | 新石垣機場或清晨海景 | New Ishigaki Airport |

- 先找 Wikimedia Commons；找不到滿意的，可用官方觀光照片（八重山觀光、石垣市觀光交流協會）。
- 輸出：封面 1200px 寬、每日 960px 寬，WebP 品質約 78，單張 ≤150 KB。

## HTML

封面：把 `<figure class="minsa-card">…</figure>` 換成

```html
<figure class="hero-photo">
  <div class="frame">
    <img src="images/hero.webp" width="1200" height="1500" alt="（描述畫面）" fetchpriority="high">
    <div class="minsa-weave" aria-hidden="true"><span class="m5"></span><span class="m4"></span><span class="m5"></span></div>
  </div>
  <figcaption>川平灣。左下角是八重山米沙織（ミンサー織）的五格、四格紋樣，意思是「永遠在一起」，這份行程用它標出每一天。</figcaption>
</figure>
```

每日：放在各 `<header class="day-head">` 的第一個子元素

```html
<figure class="day-photo"><img src="images/d1.webp" width="960" height="600" alt="（描述畫面）" loading="lazy"><figcaption>（地點名）</figcaption></figure>
```

頁尾：加 `<details class="credits"><summary>照片來源</summary><p>逐張：作品名連到 Commons 檔案頁、作者、授權</p></details>`，格式比照 `2026fukuoka/index.html`。

## 驗收

- 390px、1366px 截圖：封面照片不擠壓標題，每日照片比例一致、無版面跳動。
- 每張 alt 描述實際畫面；頁尾逐張列出來源。
