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
    Ink, PAPER, SHADE, VERMILION, LEAF,
    crag, cliff, far_hill, rocks, moss, wet, brush, line, ell,
)
from vistas import strokes

SEA_DEEP = (68, 118, 132)
SEA_MIST = (108, 156, 166)
SUN_RED = (198, 58, 38)


def _rgb(g):
    return Image.fromarray((np.clip(g.rgb(PAPER, .06), 0, 1) * 255 + .5).astype(np.uint8))


def _sun_and_glow(g, cx, cy, r, sea_y):
    """太平洋一輪朱紅朝陽與海面碎光倒影。"""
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
    """方圖（160×160）：右側北海岸岬角巨岩、左側遠望龜山島、一輪朱紅朝陽與青墨海浪。"""
    W = g.w
    sea_y = 112

    # 遠景：太平洋淡青海面底色（由岸線向下暈開）
    sea_mask = g.mask(f'M-4 {sea_y}H{W + 4}V{W + 4}H-4Z', 1.2)
    wet(g, sea_mask, SEA_MIST, .18, 0, edge=0)

    # 左側遠山：龜山島經典「龜首高、龜背緩」輪廓
    guishan = crag([
        (12, sea_y + 2),
        (20, 102),
        (30, 91),
        (42, 87),
        (54, 93),
        (64, 99),
        (74, 94),
        (82, 103),
        (88, sea_y + 2),
    ], .07, 11, 4)
    far_hill(g, guishan, sea_y + 2, 24, (78, 108, 116), .46, .75)

    # 太平洋朱紅朝陽（視覺焦點一點紅）
    _sun_and_glow(g, 48, 52, 14.5, sea_y)

    # 右側近景：北海岸／東北角斷裂岩岸岬角（潑墨垂紋＋崖上小叢）
    edge = crag([
        (114, -8),
        (109, 16),
        (98, 28),
        (102, 50),
        (88, 66),
        (94, 88),
        (92, 112),
        (100, 126),
    ], .11, 17)
    cliff(
        g, edge, 130, 5, 1.05, 24,
        [(W + 10, 132), (W + 10, -8)],
        [
            ('M126 -8 L118 36 106 72', (6, 10, 3), .48),
            ('M146 -8 L138 56 128 106', (8, 14, 4), .42),
        ],
    )
    moss(g, 98, 28, 8, 74)
    moss(g, 89, 65, 5, 92)

    # 青墨海浪與礁岸水紋
    strokes(g, (
        (10, 86, 122, 2.2, .24),
        (64, 152, 128, 3.0, .28),
        (18, 104, 140, 2.0, .18),
        (78, 148, 148, 2.4, .16),
    ), SEA_DEEP)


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
