# 越南頁圖示改成彩色水墨、店名對齊 Google

- status：🟡 已合併進 main（PR #94，2026-12-22 使用者下令「做好就合併」）；待真實手機實看
- assignee：Claude（公司機自行動手）
- lead：Claude
- branch：feat/2027vietnam-ink-art

## 目標（使用者 2026-12-22）

1. 自繪圖示全部改成彩色水墨畫風格，精細度大幅提高。
2. 每間飯店、餐廳的名字都要能在 Google 找到對應店家。
3. 水墨程式寫進交接文件，其他專案要繪圖時可以調用。

## 改了什麼

- **圖**：26 個小圖、7 張旅宿插畫、4 條章節長景全部重畫，放在 `2027vietnam/art/`；`art.js` 改成只負責放圖，對外用法不變。
- **繪圖程式**：`tools/vietnam_ink/`，用法、其他專案怎麼調用都寫在該資料夾的 `README.md`。
- **樣式**：選取中的深色按鈕，圖示墊淺色圓底；地圖底圖樣式改成只套用在底圖（原本會把圖釘上的圖示撐大）。
- **地圖連結**：行程與店家卡一律用「店名＋地址」查詢；四個中文名景點另帶 Google 上的英文名（`mapName`）。
- **餐廳**：Day 1 晚餐由 l'Artisan（Google 歸類為高級餐廳）改成 Tam Coc Délices；青雲粉捲、李國師河粉的營業時間依 Google 更新。

## Google 地圖核對（2026-12-22 逐家搜尋）

- 頁面上的飯店、餐廳、咖啡、選物店、SPA 與主要景點都找得到對應店家。
- 餐廳有讀到地址與營業狀態：Chả Cá Thăng Long、Đắc Kim、Đông Thịnh、Xôi Yến、Phở 10、Thanh Vân、Luk Lak、Hồng Hạnh 3、Tam Coc Délices、Phở Gà Nguyệt。
- 飯店、咖啡、選物店、SPA 只確認有對應店家，沒有逐家核對營業時間。
- Tam Coc Chic Villa & Resort 在 Google 仍用舊名，副標是 Lalita Tam Coc Resort & Spa；頁面用的是同集團另一間 Lalita Boutique。

## 驗收（2026-12-22）

- 已實測：1280、768、375 三種寬度無橫向溢出、無破圖；九天全部展開共 129 個圖示正常；住宿挑選視窗、深色選取狀態、地圖圖釘；三個 js 檔語法檢查；照 README 的範例在專案外成功畫出一張圖。
- 未實測：真實手機、線上環境、列印；Tam Coc Délices 的價位沒有查到菜單。
