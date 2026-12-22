"""彩色水墨繪圖引擎（numpy＋Pillow）。

顏料用「吸光量」疊加：每一筆都是半透明的，疊在一起會變深，跟真的顏料一樣。
wash＝渲染（水痕邊緣、濃淡、沉澱）；ink＝毛筆線（提按、飛白）；dabs＝點苔與葉點。
座標一律用作畫單位，輸出時再換算成像素。
"""
import math
import re
from contextlib import contextmanager

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

INK = (30, 34, 38)
INDIGO = (52, 84, 116)      # 花青
AZURE = (74, 134, 168)      # 石青
JADE = (70, 142, 118)       # 石綠
LEAF = (112, 150, 74)       # 汁綠
OCHRE = (184, 122, 72)      # 赭石
GAMBOGE = (236, 180, 58)    # 藤黃
VERMILION = (216, 82, 48)   # 朱磦
ROUGE = (206, 78, 92)       # 曙紅
BROWN = (118, 76, 50)
WATER = (122, 178, 184)
STONE = (150, 152, 146)

_TOK = re.compile(r'([MmLlHhVvCcSsQqTtAaZz])|(-?\d*\.?\d+(?:e-?\d+)?)')


def _arc(p0, rx, ry, phi, fa, fs, p1):
    x0, y0 = p0
    x1, y1 = p1
    if rx == 0 or ry == 0 or p0 == p1:
        return [p1]
    c, s = math.cos(math.radians(phi)), math.sin(math.radians(phi))
    dx, dy = (x0 - x1) / 2, (y0 - y1) / 2
    xp, yp = c * dx + s * dy, -s * dx + c * dy
    lam = (xp / rx) ** 2 + (yp / ry) ** 2
    if lam > 1:
        rx, ry = rx * math.sqrt(lam), ry * math.sqrt(lam)
    num = max(0, (rx * ry) ** 2 - (rx * yp) ** 2 - (ry * xp) ** 2)
    q = math.sqrt(num / ((rx * yp) ** 2 + (ry * xp) ** 2)) * (-1 if fa == fs else 1)
    cxp, cyp = q * rx * yp / ry, -q * ry * xp / rx
    cx, cy = c * cxp - s * cyp + (x0 + x1) / 2, s * cxp + c * cyp + (y0 + y1) / 2
    a0 = math.atan2((yp - cyp) / ry, (xp - cxp) / rx)
    a1 = math.atan2((-yp - cyp) / ry, (-xp - cxp) / rx)
    d = a1 - a0
    if fs and d < 0:
        d += 2 * math.pi
    if not fs and d > 0:
        d -= 2 * math.pi
    n = max(6, int(abs(d) * 8))
    out = []
    for i in range(1, n + 1):
        a = a0 + d * i / n
        ex, ey = rx * math.cos(a), ry * math.sin(a)
        out.append((c * ex - s * ey + cx, s * ex + c * ey + cy))
    return out


