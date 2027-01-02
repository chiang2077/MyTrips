#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""2027 北海岸 × 宜蘭三日慢旅｜水墨縮圖與社群分享圖

調用 tools/vietnam_ink/ 的寫意水墨引擎（ink.py、xieyi.py、vistas.py），
以「太平洋海青 × 暖金朝陽 × 龜山島」為主軸，與越南頁（米白紙底＋黑崖＋朱紅帆）
明確區隔，色彩呼應網頁本身的海霧青與暖湯琥珀。

輸出：
  - 2027yilan/assets/icon-180.png / icon-192.png / icon-512.png（方圖主畫面／頁首圖示）
  - 2027yilan/assets/share-card.png / share-card.webp（1200×630 橫幅分享縮圖，供 LINE / Open Graph 使用）
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'tools' / 'vietnam_ink'))

import numpy as np
from PIL import Image
from xieyi import (
    Ink, PAPER, SHADE, VERMILION, LEAF, INDIGO, AZURE, JADE, GAMBOGE, OCHRE,
    crag, cliff, far_hill, hill, rocks, moss, wet, brush, line, ell, lift,
)
from vistas import strokes

SEA_DEEP = (68, 118, 132)
SEA_MIST = (108, 156, 166)
ICON_SEA_DEEP = (22, 68, 84)
ICON_SEA_TEAL = (34, 106, 122)
SKY_COOL = (132, 178, 192)
SKY_WARM = (232, 186, 126)
SUN_GOLD = (224, 142, 42)
SUN_GLOW = (242, 188, 86)
SUN_RED = (198, 58, 38)


def _rgb(g):
    return Image.fromarray((np.clip(g.rgb(PAPER, .06), 0, 1) * 255 + .5).astype(np.uint8))


def _sun_and_glow(g, cx, cy, r, sea_y):
    """太平洋一輪朱紅朝陽與海面碎光倒影（供橫幅 share-card 使用）。"""
    g.knock(ell(cx, cy, r * 1.05, r * 1.05), amt=.4)
    wet(g, ell(cx, cy, r, r), SUN_RED, .88, .18)
    # 中心微亮、邊緣微染
    wet(g, ell(cx - r * .18, cy - r * .18, r * .55, r * .55), (226, 98, 62), .36, .35, edge=0)
    # 海面紅光倒影（寬到窄幾道橫筆）
    for i, (dy, half_w, thick, alpha) in enumerate((
        (6, r * 1.25, 2.2, .42),
        (13, r * 0.92, 1.8, .32),
        (20, r * 0.62, 1.4, .22),
    )):
        y = sea_y + dy
        brush(
            g,
            f'M{cx - half_w:.1f} {y:.1f}q{half_w:.1f} {(0.5 if i % 2 == 0 else -0.4):.1f} {half_w * 2:.1f} 0',
            (thick * .45, thick, thick * .45),
            SUN_RED,
            alpha,
            .72,
            .45,
        )


