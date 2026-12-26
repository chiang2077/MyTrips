# 交接歷史存檔（MyTrips）

> 本檔收錄 2026 年 10～11 月已完成或舊期項目，非開工必讀。現行狀態見 [`COLLAB_STATUS.md`](COLLAB_STATUS.md)。

---

## 2026-10～11 九州行程頁（已完成／歷史項目）

- **2026-11-13** 九州頁依 modern-web-guidance 準則小幅調整（512 圖示壓縮 400→83 KB、封面預覽圖寫進 HTML、進度條無障礙、換行品質、彈窗背景捲動、朗讀區）：**已合併上線（PR #80）**；feat/kyushu-web-guidance-polish。沒做、留給下一個行程頁：字級 px→rem、照片轉 WebP／AVIF。任務書 `tasks/kyushu-web-guidance-polish.md`。
- **2026-10-19** 九州頁「颱風應變」專區（長榮 10/24 航班、安達基本型＋尊榮型保障與理賠情境）：feat/kyushu-typhoon-plan，PR #72。
- **2026-10-14** 九州現場手冊（每站地圖鈕、司機卡、旅宿電話、離線＋更新機制、打包清單）：**完成**；feat/kyushu-onsite-handbook。改版後記得跑 `py -3 tools/build_sw.py 2026fukuoka`。任務書 `tasks/kyushu-onsite-handbook.md`。
- **九州手機每日切換**：已合併 PR #29；feat/kyushu-mobile-day-picker。範圍與驗收見 `tasks/mobile-day-picker.md`。
- **九州懶人包影片補圖**：隨 `feat/kyushu-film-story` PR 交審。

## 舊期使用者偏好（已由 2026-12-26 全域規則取代）

- 2026-09-14：授權 Codex 自動依任務難度選擇子代理模型，主代理負責整合與驗收。