def flatten(d):
    """SVG 路徑 → 折線清單 [(points, closed)]；也接受點的清單。"""
    if not isinstance(d, str):
        return [(list(d), False)]
    toks = [(a, b) for a, b in _TOK.findall(d)]
    subs, cur, i, cmd = [], [], 0, None
    x = y = sx = sy = 0.0
    lc = None

    def num():
        nonlocal i
        v = float(toks[i][1])
        i += 1
        return v

    while i < len(toks):
        if toks[i][0]:
            cmd = toks[i][0]
            i += 1
            if cmd in 'Zz':
                if cur:
                    subs.append((cur + [cur[0]], True))
                cur = []
                x, y = sx, sy
                lc = None
                continue
        r = cmd.islower()
        C = cmd.upper()
        ox, oy = (x, y) if r else (0, 0)
        if C == 'M':
            if len(cur) > 1:
                subs.append((cur, False))
            x, y = ox + num(), oy + num()
            sx, sy = x, y
            cur = [(x, y)]
            cmd = 'l' if r else 'L'
            lc = None
            continue
        if not cur:
            cur = [(x, y)]
        if C == 'L':
            x, y = ox + num(), oy + num()
            cur.append((x, y))
            lc = None
        elif C == 'H':
            x = ox + num()
            cur.append((x, y))
            lc = None
        elif C == 'V':
            y = oy + num()
            cur.append((x, y))
            lc = None
        elif C in 'CS':
            if C == 'C':
                a = (ox + num(), oy + num())
            else:
                a = (2 * x - lc[0], 2 * y - lc[1]) if lc else (x, y)
            b = (ox + num(), oy + num())
            e = (ox + num(), oy + num())
            for k in range(1, 15):
                t = k / 14
                u = 1 - t
                cur.append(tuple(u**3 * p + 3 * u * u * t * q + 3 * u * t * t * w + t**3 * z
                                 for p, q, w, z in zip((x, y), a, b, e)))
            lc = b
            x, y = e
        elif C in 'QT':
            if C == 'Q':
                a = (ox + num(), oy + num())
            else:
                a = (2 * x - lc[0], 2 * y - lc[1]) if lc else (x, y)
            e = (ox + num(), oy + num())
            for k in range(1, 11):
                t = k / 10
                u = 1 - t
                cur.append(tuple(u * u * p + 2 * u * t * q + t * t * z for p, q, z in zip((x, y), a, e)))
            lc = a
            x, y = e
        elif C == 'A':
            rx, ry, ph, fa, fs = num(), num(), num(), num(), num()
            e = (ox + num(), oy + num())
            cur += _arc((x, y), rx, ry, ph, fa, fs, e)
            x, y = e
            lc = None
    if len(cur) > 1:
        subs.append((cur, False))
    return subs


def ell(x, y, rx, ry=None):
    ry = rx if ry is None else ry
    return f'M{x-rx} {y}a{rx} {ry} 0 1 0 {2*rx} 0a{rx} {ry} 0 1 0 {-2*rx} 0Z'


def box(x, y, w, h):
    return f'M{x} {y}h{w}v{h}h{-w}Z'