def paint_square_icon(g):
    """方圖主畫面圖示（160×160）：
    與越南頁（米白紙底＋右側黑崖＋朱紅帆）徹底區隔——
    採「青藍太平洋 × 暖金晨光 × 置中龜山島 × 白浪溫泉霧」水平全景構圖。
    """
    W = g.w
    sea_y = 92
    yy = g.yy / g.k

    # 1. 上半天光：由天頂淡海青漸層暈入海平線暖金晨霧（非純白底）
    sky_top = np.clip((58 - yy) / 58, 0, 1) ** 1.15
    wet(g, sky_top, SKY_COOL, .46, 0, edge=0, var=.55)
    sky_dawn = np.clip(1 - np.abs(yy - 78) / 40, 0, 1) ** 1.25 * (yy <= sea_y + 4)
    wet(g, sky_dawn, SKY_WARM, .48, 0, edge=0, var=.50)

    # 2. 暖湯琥珀朝陽（置於龜山島龜背右上方，呼應網頁 --gold 與礁溪暖湯色調）
    sx, sy, sr = 108, 42, 18.5
    # 柔和光暈
    glow_m = g.blur(g.mask(ell(sx, sy, sr * 1.65, sr * 1.65), 1.4), 7 * g.k)
    wet(g, glow_m, SUN_GLOW, .38, 0, edge=0, var=.35)
    # 實心金陽
    g.knock(ell(sx, sy, sr * 1.03, sr * 1.03), amt=.45)
    wet(g, ell(sx, sy, sr, sr), SUN_GOLD, .96, .16, edge=.24)
    wet(g, ell(sx - sr * .16, sy - sr * .16, sr * .58, sr * .58), SUN_GLOW, .50, .25, edge=0)

    # 3. 置中主角：龜山島經典「緩長龜尾＋圓聳龜甲＋低鞍＋昂首龜頭」剪影
    guishan_top = crag([
        (10, sea_y + 1),
        (22, 87),
        (36, 80),
        (52, 65),
        (66, 56),
        (80, 62),
        (94, 76),
        (105, 77),
        (116, 66),
        (127, 68),
        (134, 78),
        (140, sea_y + 1),
    ], .045, 29, 3)
    guishan_base = [(10, sea_y + 2), (76, sea_y + 3), (140, sea_y + 2)]
    hill(
        g, guishan_top, guishan_base,
        near=0.92,
        green=(44, 110, 108),
        blue=(24, 66, 88),
        n=140,
        foot=.24,
    )
    # 島身左側受陰面再壓一層濃青墨，強化 60px 縮圖辨識度
    island_poly = list(guishan_top) + list(guishan_base)[::-1]
    island_m = g.mask(island_poly, .6)
    wet(g, island_m * np.clip((92 - g.xx / g.k) / 72, 0, 1), (18, 52, 70), .42, .4, edge=0)

    # 4. 下半太平洋：飽滿層次海霧青 → 深海墨青（佔據下方 43%，在小圖示上視覺鮮明）
    sea_mask = g.mask(f'M-4 {sea_y}H{W + 4}V{W + 4}H-4Z', .8)
    wet(g, sea_mask, ICON_SEA_TEAL, .78, 0, edge=0, var=.65)
    deep_grad = np.clip((yy - (sea_y + 8)) / (W - sea_y), 0, 1) ** 0.85 * sea_mask
    wet(g, deep_grad, ICON_SEA_DEEP, .92, 0, edge=0, var=.60)

    # 5. 海面暖金日影（先輕提白再疊琥珀金，呈碎波倒影而非硬線）
    for dy, half_w, thick, amt in (
        (9, 21, 3.2, .85),
        (17, 16, 2.7, .74),
        (26, 11, 2.2, .60),
        (35, 6.5, 1.8, .44),
    ):
        y = sea_y + dy
        d_ref = f'M{sx - half_w:.1f} {y:.1f}q{half_w:.1f} 1.3 {half_w * 2:.1f} 0'
        lift(g, d_ref, thick * 1.15, amt=min(0.88, amt * .95))
        brush(g, d_ref, (thick * .35, thick * 1.05, thick * .35), SUN_GOLD, amt, .42, .25)

    # 6. 寫意白浪與海青湧紋（錯落收尖的浪頭，避免三條等寬橫條）
    foams = (
        ('M4 108 Q26 103 52 108', 2.0, .48),
        ('M62 117 Q88 112 118 118', 2.1, .45),
        ('M12 126 Q42 119 76 127', 2.5, .58),
        ('M88 134 Q122 127 156 135', 2.7, .60),
        ('M24 144 Q62 136 104 145', 2.8, .62),
        ('M112 151 Q136 146 158 151', 2.2, .48),
    )
    for d, w, amt in foams:
        lift(g, d, w, amt=amt)
    strokes(g, (
        (6, 72, 114, 2.2, .32),
        (78, 152, 122, 2.6, .34),
        (10, 96, 134, 2.8, .38),
        (64, 154, 146, 3.0, .36),
        (18, 116, 154, 2.6, .32),
    ), (12, 38, 48))

    # 7. 海面輕霧帶：讓龜山島底座浮於薄嵐之上，兼有溫泉水氣意象
    mist_band = np.clip(1 - np.abs(yy - (sea_y + 1)) / 6.5, 0, 1) ** 1.4
    g.D = g.D * (1 - 0.36 * mist_band[..., None])


