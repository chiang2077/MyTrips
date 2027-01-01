#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""2027 北海岸 × 宜蘭三日慢旅｜水墨縮圖與社群分享圖

調用 tools/vietnam_ink/ 的寫意水墨引擎（ink.py、xieyi.py、vistas.py），
以「北台灣海岸風情」為題：北海岸斷裂岩岸岬角、海中雙岩礁、遠方龜山島山影，
配上一輪太平洋朱紅朝陽與水波倒影。

輸出：
  - 2027yilan/assets/icon-180.png / icon-192.png / icon-512.png（方圖主畫面／頁首圖示）
  - 2027yilan/assets/share-card.png（1200×630 橫幅分享縮圖，供 LINE / Open Graph 使用）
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
    """橫幅分享縮圖（300×158 → 1200×630）：左遠龜山島、中北海岸雙岩礁、右東北角岬角與紅日海光。"""
    W, H = g.w, g.h
    sea_y = 104

    # 天空極淡暖霧、海面青碧水色漸層
    sea_mask = g.mask(f'M-6 {sea_y}H{W + 6}V{H + 6}H-6Z', 1.4)
    wet(g, sea_mask, SEA_MIST, .22, 0, edge=0)
    near_band = g.mask(f'M-6 {sea_y + 18}H{W + 6}V{H + 6}H-6Z', 2.0)
    wet(g, near_band, SEA_DEEP, .14, 0, edge=0)

    # 遠景右後：淡墨遠岸山脈
    far_ridge = crag([
        (150, sea_y + 2), (172, 90), (196, 82), (222, 86), (244, 78), (270, 88), (304, sea_y + 2)
    ], .08, 31, 4)
    far_hill(g, far_ridge, sea_y + 2, 22, (104, 126, 130), .28, .8)

    # 左側主角一：龜山島漂浮海霧之上
    guishan = crag([
        (26, sea_y + 1),
        (36, 94),
        (50, 81),
        (66, 75),
        (82, 82),
        (96, 90),
        (110, 84),
        (122, 95),
        (132, sea_y + 1),
    ], .07, 23, 4)
    far_hill(g, guishan, sea_y + 1, 20, (66, 96, 106), .52, .72)

    # 一輪朱紅朝陽（落在龜山島右上方黃金比例點）
    _sun_and_glow(g, 118, 46, 13.5, sea_y)

    # 中景：北海岸金山「燭台雙嶼」意象小雙岩礁立於海中
    rocks(g, [
        (166, sea_y + 15, 11, 24, .88),
        (180, sea_y + 17, 9.5, 20, .94),
    ], .35)
    # 雙礁腳下白色與青墨浪花線
    brush(g, f'M154 {sea_y + 17}q19 2.2 38 0', (.5, 1.5, .5), SEA_DEEP, .52, .75, .4)

    # 右側前景：東北角／北海岸斷裂岩岸岬角（氣勢壓住畫面右側）
    edge = crag([
        (252, -8),
        (246, 18),
        (234, 34),
        (238, 56),
        (224, 74),
        (230, 96),
        (222, 118),
        (232, 136),
    ], .12, 41)
    cliff(
        g, edge, 142, 6, 1.05, 26,
        [(W + 10, 144), (W + 10, -8)],
        [
            ('M264 -8 L254 44 242 86', (6, 10, 3), .48),
            ('M286 -8 L278 62 268 114', (8, 14, 4), .42),
        ],
    )
    moss(g, 234, 34, 9, 78)
    moss(g, 224, 74, 7, 86)

    # 左下角低礁與橫向太平洋海浪水紋（讓畫面重心沉穩、留白乾淨）
    rocks(g, [
        (12, H + 4, 36, 22, .76),
        (36, H + 6, 24, 15, .62),
    ], .25)
    strokes(g, (
        (22, 128, 114, 2.2, .22),
        (134, 224, 120, 2.6, .26),
        (48, 170, 130, 2.4, .22),
        (178, 286, 136, 3.0, .28),
        (68, 210, 144, 2.0, .16),
    ), SEA_DEEP)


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
    print('Generated icon-180.png, icon-192.png, icon-512.png')

    # 2. 橫幅社群分享縮圖（1200×630）
    g_og = Ink(300, 158, 5, 19)
    paint_share_card(g_og)
    im_og = _rgb(g_og).resize((1200, 630), Image.LANCZOS)
    im_og.save(out / 'share-card.png', optimize=True)
    im_og.save(out / 'share-card.webp', 'WEBP', quality=86, method=6)
    print('Generated share-card.png & share-card.webp (1200x630)')


if __name__ == '__main__':
    main()
