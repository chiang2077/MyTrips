"""大腸王頁面的噴漆素材產生器（牆、標題、臉、潑漆）。

臉的筆畫描自頁面照片 dzw-58；標題筆畫為手寫中心線。
所有圖都用同一個「噴頭」上漆：實心核心 ＋ 霧邊 ＋ 飛濺漆點 ＋ 垂流。

用法：py -3 tools/dazhangwang_paint.py   （輸出到 dazhangwang/art/）
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

OUT = Path(__file__).resolve().parent.parent / "dazhangwang" / "art"
FONT = "C:/Windows/Fonts/NotoSansTC-VF.ttf"
OCHRE, BLACK, BONE, PINK = (246, 173, 22), (18, 17, 17), (240, 236, 226), (240, 98, 164)
SKY, GREEN, RED = (74, 172, 224), (38, 150, 84), (222, 52, 44)
rng = np.random.default_rng(426)


# ---------- 噴頭 ----------
def blur(a, s):
    if s <= 0:
        return a
    im = Image.fromarray((np.clip(a, 0, 1) * 255).astype("uint8"))
    return np.asarray(im.filter(ImageFilter.GaussianBlur(s)), dtype="float32") / 255


def noise(shape, cell):
    h, w = shape
    g = rng.random((max(2, int(h / cell) + 2), max(2, int(w / cell) + 2)), dtype="float32")
    im = Image.fromarray((g * 255).astype("uint8")).resize((w, h), Image.BICUBIC)
    return np.asarray(im, dtype="float32") / 255


def smooth(x, lo, hi):
    t = np.clip((x - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


def spray(mask, fuzz, mist=1.0):
    """把硬邊遮罩變成噴漆：fuzz 是霧邊寬度（像素），mist 是飛濺多寡。"""
    core = smooth(blur(mask, fuzz * .55) + (noise(mask.shape, 1.4) - .5) * .34, .30, .66)
    halo = blur(mask, fuzz * 1.5) * .75 + blur(mask, fuzz * 3.6) * .5
    fine = (rng.random(mask.shape) < halo * .34 * mist).astype("float32")
    fat = (rng.random(mask.shape) < halo * .012 * mist).astype("float32")
    fat = smooth(blur(fat, max(.8, fuzz * .09)) * max(4, fuzz * .5), .25, .7)
    body = core * (.93 + .07 * noise(mask.shape, 26))
    return np.clip(np.maximum(np.maximum(body, blur(fine, .45) * .9), fat * .9), 0, 1)


def curve(pts, n=26):
    """Catmull-Rom：讓手描的點連成順的筆畫。"""
    p = [np.array(q, float) for q in pts]
    if len(p) == 2:
        return [p[0] + (p[1] - p[0]) * t for t in np.linspace(0, 1, n)]
    p = [2 * p[0] - p[1]] + p + [2 * p[-1] - p[-2]]
    out = []
    for a, b, c, d in zip(p, p[1:], p[2:], p[3:]):
        for t in np.linspace(0, 1, n, endpoint=False):
            out.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t**2 + (3 * b - a - 3 * c + d) * t**3))
    return out + [p[-2]]


class Can:
    """一塊畫布；座標用設計單位，自動換算到像素。"""
    def __init__(self, w, h, scale, ox=0, oy=0):
        self.size, self.k, self.o = (round(w * scale), round(h * scale)), scale, (ox, oy)
        self.rgb = np.zeros((self.size[1], self.size[0], 3), "float32")
        self.a = np.zeros((self.size[1], self.size[0]), "float32")

    def xy(self, p):
        return (p[0] + self.o[0]) * self.k, (p[1] + self.o[1]) * self.k

    def blank(self):
        im = Image.new("L", self.size, 0)
        return im, ImageDraw.Draw(im)

    def line(self, d, pts, r, wob=.10):
        pts = curve(pts)
        ph = rng.random(2) * 6
        for i, p in enumerate(pts):
            rr = r * self.k * (1 + wob * np.sin(i * .11 + ph[0]) + wob * .5 * np.sin(i * .29 + ph[1]))
            x, y = self.xy(p)
            d.ellipse((x - rr, y - rr, x + rr, y + rr), fill=255)

    def oval(self, d, cx, cy, rx, ry, deg):
        t, a = np.linspace(0, 2 * np.pi, 60), np.radians(deg)
        d.polygon([self.xy((cx + rx * np.cos(u) * np.cos(a) - ry * np.sin(u) * np.sin(a),
                            cy + rx * np.cos(u) * np.sin(a) + ry * np.sin(u) * np.cos(a))) for u in t], fill=255)

    def drip(self, d, x, y, length, r):
        n = 40
        for i in range(n + 1):
            t = i / n
            rr = r * self.k * (1 - .45 * np.sin(t * np.pi * .8) + (.35 if t > .93 else 0))
            px, py = self.xy((x + np.sin(t * 5 + x) * r * .25, y + length * t))
            d.ellipse((px - rr, py - rr, px + rr, py + rr), fill=255)

    def paint(self, im, color, fuzz, mist=1.0, drips=None):
        a = spray(np.asarray(im, "float32") / 255, fuzz * self.k, mist)
        if drips is not None:
            a = np.maximum(a, smooth(blur(np.asarray(drips, "float32") / 255, .8), .3, .7))
        self.over(a, color)

    def over(self, a, color):
        na = a + self.a * (1 - a)
        c = np.array(color, "float32")
        self.rgb = np.where(na[..., None] > 0, (c * a[..., None] + self.rgb * (self.a * (1 - a))[..., None])
                            / np.maximum(na, 1e-4)[..., None], 0)
        self.a = na

    def save(self, name, width=None, q=82):
        im = Image.fromarray(np.dstack([self.rgb, self.a * 255]).clip(0, 255).astype("uint8"), "RGBA")
        if width:
            im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
        OUT.mkdir(exist_ok=True)
        im.save(OUT / name, quality=q, method=6, alpha_quality=60)
        print(f"{name:14} {im.size}  {(OUT / name).stat().st_size // 1024} KB")


# ---------- 大腸王的臉（描自 dzw-58，座標 1000×900）----------
CAP = [(200, 232), (300, 158), (400, 106), (520, 74), (640, 66), (760, 82), (860, 130), (930, 190), (940, 236)]
FRINGE = [
    [(128, 450), (102, 400), (96, 330), (122, 272), (180, 250), (236, 276), (282, 330), (302, 346)],
    [(302, 346), (325, 295), (365, 252), (410, 242), (440, 276), (450, 326)],
    [(450, 326), (490, 275), (540, 237), (595, 227), (635, 257), (650, 336)],
    [(650, 336), (690, 265), (740, 232), (788, 232), (808, 272), (800, 336)],
    [(800, 336), (830, 268), (880, 242), (935, 230)]]
JAW = [(940, 236), (905, 285), (886, 325), (905, 375), (935, 430), (945, 520), (930, 610), (880, 690), (790, 765),
       (680, 810), (560, 843), (430, 852), (300, 838), (180, 800), (92, 750), (60, 680), (70, 610), (110, 550),
       (126, 490), (128, 450)]
MOUTH = [(356, 606), (430, 602), (500, 600), (640, 603), (690, 622), (680, 680), (620, 726), (520, 756), (440, 744),
         (386, 702), (358, 654), (356, 606)]
TONGUE = [(398, 694), (450, 667), (510, 660), (570, 676), (612, 706)]
RUNS = [(440, 345, 62, 7), (642, 355, 80, 7), (797, 360, 92, 7), (670, 490, 48, 7), (602, 562, 34, 7)]


def face(can, line=27, fuzz=15, halo=None, fill=OCHRE, runs=RUNS, mist=1.0):
    im, d = can.blank()
    edge = curve(CAP) + curve(JAW) + curve(FRINGE[0])[:60]
    d.polygon([can.xy(p) for p in edge], fill=255)
    for s in (CAP, JAW, FRINGE[0]):
        can.line(d, s, line * .5)
    if halo:
        h, hd = can.blank()
        h.paste(im)
        for s in (CAP, JAW, FRINGE[0]):
            can.line(hd, s, line + halo)
        can.paint(h, BONE, fuzz * .7, .7)
    can.paint(im, fill, fuzz, mist)
    im, d = can.blank()
    d.polygon([can.xy(p) for p in curve(TONGUE) + [(620, 726), (520, 752), (440, 742)]], fill=255)
    can.paint(im, PINK, fuzz * .6, .4)
    im, d = can.blank()
    for s in [CAP, JAW, *FRINGE]:
        can.line(d, s, line)
    can.line(d, MOUTH, line * .84)
    can.line(d, TONGUE, line * .7)
    can.oval(d, 405, 462, 74, 48, -10)
    can.oval(d, 708, 440, 74, 47, -12)
    can.oval(d, 490, 540, 26, 25, 0)
    can.oval(d, 598, 543, 34, 23, 0)
    dr, dd = can.blank()
    for r in runs:
        can.drip(dd, *r)
    can.paint(im, BLACK, fuzz, mist, dr)


# ---------- 標題 ----------
DA = [[(130, 385), (480, 372), (880, 330)], [(505, 95), (495, 330), (410, 620), (120, 905)],
      [(500, 400), (600, 660), (890, 900)]]
CHANG = [[(150, 130), (152, 420), (128, 700), (50, 930)], [(155, 128), (270, 118), (385, 124), (396, 480), (392, 860), (318, 900)],
         [(170, 368), (380, 360)], [(165, 598), (384, 588)],
         [(535, 80), (532, 420)], [(540, 84), (700, 74), (868, 80), (872, 250), (858, 415)], [(545, 246), (855, 236)],
         [(540, 414), (850, 406)], [(446, 556), (700, 548), (968, 528)],
         [(610, 566), (560, 680), (440, 790)], [(588, 668), (740, 654), (906, 650), (898, 800), (836, 950), (742, 908)],
         [(706, 676), (634, 806), (486, 934)], [(812, 676), (756, 830), (610, 978)]]
WANG = [[(150, 180), (500, 168), (850, 138)], [(212, 505), (500, 497), (792, 476)], [(80, 868), (500, 872), (930, 842)],
        [(500, 172), (510, 500), (500, 866)]]


def title():
    c = Can(3560, 1420, .5, 130, 130)
    glyphs = [(DA, 0, 40, 1.0, 60), (CHANG, 1060, -30, 1.12, 36), (WANG, 2290, 20, 1.02, 60)]
    place = lambda s, x, y, k: [(px * k + x, py * k + y) for px, py in s]
    layers = [(66, BONE, 20, .5), (34, BLACK, 17, 1.0), (0, OCHRE, 9, .25)]
    for grow, col, fuzz, mist in layers:
        im, d = c.blank()
        for g, x, y, k, r in glyphs:
            for s in g:
                c.line(d, place(s, x, y, k), r + grow, .05)
        dr = None
        if col == BLACK:
            dr, dd = c.blank()
            for r in [(118, 960, 190, 13), (905, 970, 120, 11), (300, 760, 90, 8), (1130, 1030, 200, 12), (1445, 1010, 110, 9),
                      (1965, 1050, 160, 12), (2050, 960, 90, 8), (2420, 950, 230, 13), (2800, 960, 130, 10), (3190, 930, 180, 12)]:
                c.drip(dd, *r)
        c.paint(im, col, fuzz, mist, dr)
    c.save("title.webp", 1500, 68)


def tag(name, text, color, r=10.5, fuzz=7, drips=3, em=420, width=None):
    """單線噴字：取極細字當中心線，手抖一下再噴。"""
    f = ImageFont.truetype(FONT, em)
    f.set_variation_by_axes([100])
    pad = 70
    can = Can(em * len(text) * 1.02 + pad * 2, em * 1.25 + pad * 2, 1)
    im, _ = can.blank()
    for i, ch in enumerate(text):
        g = Image.new("L", (em + 80, em + 140), 0)
        ImageDraw.Draw(g).text((40, 10), ch, font=f, fill=255)
        g = g.rotate(float(rng.uniform(-5, 5)), Image.BICUBIC)
        k = float(rng.uniform(.95, 1.06))
        g = g.resize((round(g.width * k), round(g.height * k)))
        im.paste(255, (round(pad - 40 + i * em * 1.02), round(pad - 50 + rng.uniform(-14, 14))), g)
    a = np.asarray(im, "float32") / 255
    h, w = a.shape
    yy, xx = np.mgrid[0:h, 0:w]
    dx, dy = (noise((h, w), 95) - .5) * 26, (noise((h, w), 95) - .5) * 26
    a = a[np.clip(yy + dy, 0, h - 1).astype(int), np.clip(xx + dx, 0, w - 1).astype(int)]
    fat = Image.fromarray(((blur(a, r * .6) > .085) * 255).astype("uint8"))
    m = np.asarray(fat)
    dr, dd = can.blank()
    cols = np.where(m.any(0))[0]
    for x in rng.choice(cols, drips, replace=False):
        y = np.where(m[:, x])[0].max()
        can.drip(dd, x, y - 6, float(rng.uniform(28, 74)), 4.2)
    can.paint(fat, color, fuzz, 1.0, dr)
    can.save(name, width)


# ---------- 牆與其他漆 ----------
def wall():
    n = 1024
    t = lambda c, rep=1: np.asarray(Image.fromarray(np.tile((rng.random((n // c, n // c)) * 255).astype("uint8"), (3, 3)))
                                    .resize((3 * n, 3 * n), Image.BICUBIC), "float32")[n:2 * n, n:2 * n] / 255
    v = .5 * t(256) + .28 * t(64) + .14 * t(16) + .08 * t(4)
    g = 47 + (v - .5) * 34 + (rng.random((n, n)) - .5) * 11
    g -= smooth(t(8) * .5 + t(32) * .5, .66, .82) * 6           # 氣孔
    streak = np.tile(np.asarray(Image.fromarray((rng.random((1, 128)) * 255).astype("uint8")).resize((n, 1), Image.BICUBIC), "float32") / 255, (n, 1))
    g += smooth(streak, .72, 1) * t(256) * 13                    # 雨痕
    for y in (0, 512):                                           # 模板縫
        g[y:y + 2] -= 17
        g[y + 2:y + 4] += 7
    g[:, 0:2] -= 15
    g[:, 2:4] += 6
    for y in (90, 422, 602, 934):                                # 螺桿孔
        for x in (128, 640):
            yy, xx = np.mgrid[0:n, 0:n]
            r = np.hypot(yy - y, xx - x)
            g += np.where(r < 9, -20 * (1 - r / 14), 0) + np.where((r >= 9) & (r < 12), 6, 0)
    im = np.dstack([g * 1.02, g, g * .97]).clip(0, 255).astype("uint8")
    Image.fromarray(im).save(OUT / "wall.webp", quality=62, method=6)
    print("wall.webp", (OUT / "wall.webp").stat().st_size // 1024, "KB")


def buff(name="buff.webp", w=1500, h=420, rows=(26, 96, 170, 246), inset=(20, 110, 170), width=1100):
    """滾筒補漆：市府蓋掉塗鴉的那塊白。"""
    dry = np.asarray(Image.fromarray((rng.random((h // 3, 14)) * 255).astype("uint8")).resize((w, h), Image.BICUBIC), "float32") / 255
    x = np.arange(w)[None].astype("float32")
    a = np.zeros((h, w), "float32")
    for y in rows:                                 # 一道一道滾過去，頭尾漆越來越乾
        rh, x0, x1 = int(rng.uniform(104, 124)), rng.uniform(inset[0], inset[1]), w - rng.uniform(inset[0], inset[2])
        fade = np.minimum(smooth(x, x0 - 10, x0 + 90), 1 - smooth(x, x1 - 190, x1 + 10))
        yy = np.arange(h)[:, None] + (noise((h, w), 180) - .5) * 14
        band = smooth(yy, y, y + 5) * (1 - smooth(yy, y + rh - 5, y + rh))
        a = np.maximum(a, band * smooth(fade * 1.5 - dry * .8 - noise((h, w), 2) * .22, .0, .2))
    c = Can(w, h, 1)
    c.over(a * (.9 + .1 * noise((h, w), 60)), (212, 208, 198))
    c.rgb += ((noise((h, w), 90) - .5) * 5 + (dry - .5) * 8)[..., None]
    c.save(name, width, 70)


def burst(name, r, runs):
    """一坨噴開的漆；只取透明度，顏色由 CSS 上。"""
    c = Can(900, 1000, 1)
    im, d = c.blank()
    c.oval(d, 450, 380, r, r * .92, 12)
    dr, dd = c.blank()
    for q in runs:
        c.drip(dd, *q)
    c.paint(im, (0, 0, 0), 60, 1.5, dr)
    c.save(name, 560, 60)


def ring():
    c = Can(420, 200, 1)
    im, d = c.blank()
    c.line(d, [(120, 40), (60, 70), (38, 112), (90, 156), (210, 168), (335, 150), (384, 100), (330, 46), (200, 30), (96, 50), (62, 78)], 7, .2)
    c.paint(im, (0, 0, 0), 6, 1)
    c.save("ring.webp", 300, 60)


def arrow():
    c = Can(240, 380, 1)
    im, d = c.blank()
    c.line(d, [(128, 40), (108, 130), (130, 220), (118, 310)], 11, .15)
    c.line(d, [(50, 232), (84, 280), (118, 318), (156, 270), (196, 226)], 11, .15)
    c.paint(im, OCHRE, 9, 1)
    c.save("arrow.webp", 160)


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    title()
    c = Can(1240, 1140, .8, 120, 110)
    face(c, halo=30, runs=RUNS + [(300, 850, 120, 11), (690, 820, 80, 9), (90, 760, 100, 9)])
    c.save("face.webp", 760, 72)
    c = Can(1100, 1000, .5, 48, 48)
    face(c, line=33, fuzz=9, halo=26, runs=[], mist=.5)
    c.save("pin.webp", 200, 88)
    tag("t-sub.webp", "出沒地圖", BONE, r=10, drips=4, width=900)
    tag("h-map.webp", "出沒點", BLACK, width=640)
    tag("h-wall.webp", "牆面檔案", BLACK, width=840)
    tag("h-lost.webp", "下落不明", BLACK, width=840)
    wall()
    buff()
    buff("roll.webp", 1500, 900, tuple(range(6, 790, 86)), (4, 34, 40), 1000)
    burst("burst.webp", 190, [(380, 520, 260, 9), (450, 560, 380, 12), (540, 520, 190, 8)])
    ring()
    arrow()