def paint_share_card(g):
    """橫幅分享縮圖（300×158 → 1200×630）：
    與新版主畫面圖示同一風格——天頂淡海青暈入暖金晨光、左中置龜山島、
    右側暖金朝陽與北海岸金山「燭台雙嶼」、下方深邃太平洋海青與錯落白浪。
    """
    W, H = g.w, g.h
    sea_y = 94
    yy = g.yy / g.k

    # 1. 上半天光：天頂淡海青漸層暈入海平線暖金晨霧
    sky_top = np.clip((58 - yy) / 58, 0, 1) ** 1.15
    wet(g, sky_top, SKY_COOL, .46, 0, edge=0, var=.52)
    sky_dawn = np.clip(1 - np.abs(yy - 78) / 42, 0, 1) ** 1.25 * (yy <= sea_y + 4)
    wet(g, sky_dawn, SKY_WARM, .48, 0, edge=0, var=.48)

    # 2. 遠岸淡藍山影（右側遠方北海岸／東北角低緩海岸線，柔化地平線）
    far_ridge = crag([
        (210, sea_y + 1), (232, 84), (254, 78), (278, 82), (304, 75), (306, sea_y + 1),
    ], .06, 37, 4)
    far_hill(g, far_ridge, sea_y + 1, 18, (86, 124, 134), .32, .80)

    # 3. 暖湯琥珀朝陽（置於龜山島右上方黃金比例點）
    sx, sy, sr = 194, 41, 17.5
    glow_m = g.blur(g.mask(ell(sx, sy, sr * 1.75, sr * 1.75), 1.4), 7 * g.k)
    wet(g, glow_m, SUN_GLOW, .38, 0, edge=0, var=.35)
    g.knock(ell(sx, sy, sr * 1.03, sr * 1.03), amt=.45)
    wet(g, ell(sx, sy, sr, sr), SUN_GOLD, .96, .16, edge=.24)
    wet(g, ell(sx - sr * .16, sy - sr * .16, sr * .58, sr * .58), SUN_GLOW, .50, .25, edge=0)

    # 4. 左中主角：龜山島經典「緩長龜尾＋圓聳龜甲＋低鞍＋昂首龜頭」剪影
    guishan_top = crag([
        (34, sea_y + 1),
        (48, 88),
        (64, 80),
        (82, 63),
        (98, 54),
        (114, 61),
        (128, 76),
        (140, 77),
        (152, 66),
        (164, 68),
        (171, 78),
        (178, sea_y + 1),
    ], .045, 29, 3)
    guishan_base = [(34, sea_y + 2), (106, sea_y + 3), (178, sea_y + 2)]
    hill(
        g, guishan_top, guishan_base,
        near=0.92,
        green=(44, 110, 108),
        blue=(24, 66, 88),
        n=170,
        foot=.24,
    )
    island_poly = list(guishan_top) + list(guishan_base)[::-1]
    island_m = g.mask(island_poly, .6)
    wet(g, island_m * np.clip((124 - g.xx / g.k) / 84, 0, 1), (18, 52, 70), .42, .4, edge=0)

    # 5. 下半太平洋：飽滿層次海霧青 → 深海墨青
    sea_mask = g.mask(f'M-6 {sea_y}H{W + 6}V{H + 6}H-6Z', .8)
    wet(g, sea_mask, ICON_SEA_TEAL, .78, 0, edge=0, var=.62)
    deep_grad = np.clip((yy - (sea_y + 8)) / (H - sea_y), 0, 1) ** 0.85 * sea_mask
    wet(g, deep_grad, ICON_SEA_DEEP, .92, 0, edge=0, var=.58)

    # 6. 右側中景：北海岸金山「燭台雙嶼」雙岩礁立於海面
    rocks(g, [
        (242, sea_y + 14, 11, 23, .90),
        (257, sea_y + 16, 9.5, 19, .95),
    ], .32)
    # 雙礁腳下白色浪花提亮
    lift(g, f'M228 {sea_y + 17}q21 2.2 44 0', 2.2, amt=.62)

    # 7. 海面暖金日影（呼應朝陽的碎波金光）
    for dy, half_w, thick, amt in (
        (9, 24, 3.2, .85),
        (17, 18, 2.7, .74),
        (26, 13, 2.2, .60),
        (35, 8, 1.8, .44),
    ):
        y = sea_y + dy
        d_ref = f'M{sx - half_w:.1f} {y:.1f}q{half_w:.1f} 1.3 {half_w * 2:.1f} 0'
        lift(g, d_ref, thick * 1.15, amt=min(0.88, amt * .95))
        brush(g, d_ref, (thick * .35, thick * 1.05, thick * .35), SUN_GOLD, amt, .42, .25)

    # 8. 寫意白浪與深青海紋（錯落收尖，營造開闊海平線節奏）
    foams = (
        ('M8 109 Q44 103 86 109', 2.1, .48),
        ('M102 117 Q138 112 174 118', 2.2, .46),
        ('M216 122 Q254 116 292 123', 2.2, .48),
        ('M18 128 Q66 121 118 129', 2.6, .58),
        ('M146 135 Q196 128 248 136', 2.7, .60),
        ('M46 145 Q102 137 158 146', 2.8, .62),
        ('M214 148 Q256 142 296 149', 2.4, .52),
    )
    for d, w, amt in foams:
        lift(g, d, w, amt=amt)
    strokes(g, (
        (10, 118, 115, 2.4, .32),
        (132, 232, 124, 2.6, .34),
        (24, 152, 136, 2.8, .38),
        (168, 290, 142, 3.0, .36),
        (56, 210, 151, 2.6, .32),
    ), (12, 38, 48))

    # 9. 海面輕霧帶：讓龜山島底座浮於晨嵐之上
    mist_band = np.clip(1 - np.abs(yy - (sea_y + 1)) / 6.5, 0, 1) ** 1.4
    g.D = g.D * (1 - 0.36 * mist_band[..., None])


