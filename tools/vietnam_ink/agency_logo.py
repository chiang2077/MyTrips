"""長肜旅行社書法標誌。python tools/vietnam_ink/agency_logo.py

「長肜」是照筆順一筆一筆寫出來的（控制點在 CHANG、RONG），不是套字型；肜的第三撇拉成一道長弧。
輸出到 2027vietnam/assets/：
  agency-logo.webp        米白字＋朱印，透明底，放深色背景
  agency-logo-ink.webp    墨色字＋朱印，透明底，放淺色背景
  agency-sign.webp、agency-seal.webp   字與印分開，給頁尾逐筆書寫的動畫用
並印出筆順路徑，貼到 2027vietnam/art.js 的 SIGN。
"""
import re
import sys
from pathlib import Path

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).parent))
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from ink import flatten
from brush import curve, stroke, splash, finish

SIZE = (1320, 640)
SEAL = (1182, 372, 104, 246)   # x, y, 寬, 高
OUT = Path(__file__).resolve().parents[2] / '2027vietnam' / 'assets'
K = 2

# (控制點 [x, y, 筆寬], 乾濕)。依筆順。
CHANG = [
    ([(226, 40, 30), (240, 58, 50), (238, 120, 30), (232, 200, 28), (226, 290, 46)], (.0, .06, .2, .1)),
    ([(232, 92, 22), (262, 82, 26), (340, 62, 24), (404, 46, 50), (424, 60, 40), (392, 92, 10), (330, 128, 3)], (.04, .12, .12, .3)),
    ([(238, 158, 12), (268, 150, 24), (330, 136, 20), (376, 126, 38), (384, 140, 22), (344, 168, 6), (292, 192, 3)], (.08, .25, .2, .35)),
    ([(236, 222, 14), (268, 214, 28), (340, 196, 24), (402, 182, 44), (412, 194, 24)], (.05, .3, .3, .2)),
    ([(18, 322, 34), (44, 318, 74), (140, 294, 44), (300, 258, 36), (450, 220, 66), (524, 214, 62), (540, 232, 22)], (.0, .06, .36, .46, .22, .05)),
    ([(206, 296, 32), (212, 326, 54), (200, 410, 40), (188, 486, 62), (196, 514, 52), (244, 488, 26), (330, 420, 3)], (.0, .08, .16, .08, .45)),
    ([(446, 276, 22), (436, 296, 50), (392, 340, 30), (326, 388, 3)], (.0, .18, .5)),
    ([(262, 280, 12), (292, 318, 26), (356, 398, 46), (440, 478, 88), (506, 516, 98), (580, 512, 50), (668, 488, 3)], (.05, .1, .14, .34, .66)),
]
RONG = [
    ([(704, 78, 28), (718, 100, 54), (716, 210, 34), (704, 330, 34), (668, 420, 24), (610, 484, 3)], (.0, .1, .2, .45)),
    ([(708, 110, 20), (744, 98, 32), (810, 78, 30), (866, 62, 62), (892, 84, 66), (886, 200, 38), (878, 350, 42), (872, 440, 60), (850, 466, 40), (788, 424, 3)], (.02, .16, .06, .16, .22, .08, .3)),
    ([(734, 206, 10), (758, 200, 28), (816, 188, 18), (846, 190, 4)], (.05, .35)),
    ([(728, 304, 10), (752, 298, 28), (814, 284, 18), (846, 286, 4)], (.05, .4)),
    ([(1050, 28, 22), (1052, 52, 58), (1012, 112, 42), (928, 184, 3)], (.0, .16, .5)),
    ([(1096, 150, 22), (1096, 176, 66), (1044, 252, 48), (930, 346, 3)], (.0, .2, .58)),
    ([(1146, 266, 28), (1152, 298, 88), (1106, 384, 78), (1000, 474, 70), (860, 544, 56), (690, 588, 30), (500, 600, 3)], (.0, .12, .42, .6, .7, .86)),
]


def write():
    layers = [stroke(SIZE, K, P, d, seed=11 + i) for i, (P, d) in enumerate(CHANG + RONG)]
    layers.append(splash(SIZE, K, [(600, 506, 130, 40, 7, -8), (1150, 290, 70, 22, 6, None), (640, 596, 190, 40, 4, 174), (40, 310, 44, 14, 5, 190), (420, 50, 40, 10, 4, None)], 5))
    return layers


