"""長肜旅行社印章。python tools/vietnam_ink/agency_logo.py

小篆入印，白文：右行「長肜」、左行「旅行社」。字形照《說文》小篆自己刻，不套字型。
「肜」《說文》未收，教育部《異體字字典》列為正字、歸肉部，所以用《說文》的肉旁（肝、肌）配彡（彤）組成。
「䑣」（从舟）是另一個字，《正字通》：「與肜別，俗溷用，非」，不要拿來代替。
每個字畫在 0～100 的格子裡，GLYPHS 是每一筆經過的點，中間自動連成圓轉的線。
輸出 2027vietnam/assets/agency-seal.webp（透明底，深色淺色背景都能放）。
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

N = 960          # 印面邊長
Q = 2            # 放大倍率，最後縮回來
OUT = Path(__file__).resolve().parents[2] / '2027vietnam' / 'assets' / 'agency-seal.webp'


def curve(P, n=16):
    """通過每個點的圓轉曲線（Catmull-Rom）。"""
    P = np.asarray(P, float)
    if len(P) == 2:
        return P
    R = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]])
    t = np.linspace(0, 1, n)[:, None]
    return np.vstack([.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3)
                      for a, b, c, d in zip(R, R[1:], R[2:], R[3:])])


def mirror(lines):
    return [[(100 - x, y) for x, y in line] for line in lines]


HALF = [[(29, 0), (39, 11), (30, 22), (0, 27)], [(32, 23), (39, 34), (28, 45), (10, 58), (4, 78)], [(28, 46), (33, 64), (25, 84), (6, 100)]]
GLYPHS = {
    '長': [[(88, 1), (52, 0), (22, 4), (12, 13), (20, 24), (31, 35), (32, 43), (20, 53), (7, 66), (5, 82), (8, 100)],
          [(34, 14), (50, 19), (62, 27), (65, 37), (75, 47), (91, 58), (95, 74), (97, 100)], [(94, 12), (77, 18), (62, 27)],
          [(0, 35), (100, 35)], [(33, 60), (33, 74), (36, 86), (52, 88), (74, 92)], [(58, 60), (58, 88)]],
    '肜': [[(9, 63), (3, 46), (1, 26), (7, 8), (21, 1), (36, 7), (43, 21), (42, 36), (33, 51), (23, 66), (24, 82), (32, 100)],
          [(5, 17), (19, 22), (29, 32)], [(3, 35), (14, 40), (21, 49)],
          [(92, 2), (74, 14), (62, 32)], [(97, 30), (77, 43), (64, 65)], [(100, 58), (80, 73), (67, 100)]],
    '旅': [[(0, 9), (2, 21), (11, 26), (23, 26), (33, 21), (35, 9)], [(17, 0), (17, 32), (28, 45), (31, 60), (24, 82), (12, 100)], [(20, 42), (12, 60), (0, 80)],
          [(72, 0), (71, 11), (60, 21), (46, 31)], [(72, 12), (84, 20), (100, 31)],
          [(46, 45), (60, 44), (66, 50), (65, 72), (66, 99)], [(50, 46), (49, 70), (45, 97)],
          [(80, 45), (93, 44), (99, 50), (98, 72), (99, 99)], [(84, 46), (82, 70), (81, 98)]],
    '行': HALF + mirror(HALF),
    '社': [[(4, 2), (50, 2)], [(0, 20), (54, 20)], [(27, 20), (27, 100)], [(7, 37), (8, 64), (3, 90)], [(46, 37), (44, 64), (50, 90)],
          [(80, 0), (80, 92)], [(62, 42), (98, 42)], [(60, 92), (100, 92)]],
}
# 字、左、上、寬、高、刀寬
LAYOUT = [('長', 500, 88, 372, 392, 32), ('肜', 500, 532, 372, 340, 32),
          ('旅', 88, 88, 306, 258, 26), ('行', 88, 390, 306, 236, 26), ('社', 88, 670, 306, 202, 26)]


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
            k = t * Q / 2
            P = [((x + px / 100 * w) * Q, (y + py / 100 * h) * Q) for px, py in curve(line)]
            d.line(P, fill=255, width=t * Q, joint='curve')
            for px, py in P:
                d.ellipse((px - k, py - k, px + k, py + k), fill=255)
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
