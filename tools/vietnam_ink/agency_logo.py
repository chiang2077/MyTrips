"""長肜旅行社印章。python tools/vietnam_ink/agency_logo.py

漢印白文：右行「長肜」、左行「旅行社」，筆畫方折、粗細一致、撐滿印面。字是自己刻的，不套字型。
每個字畫在 0～100 的格子裡，GLYPHS 是筆畫折線；要改字形就改這裡。
輸出 2027vietnam/assets/agency-seal.webp（透明底，深色淺色背景都能放）。
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

N = 960          # 印面邊長
Q = 2            # 放大倍率，最後縮回來
OUT = Path(__file__).resolve().parents[2] / '2027vietnam' / 'assets' / 'agency-seal.webp'


def arc(a, b, bow, n=14):
    """兩點之間的微彎線；bow 是中段往下墜的量。"""
    return [(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + bow * 4 * t * (1 - t)) for t in np.linspace(0, 1, n)]


GLYPHS = {
    '長': [[(20, 0), (20, 52)], [(20, 0), (94, 0)], [(20, 17), (88, 17)], [(20, 34), (88, 34)], [(0, 52), (100, 52)],
          [(20, 52), (20, 100), (44, 90)], [(48, 52), (58, 74), (76, 91), (100, 100)], [(94, 66), (74, 78)]],
    '肜': [[(0, 100), (8, 86), (8, 0), (46, 0), (46, 100), (32, 100)], [(8, 29), (46, 29)], [(8, 58), (46, 58)],
          arc((100, 0), (68, 23), 5), arc((100, 33), (68, 57), 5), arc((100, 66), (66, 98), 6)],
    '旅': [[(22, 0), (22, 16)], [(0, 18), (44, 18)], [(16, 18), (16, 66), (0, 100)], [(16, 48), (42, 48), (42, 100), (28, 100)],
          [(64, 0), (54, 22)], [(60, 14), (100, 14)], [(58, 38), (96, 38)], [(62, 38), (62, 100), (76, 90)], [(80, 38), (80, 66), (100, 100)], [(100, 56), (86, 68)]],
    '行': [[(32, 0), (2, 24)], [(34, 30), (2, 58)], [(22, 44), (22, 100)], [(50, 8), (96, 8)], [(44, 42), (100, 42)], [(78, 42), (78, 100), (58, 100)]],
    '社': [[(6, 2), (40, 2)], [(0, 24), (46, 24)], [(23, 24), (23, 100)], [(4, 46), (4, 84)], [(42, 46), (42, 84)],
          [(76, 0), (76, 100)], [(58, 40), (96, 40)], [(54, 100), (100, 100)]],
}
# 字、左、上、寬、高、刀寬
LAYOUT = [('長', 498, 86, 380, 392, 39), ('肜', 498, 552, 380, 324, 39),
          ('旅', 86, 86, 306, 216, 31), ('行', 86, 374, 306, 212, 31), ('社', 86, 658, 306, 218, 31)]


def noise(r, cell):
    s = N // cell + 2
    a = Image.fromarray(r.integers(0, 255, (s, s), 'uint8')).resize((N, N), Image.BICUBIC)
    return np.asarray(a, np.float32) / 255 - .5


def knife(mask, r, soft, rough):
    """把線條邊緣變成刀刻的樣子：轉角微圓、邊緣微微進出。"""
    a = np.asarray(mask.filter(ImageFilter.GaussianBlur(soft)).resize((N, N), Image.LANCZOS), np.float32) / 255
    a += noise(r, 34) * rough + noise(r, 9) * rough * .7
    return np.clip((a - .5) * 7 + .5, 0, 1)


def main():
    r = np.random.default_rng(12)
    cut = Image.new('L', (N * Q, N * Q), 0)
    d = ImageDraw.Draw(cut)
    for ch, x, y, w, h, t in LAYOUT:
        for line in GLYPHS[ch]:
            P = [((x + px / 100 * w) * Q, (y + py / 100 * h) * Q) for px, py in line]
            d.line(P, fill=255, width=t * Q, joint='curve')
            for px, py in P:
                k = t * Q / 2
                d.rounded_rectangle((px - k, py - k, px + k, py + k), k * .2, fill=255) if len(P) < 10 else d.ellipse((px - k, py - k, px + k, py + k), fill=255)
    cut = knife(cut, r, 4 * Q, .20)

    face = Image.new('L', (N * Q, N * Q), 0)
    d = ImageDraw.Draw(face)
    d.polygon([(v[0] * Q, v[1] * Q) for v in [(18, 26), (480, 16), (938, 22), (946, 490), (940, 940), (470, 946), (22, 936), (14, 470)]], fill=255)
    for _ in range(34):          # 印邊的崩缺
        side, t, z = r.integers(0, 4), r.uniform(20, N - 20), r.uniform(5, 17) * Q
        cx, cy = ((t, 14), (t, N - 14), (14, t), (N - 14, t))[side]
        d.ellipse((cx * Q - z, cy * Q - z * .7, cx * Q + z, cy * Q + z * .7), fill=0)
    for cx, cy, z in ((20, 22, 44), (944, 936, 58), (936, 24, 26)):
        d.ellipse(((cx - z) * Q, (cy - z) * Q, (cx + z) * Q, (cy + z) * Q), fill=0)
    face = knife(face, r, 5 * Q, .24)

    grain = noise(r, 5) * .55 + noise(r, 2) * .5 + noise(r, 60) * .55
    pad = np.clip((grain + .52) * 9, 0, 1)      # 印泥沒吃滿的小白點
    red = np.array([192, 50, 34], np.float32) * (1 + noise(r, 90)[..., None] * .09)
    cream = np.array([250, 243, 229], np.float32)
    k = np.maximum(cut, (1 - pad) * .8)[..., None]
    rgb = (red * (1 - k) + cream * k).clip(0, 255)
    im = Image.fromarray(np.dstack([rgb, face * 255]).astype('uint8'), 'RGBA')
    im.resize((640, 640), Image.LANCZOS).save(OUT, quality=88, alpha_quality=92, method=6)
    print(OUT.stat().st_size // 1024, 'KB')


if __name__ == '__main__':
    main()
