# 河內 27 站全部改水墨、縮圖與大圖一店一對

- status：🟡 已合併進 main 上線（PR #101）；待真實手機實看
- assignee：Claude（公司機自行動手）
- lead：Claude
- branch：feat/2027vietnam-ink-all

## 目標

使用者 2026-12-23 指出：河內的景點有些還是照片；並問店家的圖片與縮圖有沒有呼應、為什麼咖啡店的圖是一隻鳥。取代 `vietnam-shop-ink.md` 裡「6 站用照片」的做法。

## 做法

- 原本用照片的 6 站也畫成水墨：昇龍皇城、婦女博物館、火爐監獄、昇龍薑黃烤魚、Maison Marou、Trang Tien Plaza。每日行程裡的實景照不動。
- 圓形縮圖原本同類共用（漆器店配到花瓶），改成從各店自己的大圖取主角，範圍寫在 `tools/vietnam_ink/shops.py` 的 `MINI`。
- Blackbird Coffee 店名是黑鳥，改成黑鳥停在咖啡杯上。
- 只在 27 站用到的兩張照片（Maison Marou、Trang Tien Plaza）連同頁尾出處一起移除；其餘出處 31 筆不動。
- 新筆法：破墨牆、拱門、飛簷、點葉樹、蒔蘿、咖啡豆，已收進 `xieyi.py` 並補樣張。

## 驗收

- 27 站大圖與縮圖共 54 張都對得上店家代號、無缺檔；375 與 1280 寬實看；三個行程頁 `build_sw.py --check`；`node --check`。
- 手機右上角換頁按鈕不遮住主角。
- 未實測：真實手機、線上畫面（公司網路連不到 github.io）。
