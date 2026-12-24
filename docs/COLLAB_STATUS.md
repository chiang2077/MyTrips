# 交接狀態

## 現在
- 2026-12-24 水墨繪圖程式新增雪山、雪壓松兩種筆法（來自聖誕賀圖水墨版）：✅ **已合併（PR #106，2026-12-24 使用者下令）**；主導兼實作 Claude；feat/ink-snow-brushes。只動 `tools/vietnam_ink/`，沒有改到任何網頁。
- 2026-12-24 大腸王地圖頁：照片比例修正、地圖標示改用大腸王正臉、全頁噴漆質感重做：🟡 **已合併上線（PR #105，2026-12-24 使用者下令改好直接上線），待真實手機實看**；主導兼實作 Claude；fix/dazhangwang-graffiti。
- 2026-12-23 越南頁真實照片補齊、日出稻浪、拿掉滑鼠墨痕與動線動畫：🟡 **已合併上線（PR #103；稻浪字與紅日被切、按日期跳到封面、拿掉夜色的修正為 PR #104，皆 2026-12-24 使用者下令），待真實手機實看**；主導兼實作 Claude；feat/2027vietnam-photos-polish。任務書 tasks/vietnam-photos-polish.md。
- 2026-12-23 越南頁〈一點紅〉改版（首頁巨岩、三段滿版大畫、頁尾夜海、水墨路線地圖、新圖示；每日長卷試作三天）：🟡 **已合併上線（PR #102，2026-12-23 使用者下令），待真實手機實看；長卷不補齊九天（2026-12-23 使用者裁示封面維持真實照片）**；主導兼實作 Claude；feat/2027vietnam-ink-scroll。任務書 tasks/vietnam-ink-scroll.md。
- 2026-12-23 越南頁河內 27 站全部改水墨、縮圖與大圖一店一對：🟡 **已合併上線（PR #101），待真實手機實看**；主導兼實作 Claude；feat/2027vietnam-ink-all。任務書 tasks/vietnam-ink-all.md。
- 2026-12-23 越南頁河內 27 站每站自己的圖、水墨畫風重做：🟡 **已合併上線（PR #100），待真實手機實看、部分店家照片待補查**；主導兼實作 Claude；feat/2027vietnam-shop-ink。任務書 tasks/vietnam-shop-ink.md。
- 2026-12-23 越南頁設計總監視角改版（旅途中首頁、離線可看、三段滿版、九天底色、水墨旅宿插畫、七項小毛病）：🟡 **已合併上線（PR #99），待真實手機實看**；主導兼實作 Claude；feat/2027vietnam-director-pass。任務書 tasks/vietnam-director-pass.md。
- 2026-12-22 越南頁美化與補照片（自繪圖示與插畫、時間軸行程、照片放大、22 張新實景照）：**已合併上線（PR #90），待真實手機實看；住宿名稱與地圖位置修正已合併上線（PR #91）**；主導兼實作 Claude；feat/2027vietnam-visual。任務書 tasks/vietnam-visual.md。後續「文字核對＋平價老店＋飯店地址」**已合併（PR #92，2026-12-22 使用者下令）**，任務書 tasks/vietnam-text-audit.md。「圖示改彩色水墨＋店名對齊 Google」**已合併（PR #94，2026-12-22 使用者下令），待真實手機實看**，任務書 tasks/vietnam-ink-art.md。「寧平住宿重評＋河內區單頁版面＋長肜書法標誌＋即時水墨首頁」**已合併上線（PR #95，2026-12-23 使用者下令），待真實手機實看**，任務書 tasks/vietnam-singularity.md。「長肜標誌改篆刻印章落款」**已合併上線（PR #96，2026-12-23 使用者下令）；字形修正（長、肜、左行加粗）已合併上線（PR #97，2026-12-23 使用者下令）**（同一份任務書）。
- 2026-11-13 九州頁依 modern-web-guidance 準則小幅調整（512 圖示壓縮 400→83 KB、封面預覽圖寫進 HTML、進度條無障礙、換行品質、彈窗背景捲動、朗讀區）：**已合併上線（PR #80）**；主導 Claude、實作 Claude Opus 5.5 子代理（使用者指定）；feat/kyushu-web-guidance-polish。使用者下令做完即合併上線（只限這一件）。真實手機、Safari、朗讀軟體未實測。沒做、留給下一個行程頁：字級 px→rem、照片轉 WebP／AVIF。任務書 tasks/kyushu-web-guidance-polish.md。
- 2026-10-19 九州頁「颱風應變」專區（長榮 10/24 航班、安達基本型＋尊榮型保障與理賠情境）：Claude 實作並以 Playwright 393/1280px 驗收；feat/kyushu-typhoon-plan，PR #72 待使用者審核合併。航班時刻為 10/19 查詢的表定時刻，颱風期間需再確認。
- 2026-10-14 九州現場手冊（每站地圖鈕、司機卡、旅宿電話、離線＋更新機制、打包清單）：**完成**；主導 Claude、實作 agy（Grok 當時登入過期，改派；之後已補登入）；feat/kyushu-onsite-handbook。Claude 補跑驗收 38 項全過，真實手機與線上環境未實測。改版後記得跑 `py -3 tools/build_sw.py 2026fukuoka`。任務書 tasks/kyushu-onsite-handbook.md。使用者已下令做完即合併（只限這一件 PR）。
- 九州手機每日切換：已實作與驗收，使用者已授權合併 PR #29；Codex；feat/kyushu-mobile-day-picker。範圍與驗收見 tasks/mobile-day-picker.md。合併與部署狀態以 GitHub PR / Pages 為準。
- 九州懶人包影片補圖：Codex 已交圖、Claude 驗收通過；隨 feat/kyushu-film-story PR 交審。

## 可以共用的工具
- **彩色水墨繪圖程式**：`tools/vietnam_ink/`。用程式畫水墨風的圖示、插畫、長景，不需連網、沒有授權問題。其他專案要繪圖時，複製 `ink.py`（引擎）、`motifs.py`（山、水、樹、船、人等元件）與 `xieyi.py`（寫意筆法庫，有樣張 `samples.webp`）就能用；**畫出新筆法要加回 `xieyi.py`**；可直接執行的範例與注意事項在該資料夾的 `README.md`。

## 使用者偏好
- 2026-09-14：授權 Codex 自動依任務難度選擇子代理模型，主代理負責整合與驗收。
- 2026-12-23：所有旅遊網頁最下方的落款一律用「長肜旅行社」朱紅篆刻印章（夫妻姓名結合的專屬內梗）。做法見根目錄 `AGENTS.md`「頁尾落款」；字形考據寫在 `tools/vietnam_ink/agency_logo.py` 開頭，「肜」左邊是肉旁，不可用从舟的「䑣」代替。
