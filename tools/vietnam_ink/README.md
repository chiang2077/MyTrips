# 彩色水墨繪圖程式

用程式畫出彩色水墨風的插畫，輸出透明背景的 WebP。不用 AI 生圖，不用連網，沒有授權問題；同一份程式每次畫出來都一樣。

第一次用在 `2027vietnam/`，其他專案要繪圖時可以直接調用。

## 檔案

| 檔案 | 內容 |
|---|---|
| `ink.py` | 繪圖引擎：顏料疊色、毛筆線、點苔、留白、燈火。**跟越南無關，任何題材都能用** |
| `motifs.py` | 現成元件：石山、水面、椰子樹、灌木、斗笠人、舢舨、屋瓦、窗、地面、太陽 |
| `icons.py` | 26 個小圖（64×64 畫布） |
| `scenes.py` | 7 張旅宿插畫（320×180 畫布）與 4 條章節長景（1440 寬） |
| `brush.py` | 大字毛筆：每筆由上百根筆毛拖出來，有提按、側鋒、飛白、濺墨。要寫書法字用這個 |
| `agency_logo.py` | 長肜旅行社標誌（深底、淺底、字、印章四個檔），並印出筆順路徑給 `art.js` 的 `SIGN` |
| `seal-glyphs.svg` | 印章裡「旅行社」三個字的外框，`agency_logo.py` 會讀 |
| `photo_ink.py` | 把實景照改繪成青綠水墨版，另外算遠近圖，給首屏即時水墨用。照片授權要允許改作 |
| `blot.py` | 墨漬遮罩，給照片現身與換日動畫用 |
| `build.py` | 一次重畫越南頁的圖，輸出到 `2027vietnam/art/` |

需要 Python、numpy、Pillow。

## 重畫越南頁

```
python tools/vietnam_ink/build.py            # 全部，約 40 秒
python tools/vietnam_ink/build.py pho night  # 只畫指定的
python tools/vietnam_ink/build.py icon       # 整類：icon／scene／band
```

重畫後要把 `2027vietnam/art.js` 的 `V` 與 `index.html` 的版號一起換掉，否則看過的人會繼續看到舊圖。

## 給其他專案用

把 `ink.py` 和 `motifs.py` 複製到該專案的 `tools/` 底下（或用路徑指到這裡），照這個寫：

```python
import sys
sys.path.insert(0, 'tools/vietnam_ink')          # 放這兩個檔的資料夾
from ink import Ink, ell, INK, VERMILION, LEAF
from motifs import karst, water, sampan

g = Ink(200, 120, 5, seed=7)                     # 畫布寬、高、放大倍率、亂數種子
g.wash(ell(160, 24, 9), VERMILION, .8)           # 渲染：形狀、顏色、濃度
karst(g, 60, 92, 70, 66)                         # 石山：中心 x、底部 y、寬、高
water(g, 0, 200, 90, 118)                        # 水面：x 起迄、y 起迄
sampan(g, 130, 100, 1.2)                         # 舢舨：x、y、大小
g.ink('M20 110q40-6 80 0t80 0', 1.2, INK)        # 毛筆線：SVG 路徑、筆寬、顏色
g.dabs([(30, 100), (36, 102)], (1, 2), LEAF)     # 點苔：位置、大小範圍、顏色
g.save('out.webp', (800, 480))                   # 透明底；第三個參數給 RGB 就變成有底色
```

- 形狀一律寫 SVG 路徑字串，`ell`、`box` 是橢圓與方框的捷徑。
- 先畫遠的、再畫近的。近物要蓋住遠物時，先用 `g.knock(形狀)` 留白，再上色。
- 夜景、燈火用 `g.glow(形狀, 顏色, 強度, 暈開)`。光暈離畫布邊緣要留空間，不然會被切平。
- 整組縮放、旋轉用 `with g.at(x, y, s=大小, rot=角度):`。
- 輸出尺寸用顯示尺寸的 2～4 倍，並實際縮到顯示大小看過；筆畫太細會糊掉。
- 放在深色底上的圖示要墊一塊淺色圓底，墨線才看得見（做法見 `2027vietnam/styles.css` 的「深色選取狀態」）。
