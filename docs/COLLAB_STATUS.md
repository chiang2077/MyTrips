# 交接狀態

## 現在
- 2026-12-22 越南頁美化與補照片（自繪圖示與插畫、時間軸行程、照片放大、22 張新實景照）：**已合併上線（PR #90），待真實手機實看；住宿名稱與地圖位置修正已合併上線（PR #91）**；主導兼實作 Claude；feat/2027vietnam-visual。任務書 tasks/vietnam-visual.md。後續「文字核對＋平價老店＋飯店地址」**已合併（PR #92，2026-12-22 使用者下令）**，任務書 tasks/vietnam-text-audit.md。「圖示改彩色水墨＋店名對齊 Google」**已合併（PR #94，2026-12-22 使用者下令），待真實手機實看**，任務書 tasks/vietnam-ink-art.md。「寧平住宿重評＋河內區一屏版面＋長肜書法標誌＋即時水墨首屏」**已合併上線（PR #95，2026-12-23 使用者下令），待真實手機實看**，任務書 tasks/vietnam-singularity.md。「長肜標誌改篆刻印章落款」**已合併上線（PR #96，2026-12-23 使用者下令）；字形修正（長、肜、左行加粗）已合併上線（PR #97，2026-12-23 使用者下令）**（同一份任務書）。
- 2026-11-13 九州頁依 modern-web-guidance 準則小幅調整（512 圖示壓縮 400→83 KB、封面預覽圖寫進 HTML、進度條無障礙、換行品質、彈窗背景捲動、朗讀區）：**已合併上線（PR #80）**；主導 Claude、實作 Claude Opus 5.5 子代理（使用者指定）；feat/kyushu-web-guidance-polish。使用者下令做完即合併上線（只限這一件）。真實手機、Safari、朗讀軟體未實測。沒做、留給下一個行程頁：字級 px→rem、照片轉 WebP／AVIF。任務書 tasks/kyushu-web-guidance-polish.md。
- 2026-10-19 九州頁「颱風應變」專區（長榮 10/24 航班、安達基本型＋尊榮型保障與理賠情境）：Claude 實作並以 Playwright 393/1280px 驗收；feat/kyushu-typhoon-plan，PR #72 待使用者審核合併。航班時刻為 10/19 查詢的表定時刻，颱風期間需再確認。
- 2026-10-14 九州現場手冊（每站地圖鈕、司機卡、旅宿電話、離線＋更新機制、打包清單）：**完成**；主導 Claude、實作 agy（Grok 當時登入過期，改派；之後已補登入）；feat/kyushu-onsite-handbook。Claude 補跑驗收 38 項全過，真實手機與線上環境未實測。改版後記得跑 `py -3 tools/build_sw.py 2026fukuoka`。任務書 tasks/kyushu-onsite-handbook.md。使用者已下令做完即合併（只限這一件 PR）。
- 九州手機每日切換：已實作與驗收，使用者已授權合併 PR #29；Codex；feat/kyushu-mobile-day-picker。範圍與驗收見 tasks/mobile-day-picker.md。合併與部署狀態以 GitHub PR / Pages 為準。
- 九州懶人包影片補圖：Codex 已交圖、Claude 驗收通過；隨 feat/kyushu-film-story PR 交審。

## 可以共用的工具
- **彩色水墨繪圖程式**：`tools/vietnam_ink/`。用程式畫水墨風的圖示、插畫、長景，不需連網、沒有授權問題。其他專案要繪圖時，複製 `ink.py`（引擎）與 `motifs.py`（山、水、樹、船、人等元件）就能用；可直接執行的範例與注意事項在該資料夾的 `README.md`。

## 使用者偏好
- 2026-09-14：授權 Codex 自動依任務難度選擇子代理模型，主代理負責整合與驗收。
- 2026-12-22：所有旅遊專案的網頁最下方都要標註「長肜旅行社」（夫妻姓名結合的專屬內梗）。標誌是一方朱紅印章 `2027vietnam/assets/agency-seal.webp`，深色、淺色底都能放，由 `tools/vietnam_ink/agency_logo.py` 產生。使用者 2026-12-23 看過大字書法版後表示不好看，指定用印章落款、字用篆刻（小篆），**不要改回書法大字或現代字形**。「肜」左邊是肉旁，**不可用从舟的「䑣」代替，兩字有別**（使用者 2026-12-23 指正），依據寫在程式開頭。