def seal():
    """朱文方印：白字、缺角、印泥不勻。"""
    r = np.random.default_rng(8)
    w, h = SEAL[2] * K, SEAL[3] * K
    q = 4
    im = Image.new('L', (w * q, h * q), 0)
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((3 * q, 3 * q, w * q - 3 * q, h * q - 3 * q), 9 * q, fill=255)
    for _ in range(26):     # 邊緣敲缺
        t = r.uniform(0, 1); side = r.integers(0, 4); z = r.uniform(2, 8) * q
        x, y = ((t * w * q, 2 * q), (t * w * q, h * q - 2 * q), (2 * q, t * h * q), (w * q - 2 * q, t * h * q))[side]
        d.ellipse((x - z, y - z * .8, x + z, y + z * .8), fill=0)
    cut = Image.new('1', im.size, 0)
    svg = Path(__file__).with_name('seal-glyphs.svg').read_text(encoding='utf-8')
    cell = (h - 30) / 3
    for i, p in enumerate(re.findall(r'<path d="([^"]+)"', svg)):
        subs = [np.array(a) for a in ('M' + part for part in p.split('M')[1:]) for a in [flat(a)]]
        allp = np.vstack(subs)
        lo, hi = allp.min(0), allp.max(0)
        k = min((w - 34) / (hi - lo)[0], (cell - 10) / (hi - lo)[1])
        o = np.array([w / 2, 15 + cell * (i + .5)]) - (lo + hi) / 2 * k
        for a in subs:
            one = Image.new('1', im.size, 0)
            ImageDraw.Draw(one).polygon([tuple(v) for v in (a * k + o) * q], fill=1)
            cut = Image.fromarray(np.asarray(cut) ^ np.asarray(one))
    fat = cut.convert('L').filter(ImageFilter.GaussianBlur(1.6 * q)).point(lambda v: 255 if v > 96 else 0)
    A = np.asarray(im.resize((w, h), Image.LANCZOS), np.float32) / 255
    cutm = np.asarray(fat.resize((w, h), Image.LANCZOS), np.float32)[..., None] / 255
    n = np.asarray(Image.fromarray(r.integers(0, 255, (h // 5, w // 5), 'uint8')).resize((w, h), Image.BICUBIC).filter(ImageFilter.GaussianBlur(1.2)), np.float32) / 255
    f = np.asarray(Image.fromarray(r.integers(0, 255, (h // 2, w // 2), 'uint8')).resize((w, h), Image.BICUBIC), np.float32) / 255
    A *= np.clip((n * .6 + f * .5 - .17) * 7, .25, 1)
    rgb = np.array([196, 58, 38], np.float32)[None, None] * (.9 + .16 * n[..., None])
    A = np.maximum(A, cutm[..., 0])
    rgb = rgb * (1 - cutm) + np.array([250, 244, 232], np.float32) * cutm
    return Image.fromarray(np.dstack([rgb.clip(0, 255), A * 255]).astype('uint8'), 'RGBA')


def flat(d):
    out = []
    for part in flatten(d):
        out += [tuple(v[:2]) for v in (part[0] if isinstance(part, tuple) else part)]
    return out


def tint(A, c):
    return Image.fromarray(np.dstack([np.full(A.shape, v, 'uint8') for v in c] + [(A * 255).astype('uint8')]), 'RGBA')


def main():
    A = finish(np.maximum.reduce(write()), K)
    s = seal()
    for name, c in (('agency-logo', (248, 242, 228)), ('agency-logo-ink', (26, 30, 32))):
        im = tint(A, c)
        im.alpha_composite(s, (SEAL[0] * K, SEAL[1] * K))
        im.resize((SIZE[0], SIZE[1]), Image.LANCZOS).save(OUT / f'{name}.webp', quality=88, alpha_quality=92, method=6)
    tint(A, (248, 242, 228)).resize(SIZE, Image.LANCZOS).save(OUT / 'agency-sign.webp', quality=88, alpha_quality=92, method=6)
    s.save(OUT / 'agency-seal.webp', quality=88, method=6)
    for P, _ in CHANG + RONG:
        C, L = curve(P)
        pts = C[np.linspace(0, len(C) - 1, max(4, int(L[-1] / 34))).astype(int)]
        print(f"    ['M" + 'L'.join(f'{x:.0f} {y:.0f}' for x, y, _ in pts) + f"', {max(p[2] for p in P) * 1.35 + 10:.0f}, {L[-1]:.0f}],")


if __name__ == '__main__':
    main()