class Ink:
    def __init__(self, w, h, scale, seed=1, pad=0):
        self.w, self.h, self.k, self.pad = w, h, scale, pad
        self.W, self.H = int((w + 2 * pad) * scale), int((h + 2 * pad) * scale)
        self.r = np.random.default_rng(seed)
        self.D = np.zeros((self.H, self.W, 3), np.float32)
        self.P = np.zeros((self.H, self.W), np.float32)          # 留白處的紙：不透明度
        self.paper = np.ones((self.H, self.W, 3), np.float32) * np.array((255, 251, 242), np.float32) / 255
        self.glows = []
        self.m = np.array([[1, 0, 0], [0, 1, 0]], float)
        self.s = 1.0
        u = scale
        self.big = self.fbm(14 * u)
        self.mid = self.fbm(4 * u)
        self.grain = self.fbm(max(2.0, .35 * u), 2)
        self.wx = self.fbm(2.2 * u) - .5
        self.wy = self.fbm(2.2 * u) - .5
        self.yy, self.xx = np.mgrid[0:self.H, 0:self.W].astype(np.float32)

    # ---- 基本工具 ----
    def noise(self, cell):
        gh, gw = int(self.H / cell) + 3, int(self.W / cell) + 3
        g = Image.fromarray(self.r.random((gh, gw)).astype(np.float32))
        b = (0, 0, min(gw, self.W / cell + 1), min(gh, self.H / cell + 1))
        return np.asarray(g.resize((self.W, self.H), Image.BICUBIC, box=b))

    def fbm(self, cell, octaves=4):
        out, amp, tot = 0, 1.0, 0
        for _ in range(octaves):
            out = out + amp * self.noise(max(1.5, cell))
            tot += amp
            amp *= .55
            cell /= 2.1
        out = out / tot
        lo, hi = np.percentile(out, (1, 99))
        return np.clip((out - lo) / (hi - lo), 0, 1).astype(np.float32)

    @contextmanager
    def at(self, x=0, y=0, s=1.0, rot=0, sx=None):
        old, os = self.m, self.s
        c, n = math.cos(math.radians(rot)), math.sin(math.radians(rot))
        ax = s if sx is None else sx
        t = np.array([[ax * c, -s * n, x], [ax * n, s * c, y], [0, 0, 1]])
        self.m = old @ t if old.shape[0] == 3 else np.vstack([old, [0, 0, 1]]) @ t
        self.s = os * s
        yield
        self.m, self.s = old, os

    def px(self, pts):
        a = np.asarray(pts, float)
        m = self.m
        return np.stack([(a[:, 0] * m[0, 0] + a[:, 1] * m[0, 1] + m[0, 2] + self.pad) * self.k,
                         (a[:, 0] * m[1, 0] + a[:, 1] * m[1, 1] + m[1, 2] + self.pad) * self.k], 1)

    def region(self, *pts, m=0):
        a = np.concatenate([self.px(p) for p in pts])
        m += 3
        x0, y0 = np.floor(a.min(0) - m).astype(int)
        x1, y1 = np.ceil(a.max(0) + m).astype(int) + 1
        x0, y0, x1, y1 = max(0, x0), max(0, y0), min(self.W, x1), min(self.H, y1)
        return (slice(y0, y1), slice(x0, x1)) if x1 > x0 and y1 > y0 else None

    def blur(self, a, r):
        if r < .3:
            return a
        im = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8))
        if r > 12:
            f = int(r // 6)
            sm = im.resize((max(1, im.width // f), max(1, im.height // f)), Image.BOX)
            im = sm.filter(ImageFilter.GaussianBlur(r / f)).resize(im.size, Image.BICUBIC)
        else:
            im = im.filter(ImageFilter.GaussianBlur(r))
        return np.asarray(im, np.float32) / 255

    def warp(self, a, amp, sl):
        if amp <= 0:
            return a
        h, w = a.shape
        yy, xx = np.mgrid[0:h, 0:w]
        iy = np.clip(yy + self.wy[sl] * amp * 2, 0, h - 1).astype(np.int32)
        ix = np.clip(xx + self.wx[sl] * amp * 2, 0, w - 1).astype(np.int32)
        return a[iy, ix]

    def _mask(self, d, rough, m=0):
        subs = [p for p, _ in flatten(d) if len(p) > 2]
        amp = rough * self.k * self.s
        sl = self.region(*subs, m=m + amp * 1.2) if subs else None
        if sl is None:
            return None, None
        o = np.array([sl[1].start, sl[0].start])
        im = Image.new('L', (sl[1].stop - o[0], sl[0].stop - o[1]), 0)
        dr = ImageDraw.Draw(im)
        for pts in subs:
            dr.polygon([tuple(p) for p in self.px(pts) - o], fill=255)
        return self.blur(self.warp(np.asarray(im, np.float32) / 255, amp, sl), .6), sl

    def mask(self, d, rough=.35):
        out = np.zeros((self.H, self.W), np.float32)
        a, sl = self._mask(d, rough)
        if sl:
            out[sl] = a
        return out

    def add(self, field, color, sl=np.s_[:, :]):
        ab = -np.log(np.clip(np.array(color, np.float32) / 255, .02, .995))
        self.D[sl] += field[..., None] * ab

    def glow(self, d, color, k=1.0, soft=0.0):
        """燈火、月光：疊在最上層的亮色。"""
        m = self.mask(d, .1) if isinstance(d, (str, list)) else d
        if soft:
            m = self.blur(m, soft * self.k * self.s)
        self.glows.append((np.clip(m * k, 0, 1), np.array(color, np.float32) / 255))

    # ---- 三種筆法 ----
    def knock(self, d, rough=.35, clip=None, amt=1.0, paper=None):
        """留白：把後面的景物擋住，並墊上紙色。"""
        if isinstance(d, (str, list)):
            m, sl = self._mask(d, rough)
            if sl is None:
                return
        else:
            m, sl = d, np.s_[:, :]
        if clip is not None:
            m = m * clip[sl]
        self.D[sl] *= (1 - amt * m)[..., None]
        self.P[sl] = np.maximum(self.P[sl], m * amt)
        if paper is not None:
            c = np.array(paper, np.float32) / 255
            self.paper[sl] += (c - self.paper[sl]) * m[..., None]

    def wash(self, d, color, k=.8, edge=.7, var=.55, bleed=.0, grad=None, rough=.35, clip=None):
        """渲染。grad=(角度, 起, 迄)：角度 90 由上到下。"""
        u = self.k * self.s
        if isinstance(d, (str, list)):
            m, sl = self._mask(d, rough, 2.7 * u * max(.0, bleed) + 1)
            if sl is None:
                return
        else:
            m, sl = d, np.s_[:, :]
        ring = np.clip(m - self.blur(m, .9 * u), 0, 1)
        f = m * (1 - var + 2 * var * (.62 * self.big[sl] + .38 * self.mid[sl])) * .82
        if grad:
            a, g0, g1 = grad
            c, s = math.cos(math.radians(a)), math.sin(math.radians(a))
            pr = self.xx[sl] * c + self.yy[sl] * s
            sel = pr[m > .5]
            if sel.size:
                lo, hi = sel.min(), sel.max()
                t = np.clip((pr - lo) / max(1, hi - lo), 0, 1)
                f = f * (g0 + (g1 - g0) * t)
                ring = ring * (.35 + .65 * (g0 + (g1 - g0) * t))
        f = f + edge * ring * (.4 + 1.1 * self.mid[sl])
        f = f * (.80 + .40 * self.grain[sl])
        if bleed:
            f = f * .85 + self.blur(m, bleed * u) * .22 * (.3 + self.big[sl])
        if clip is not None:
            f = f * clip[sl]
        self.add(f * k, color, sl)

    def _brush(self, dr, pts, w, dry, taper, wob, o):
        p = self.px(pts) - o
        seg = np.hypot(*np.diff(p, axis=0).T)
        L = seg.sum()
        if L < 1:
            return
        t = np.concatenate([[0], np.cumsum(seg)]) / L
        n = max(4, int(L / max(1.6, w * .22)))
        n = min(n, 420)
        tt = np.linspace(0, 1, n)
        x, y = np.interp(tt, t, p[:, 0]), np.interp(tt, t, p[:, 1])
        kn = max(2, int(L / (self.k * self.s * 5)) + 2)
        nz = np.interp(tt, np.linspace(0, 1, kn), self.r.normal(0, 1, kn))
        nw = np.interp(tt, np.linspace(0, 1, kn + 1), self.r.normal(0, 1, kn + 1))
        dx, dy = np.gradient(x), np.gradient(y)
        q = np.hypot(dx, dy) + 1e-6
        nx, ny = -dy / q, dx / q
        x, y = x + nx * nz * wob, y + ny * nz * wob
        a, b = taper
        pr = np.minimum(a + (1 - a) * np.clip(tt / .12, 0, 1), b + (1 - b) * np.clip((1 - tt) / .3, 0, 1))
        hw = np.maximum(.45, w / 2 * pr * (1 + .24 * np.clip(nw, -1.6, 1.6)))
        lx, ly, rx, ry = x + nx * hw, y + ny * hw, x - nx * hw, y - ny * hw
        v = np.clip(228 - 70 * tt * dry + 16 * nw, 90, 255).astype(int)
        for i in range(n - 1):
            dr.polygon([(lx[i], ly[i]), (lx[i + 1], ly[i + 1]), (rx[i + 1], ry[i + 1]), (rx[i], ry[i])], fill=int(v[i]))
            if hw[i] > 1.4:
                h = hw[i] * .98
                dr.ellipse([x[i] - h, y[i] - h, x[i] + h, y[i] + h], fill=int(v[i]))
        # 飛白：乾筆拖出的空隙
        if dry > 0 and w > 3:
            for _ in range(int(w * .42 * dry) + 1):
                o = self.r.uniform(-.92, .92)
                s0 = self.r.beta(2.4, 1.3) * .85
                s1 = min(1, s0 + self.r.uniform(.06, .34))
                i0, i1 = int(s0 * n), max(int(s0 * n) + 2, int(s1 * n))
                q = [(x[i] + nx[i] * hw[i] * o, y[i] + ny[i] * hw[i] * o) for i in range(i0, min(n, i1))]
                if len(q) > 1:
                    dr.line(q, fill=int(self.r.uniform(0, 90)), width=max(1, int(w * self.r.uniform(.05, .13))))

    def ink(self, d, w=1.6, c=INK, k=.95, dry=.5, taper=(.55, .2), wob=.10, clip=None):
        """毛筆線。w 為作畫單位的筆寬。"""
        u = self.k * self.s
        subs = flatten(d)
        sl = self.region(*[p for p, _ in subs], m=w * u + wob * u * 3 + 2) if subs else None
        if sl is None:
            return
        o = np.array([sl[1].start, sl[0].start])
        im = Image.new('L', (sl[1].stop - o[0], sl[0].stop - o[1]), 0)
        dr = ImageDraw.Draw(im)
        for pts, closed in subs:
            self._brush(dr, pts, w * u, dry, (.85, .7) if closed else taper, wob * u, o)
        a = self.blur(np.asarray(im, np.float32) / 255, .55)
        a = a * (.74 + .42 * self.mid[sl]) * (.86 + .28 * self.grain[sl])
        if clip is not None:
            a = a * clip[sl]
        self.add(a * k, c, sl)

    def dabs(self, pts, size, c=INK, k=.8, ar=.55, ang=None, spread=40, clip=None):
        """點：pts 為 [(x,y)]；size 為單位長，可給 (小, 大)。"""
        if not len(pts):
            return
        lo, hi = size if isinstance(size, tuple) else (size * .7, size * 1.3)
        sl = self.region(pts, m=hi * self.k * self.s)
        if sl is None:
            return
        o = np.array([sl[1].start, sl[0].start])
        im = Image.new('L', (sl[1].stop - o[0], sl[0].stop - o[1]), 0)
        dr = ImageDraw.Draw(im)
        base = self.px(pts) - o
        th = np.linspace(0, 2 * math.pi, 11)[:-1]
        for i, (x, y) in enumerate(base):
            L = self.r.uniform(lo, hi) * self.k * self.s / 2
            a0 = ang[i] if isinstance(ang, (list, np.ndarray)) else (self.r.uniform(0, 180) if ang is None else ang)
            a = math.radians(a0 + self.r.uniform(-spread, spread))
            ex, ey = L * np.cos(th), L * ar * np.sin(th) * (1 - .35 * np.cos(th))
            c_, s_ = math.cos(a), math.sin(a)
            dr.polygon([(x + p * c_ - q * s_, y + p * s_ + q * c_) for p, q in zip(ex, ey)],
                       fill=int(self.r.uniform(120, 255)))
        a = self.blur(np.asarray(im, np.float32) / 255, .5)
        a = a * (.72 + .5 * self.mid[sl])
        if clip is not None:
            a = a * clip[sl]
        self.add(a * k, c, sl)

    def splash(self, n, c, size=(.2, .9), area=None, k=.5):
        x0, y0, x1, y1 = area or (0, 0, self.w, self.h)
        self.dabs([(self.r.uniform(x0, x1), self.r.uniform(y0, y1)) for _ in range(n)], size, c, k, ar=.9)

    # ---- 輸出 ----
    def rgb(self, paper=(255, 255, 255), fibre=0.0):
        base = np.ones((self.H, self.W, 3), np.float32) * np.array(paper, np.float32) / 255
        if fibre:
            base *= (1 - fibre * .5 + fibre * (self.grain * .6 + self.big * .4))[..., None]
        return np.clip(base * np.exp(-self.D), 0, 1)

    def save(self, path, size, paper=None, quality=86):
        if paper:
            a = self.rgb(paper, .05)
            im = Image.fromarray((a * 255 + .5).astype(np.uint8))
        else:
            T = np.exp(-self.D)
            tm = T.min(2)
            al = 1 - (1 - self.P) * tm
            pm = T * self.paper * self.P[..., None] + (1 - self.P)[..., None] * (T - tm[..., None])
            for gm, gc in self.glows:
                pm = pm * (1 - gm[..., None]) + gc * gm[..., None]
                al = al * (1 - gm) + gm
            pm = (np.dstack([pm, al]) * 255).astype(np.float32)     # 預乘後縮圖，避免透明邊緣發黑
            ch = [Image.fromarray(pm[..., i]).resize(size, Image.LANCZOS) for i in range(4)]
            q = np.stack([np.asarray(c) for c in ch], 2)
            A = np.clip(q[..., 3:], 0, 255)
            rgb = np.clip(q[..., :3] / np.maximum(A / 255, .004), 0, 255)
            im = Image.fromarray((np.dstack([rgb, A]) + .5).clip(0, 255).astype(np.uint8), 'RGBA')
        if im.size != size:
            im = im.resize(size, Image.LANCZOS)
        im.save(path, 'WEBP', quality=quality, method=6, alpha_quality=88)