def main():
    out = ROOT / '2027yilan' / 'assets'
    out.mkdir(parents=True, exist_ok=True)

    # 1. 方圖主畫面圖示（180 / 192 / 512）
    g_sq = Ink(160, 160, 6, 9)
    paint_square_icon(g_sq)
    im_sq = _rgb(g_sq)
    for px in (180, 192, 512):
        im_sq.resize((px, px), Image.LANCZOS).quantize(200, dither=Image.Dither.NONE).save(
            out / f'icon-{px}.png', optimize=True
        )
    # 另存獨立檔名供 iOS apple-touch-icon 使用，避開 Safari 對舊檔名的系統層快取
    im_sq.resize((180, 180), Image.LANCZOS).quantize(200, dither=Image.Dither.NONE).save(
        out / 'apple-touch-icon.png', optimize=True
    )
    print('Generated apple-touch-icon.png, icon-180.png, icon-192.png, icon-512.png')

    # 2. 橫幅社群分享縮圖（1200×630）
    g_og = Ink(300, 158, 5, 19)
    paint_share_card(g_og)
    im_og = _rgb(g_og).resize((1200, 630), Image.LANCZOS)
    im_og.save(out / 'share-card.png', optimize=True)
    im_og.save(out / 'share-card.webp', 'WEBP', quality=86, method=6)
    print('Generated share-card.png & share-card.webp (1200x630)')


if __name__ == '__main__':
    main()
