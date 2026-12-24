"""寫意筆法庫：大筆飛白、濕筆渲染、破墨、斷續輪廓、一筆葉、沒骨花、蠟染留白、皴筆山石……

跟題材無關，任何專案要畫水墨都從這裡拿：from xieyi import *
**以後有新的筆法、新的作畫方法，一律加進這個檔**，並在 README 的「筆法一覽」補一列、
在 samples.py 補一格，重跑 python tools/vietnam_ink/samples.py 更新樣張。
"""
from motifs import *

PAPER = (250, 245, 233)
CLAY = (150, 84, 52)
CREAM_ = (238, 220, 178)
SHADE = (112, 120, 122)
DEEP = (40, 58, 62)
TURMERIC = (232, 176, 52)
SNOW_SHADE = (120, 146, 168)   # 雪的背光面


# ---- 筆法 ----
def brush(g, d, w, c=INK, k=.9, dry=.5, wet=.3, clip=None):
    """大筆：w=(起, 中, 收) 的筆寬。每根筆毛各自帶墨，越到收筆越乾，露出飛白。"""
    w = w if isinstance(w, tuple) else (w * .6, w, w * .35)
    u = g.k * g.s
    subs = flatten(d)
    sl = g.region(*[p for p, _ in subs], m=max(w) * u + 4)
    if sl is None:
        return
    o = np.array([sl[1].start, sl[0].start])
    im = Image.new('L', (sl[1].stop - o[0], sl[0].stop - o[1]), 0)
    dr = ImageDraw.Draw(im)
    for pts, _ in subs:
        p = g.px(pts) - o
        seg = np.hypot(*np.diff(p, axis=0).T)
        L = seg.sum()
        if L < 2:
            continue
        t = np.concatenate([[0], np.cumsum(seg)]) / L
        n = int(np.clip(L / 3, 8, 260))
        tt = np.linspace(0, 1, n)
        x, y = np.interp(tt, t, p[:, 0]), np.interp(tt, t, p[:, 1])
        dx, dy = np.gradient(x), np.gradient(y)
        q = np.hypot(dx, dy) + 1e-6
        nx, ny = -dy / q, dx / q
        kn = max(3, int(L / (u * 9)) + 2)
        wob = np.interp(tt, np.linspace(0, 1, kn), g.r.normal(0, .09, kn))
        e = np.where(tt < .45, tt / .45, (tt - .45) / .55)
        e = np.where(tt < .45, np.sin(e * math.pi / 2), 1 - np.cos(e * math.pi / 2))      # 筆寬圓轉，不出稜角
        hw = np.where(tt < .45, w[0] + (w[1] - w[0]) * e, w[1] + (w[2] - w[1]) * e) * u / 2 * (1 + wob)
        cap = np.sqrt(np.clip(np.minimum(tt * L, (1 - tt) * L) / (max(w) * u * .35 + 1), 0, 1))
        hw = np.maximum(hw * (.35 + .65 * cap), .5)
        nb = max(3, int(hw.max() * 2 / 1.7))
        side = g.r.choice((-1, 1))
        for b in np.linspace(-1, 1, nb):
            load = 205 + 45 * b * side + g.r.normal(0, 14)
            kk = max(4, int(L / (u * 5)) + 3)
            gap = np.interp(tt, np.linspace(0, 1, kk), g.r.random(kk))
            hold = 1 - dry * (.10 + .95 * tt ** 1.6) * (.55 + .6 * abs(b))
            bx, by = x + nx * hw * b, y + ny * hw * b
            v = np.where(gap < hold, load * (1 - .22 * tt), load * .10)
            lw = max(1, int(round(hw.max() * 2 / nb + 1)))
            for i in range(n - 1):
                dr.line([(bx[i], by[i]), (bx[i + 1], by[i + 1])], fill=int(np.clip(v[i], 0, 255)), width=lw)
    a = np.asarray(im, np.float32) / 255
    a = g.blur(g.warp(a, .10 * u, sl), .7)
    rim = np.clip(a - g.blur(a, .8 * u), 0, 1)
    a = a * (.62 + .62 * g.mid[sl]) * (.84 + .32 * g.grain[sl]) + rim * .35
    if wet:
        a = a * (1 - .25 * wet) + g.blur(a, 1.5 * u) * wet * (.4 + .8 * g.big[sl])
    if clip is not None:
        a = a * clip[sl]
    g.add(a * k, c, sl)


def wet(g, d, c, k=.7, bleed=1.6, clip=None, grad=None, rough=.8, var=.85, edge=.32):
    """濕筆渲染：邊緣暈開、濃淡不勻。"""
    g.wash(d, c, k, edge=edge, var=var, bleed=bleed, grad=grad, rough=rough, clip=clip)


def drop(g, x, y, r, c=INK, k=.6, clip=None, ry=None):
    """破墨：趁濕點一滴濃的進去，邊緣散開。"""
    m = g.blur(g.mask(ell(x, y, r, ry), 1.2), r * .55 * g.k * g.s)
    g.wash(m, c, k, edge=0, var=.9, clip=clip)


def line(g, d, w=1.1, c=INK, k=1.0, dry=.35, clip=None):
    """輪廓：有提按，故意不描滿。"""
    brush(g, d, (w * .5, w * 1.25, w * .3), c, k, dry, .12, clip)


def under(g, x, y, w, c=SHADE, k=.34):
    """器物腳下的一筆淡墨。"""
    brush(g, f'M{x-w} {y}q{w*.8} 3 {w*2.1} -.6', (4, 9, 2), c, k, .8, .7)


def leaf(g, x, y, L, a, w=.34, c=LEAF, bend=.12, vein=True, k=1.0):
    """一筆葉：先淡彩，再趁濕壓半邊濃墨，葉脈隨意勾幾筆。"""
    with g.at(x, y, 1, a):
        brush(g, f'M0 0Q{L*.5} {-L*bend} {L} 0', (L * .05, L * w, L * .02), c, .72 * k, .25, .5)
        e = g.r.choice((-1, 1))
        brush(g, f'M{L*.04} 0Q{L*.45} {-L*bend+e*L*w*.42} {L*.93} 0', (L * .03, L * w * .55, L * .02), INK, .62 * k, .55, .5)
        if vein:
            line(g, f'M{-L*.08} 0Q{L*.5} {-L*bend} {L*.98} 0', .75, INK, .85, .6)
            s = ''.join(f'M{L*t+g.r.normal(0,.6):.1f} {-L*bend*2*t*(1-t):.1f}q{L*.07:.1f} {q*L*w*.10:.1f} {L*.15:.1f} {q*L*w*.30:.1f}'
                        for t in (.24, .44, .63) for q in (-1, 1))
            g.ink(s, .34, INK, .5, .7, (.8, .1))


def mist(g, x, y, rx, ry, c=SHADE, k=.13):
    """背後一片淡墨，把主體托出來。"""
    m = g.blur(g.mask(ell(x, y, rx, ry), 6), 9 * g.k) * (.25 + 1.1 * g.big)
    g.wash(m, c, k, edge=0, var=.9)


def steam(g, xs, y, h=26):
    for i, x in enumerate(xs):
        brush(g, f'M{x} {y}q{-6+3*(i%2)}-{h*.25} 0-{h*.5}t{2-i}-{h*.5}', (1.2, 3.4, .6), SHADE, .26, .7, .9)


def chop(g, x, y, x2, y2, gap=6):
    for i in (0, 1):
        d = f'M{x+i*gap} {y+i*2}L{x2+i*gap*1.7} {y2+i*3.2}'
        g.knock([(x+i*gap-1, y+i*2), (x2+i*gap*1.7-1.4, y2+i*3.2), (x2+i*gap*1.7+1.4, y2+i*3.2), (x+i*gap+1, y+i*2)], .1)
        brush(g, d, (1.7, 2.3, 3.0), (92, 56, 38), 1.0, .3, .08)


def bowl(g, x, y, r, h, c=INDIGO, ry=.30, foot=.42, k=.55):
    """碗：左邊受光留白，右邊一筆暗面，青花幾筆帶過。回傳碗口的遮罩。"""
    b = r * ry
    d = f'M{x-r} {y}C{x-r*.96} {y+h*.62} {x-r*.62} {y+h*.95} {x-r*foot} {y+h}H{x+r*foot}C{x+r*.62} {y+h*.95} {x+r*.96} {y+h*.62} {x+r} {y}A{r} {b} 0 0 1 {x-r} {y}Z'
    under(g, x + 4, y + h + 1, r * .8)
    g.knock(d, .3)
    m = g.mask(d, .3)
    wet(g, d, SHADE, .20, 0, edge=.2)
    brush(g, f'M{x+r*.86} {y+h*.16}Q{x+r*.72} {y+h*.72} {x+r*.12} {y+h*.93}', (r * .10, r * .34, r * .12), c, k, .55, .7, m)
    brush(g, f'M{x-r*.90} {y+h*.40}Q{x-r*.1} {y+h*.92} {x+r*.86} {y+h*.42}', (1.6, 3.4, 1.0), c, .95, .6, .35, m)
    for t in (-.62, -.34, -.04, .27, .56):
        q = y + h * (.60 - .22 * t * t) + b * .35
        brush(g, f'M{x+r*t-3.4} {q+2}q3.400-7 6.800 0', (1.0, 2.2, .5), c, .85, .5, .25, m)
        g.dabs([(x + r * t, q + 3.4)], (1.4, 2.2), c, .9, .8)
    line(g, f'M{x-r} {y+1}C{x-r*.96} {y+h*.62} {x-r*.62} {y+h*.95} {x-r*foot} {y+h}', 1.5)
    line(g, f'M{x+r} {y+1}C{x+r*.96} {y+h*.62} {x+r*.70} {y+h*.90} {x+r*.5} {y+h*.98}', 1.9)
    line(g, f'M{x-r*foot} {y+h+.6}q{r*foot} 3 {r*foot*2} 0', 1.6)
    return m


def rim(g, x, y, r, ry=.30, w=1.5, c=INK):
    b = r * ry
    line(g, f'M{x-r} {y+.4}A{r} {b} 0 0 1 {x+r*.55} {y-b*.83}', w, c)
    line(g, f'M{x+r} {y-.6}A{r} {b} 0 0 1 {x-r*.96} {y+b*.2}', w * 1.25, c)


def filling(g, x, y, r, c, k=.6, ry=.30):
    d = ell(x, y, r, r * ry)
    g.knock(d, .2)
    m = g.mask(d, .2)
    wet(g, d, c, k, 0, edge=.4)
    brush(g, f'M{x-r*.95} {y-1}A{r*.95} {r*ry*.95} 0 0 1 {x+r*.8} {y-r*ry*.55}', (2, 5, 1), c, .5, .3, .8, m)
    return m


def noodles(g, x, y, r, n, m, c=(246, 236, 212), ry=.30, vert=1.0):
    """麵線：淡色粗筆一束一束，旁邊帶一絲墨。"""
    for i in range(n):
        a, q = g.r.uniform(-.72, .50) * r, g.r.uniform(-.7, .75) * r * ry * vert
        l = g.r.uniform(.35, .7) * r
        s = f'M{x+a:.1f} {y+q:.1f}q{l*.3:.1f} {g.r.uniform(-7,1):.1f} {l*.6:.1f} {g.r.uniform(-2,2):.1f}t{l*.5:.1f} {g.r.uniform(-3,3):.1f}'
        mk = g.mask([(x+a, y+q), (x+a+l*.5, y+q-2.4), (x+a+l, y+q+1), (x+a+l*.5, y+q+1.6)], .4)
        g.knock(mk * m, amt=.55)
        g.ink(s, 1.7, c, .8, .1, clip=m)
        g.ink(s, .42, BROWN, .75, .7, (.6, .1), clip=m)


def herbs(g, pts, s=1.0, clip=None):
    for x, y in pts:
        for a in g.r.uniform(-160, 20, 4):
            with g.at(x, y, s, a):
                brush(g, 'M0 0q3-1.600 7 0', (.6, 3.4, .3), LEAF, 1.1, .25, .25, clip)
                g.ink('M0 0q3-1.200 6.500 0', .35, INK, .7, .4, (.8, .1), clip=clip)


def branch(g, d, w=(5, 3.4, 1.2), c=(74, 60, 52)):
    brush(g, d, w, c, .95, .75, .3)
    p = flatten(d)[0][0]
    for i in range(2, len(p) - 1, 4):
        g.dabs([(p[i][0] + g.r.normal(0, 1), p[i][1] + g.r.normal(0, 1))], (1.6, 3.2), INK, .7, .6)


def blossoms(g, pts, c=ROUGE, s=1.0):
    """沒骨花：一瓣一點，花心濃墨點。"""
    for x, y in pts:
        a0 = g.r.uniform(0, 72)
        for i in range(5):
            with g.at(x, y, s, a0 + i * 72):
                brush(g, 'M1.200 0L7.500 0', (2, 6.4, 3.2), c, .72, .15, .5)
        g.ink(''.join(f'M{x} {y}l{3.4*s*math.cos(t):.1f} {3.4*s*math.sin(t):.1f}' for t in np.linspace(0, 6.2, 8)), .35, INK, .8, .2)
        g.dabs([(x + 3.8 * s * math.cos(t), y + 3.8 * s * math.sin(t)) for t in np.linspace(0, 6.2, 8)], 1.0, INK, .9, .9)


def lift(g, d, w, clip=None, amt=.9):
    """蠟染：把已經上的顏色洗掉，露出紙。"""
    keep = g.D.copy(); g.D = np.zeros_like(keep); g.ink(d, w, (20, 20, 20), 1, .15, clip=clip)
    a = np.clip(g.D[..., 0] / 1.6, 0, 1); g.D = keep * (1 - amt * a[..., None])


def lotus(g, x, y, s=1.0, c=(236, 150, 150)):
    with g.at(x, y, s):
        for a, L, k in ((-82, 20, .8), (82, 20, .8), (-54, 24, .9), (54, 24, .9), (-26, 26, 1), (26, 26, 1), (0, 27, 1.1)):
            with g.at(0, 0, 1, a):
                d = f'M0 0C-9 {-L*.35} -6 {-L*.8} 0 {-L} 6 {-L*.8} 9 {-L*.35} 0 0Z'
                g.knock(d, .3); wet(g, d, c, .5 * k, 0, edge=.4); brush(g, f'M0 {-L}Q1 {-L*.75} 0 {-L*.5}', (2, 7, 1), ROUGE, .7 * k, .5, .9, g.mask(d, .2)); line(g, f'M0 0C-9 {-L*.35} -6 {-L*.8} 0 {-L} 6 {-L*.8} 9 {-L*.35} 0 0', .75)


def orchid(g, x, y, a=0, s=1.0):
    with g.at(x, y, s, a):
        for q, L in ((-90, 13), (-20, 13), (200, 13), (42, 12), (138, 12)):
            with g.at(0, 0, 1, q): d = f'M0 0C{L*.3}-6 {L}-5 {L+1} 0 {L} 5 {L*.3} 6 0 0Z'; g.knock(d, .3); wet(g, d, (240, 214, 214), .6, 0, edge=.7); brush(g, f'M1 0H{L*.7}', (1, 4, .5), ROUGE, .55, .5, .7); line(g, d[:-1], .7)
        wet(g, ell(0, 2, 3, 3.4), GAMBOGE, 1.1, .2); g.dabs([(0, 2), (1, 4)], 1.4, ROUGE, 1.2, .8)


# ---- 山石：照著稜線畫 ----
def crest(g, m, x0, x1, step=1.5):
    """遮罩的上緣 → 一條可以下筆的稜線。"""
    out = []
    for x in np.arange(x0, x1, step):
        c = np.where(m[:, min(g.W - 1, int(x * g.k))] > .5)[0]
        if len(c):
            out.append((float(x), c[0] / g.k))
    return out


def hill(g, sil, base, near=1.0, green=JADE, blue=INDIGO, n=300, foot=.35):
    """照著稜線畫一座石山：淡彩打底、陰面壓墨、皴筆、苔點，山腳化進霧裡。"""
    r = g.r
    xs, ys = np.array(sil).T
    bx, by = np.array(base).T
    lo = lambda x: float(np.interp(x, bx, by))
    top = lambda x: float(np.interp(x, xs, ys))
    poly = list(sil) + list(base)[::-1]
    g.knock(poly, .4)
    m = g.mask(poly, .5)
    col = np.arange(g.W) / g.k
    b_, t_ = np.interp(col, bx, by) * g.k, np.interp(col, xs, ys) * g.k
    fade = np.clip((b_[None] - g.yy) / np.maximum(1, (b_ - t_)[None] * foot), 0, 1) ** .8
    wet(g, m * fade, green, .72 * near); wet(g, m * g.blur(g.big, 6) * fade, blue, .75 * near)
    for _ in range(int(9 * near + 3)):                       # 大塊的陰面
        x = r.uniform(xs[0], xs[-1]); y, q = top(x), lo(x)
        if q - y > 8:
            brush(g, f'M{x} {y+1}q{r.normal(0,4):.1f} {(q-y)*.4:.1f} {r.normal(0,7):.1f} {(q-y)*.85:.1f}', (3, r.uniform(8, 17), 5), INK if r.random() < .5 else blue, .50 * near, .7, .8, m * fade)
    S, T, P, Q = '', '', [], []
    for i in range(int(n * near)):
        x = r.uniform(xs[0], xs[-1]); y, q = top(x), lo(x); d = q - y
        if d < 5:
            continue
        z, L = y + d * r.beta(1, 1.9) * .9, min(d * .3, r.uniform(3, 10))
        t = f'M{x:.1f} {z:.1f}q{r.normal(0,.8):.1f} {L*.5:.1f} {r.normal(0,1.6):.1f} {L:.1f}'
        if i % 3: S += t
        else: T += t
        (P if i % 2 else Q).append((x, y + d * r.beta(.7, 3) * .9))
    g.ink(S, .55, INK, .62 * near, .8, (.8, .1), clip=m * fade)
    if T: g.ink(T, 1.3, INK, .50 * near, .9, (.9, .1), clip=m * fade)
    g.dabs(Q, (1.2, 3.2), LEAF, .8 * near, .6, clip=fade); g.dabs(P, (.9, 2.4), INK, .75 * near, .6, clip=fade)
    line(g, list(sil), .7 + 1.0 * near, INK, .45 + .55 * near, .6)


def smooth(p, n=90):
    """點 → 圓順的曲線（Catmull-Rom）。"""
    p = np.array([p[0]] + list(p) + [p[-1]], float)
    out = []
    for i in range(1, len(p) - 2):
        for t in np.linspace(0, 1, max(4, n // len(p)), endpoint=False):
            a, b, c, d = p[i - 1:i + 3]
            out.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return np.array(out + [p[-2]])


def flow(g, sx, sy, seed, octaves=5):
    """拉長的墨紋：墨順著石壁往下流的濃淡。sx、sy 是紋路的寬與長。"""
    r = np.random.default_rng(seed)
    out, amp = np.zeros((g.H, g.W), np.float32), 1.0
    for o in range(octaves):
        h, w = int(g.H / (sy * g.k) * 2 ** o) + 3, int(g.W / (sx * g.k) * 2 ** o) + 3
        out += np.asarray(Image.fromarray(r.random((h, w)).astype(np.float32)).resize((g.W, g.H), Image.BICUBIC)) * amp
        amp *= .55
    lo, hi = np.percentile(out[::4, ::4], (2, 98))
    return np.clip((out - lo) / (hi - lo), 0, 1)


def cliff(g, edge, mist, seed=1, dark=1.0, foot=70, close=None, folds=(), n=120, green=JADE, blue=INDIGO):
    """潑墨巨岩：整片潑墨，讓水把墨往下推，留出水痕；再用幾筆長皴定結構。

    edge 是受光那一側的輪廓（由上到下），close 是把形狀圍起來的其餘各點；mist 是化進水氣的高度。
    folds＝[(路徑, 筆寬, 濃度)] 是山體的大轉折。畫整個螢幕高的岩石用這個，小山用 hill。"""
    k = g.k
    m = g.mask(list(edge) + list(close or []), 1.8)
    fade = np.clip((mist - g.yy / k) / foot, 0, 1) ** 1.3
    big, small = g.fbm(26 * k, 5), g.fbm(9 * k, 5)
    a, b = flow(g, 26, 190, seed), flow(g, 5, 60, seed + 1)
    v = .50 * a + .34 * big + .22 * small
    lo, hi = np.percentile(v[m > .5], (4, 96))
    v = np.clip((v - lo) / (hi - lo), 0, 1)
    pool = v ** 1.7
    cut = np.clip((flow(g, 9, 150, seed + 3, 4) - .62) * 4, 0, 1) * (.35 + .65 * small)
    rim = np.clip(m * (1 - g.blur(m, 5 * k)) * 2, 0, 1)
    f = m * fade
    g.add(f * (.07 + 1.12 * pool + .24 * b * v + .5 * rim * (.4 + v)) * (1 - .82 * cut) * (.76 + .48 * g.grain) * dark, INK)
    g.add(f * (1 - pool) * (.2 + .8 * big) * .52, green)
    g.add(f * (.15 + .85 * small) * (1 - .6 * pool) * .5, blue)
    g.add(f * np.clip(small - .74, 0, 1) * 1.3, OCHRE)
    for d, w, kk in folds:                                     # 轉折：一邊濃、一邊化開
        old = g.D.copy()
        brush(g, d, w, INK, kk, .5, .6, f)
        dl = g.D - old
        g.D = old + np.stack([g.blur(dl[..., c], 2.4 * k) for c in range(3)], -1) * .75 + dl * .3
    # 長披麻皴：用極細長的墨紋當筆毛，只在幾條帶狀的地方出現，像大筆乾擦下來
    hair = np.clip((flow(g, .9, 46, seed + 5, 3) - .52) * 3.4, 0, 1)
    band = np.clip((flow(g, 13, 120, seed + 6, 3) - .44) * 3, 0, 1)
    g.add(f * hair * band * (.45 + .8 * v) * .85 * dark, INK)
    p = np.array(edge)
    for i in range(n // 12):                                   # 少數幾筆重的，從轉折處拉下來
        a = p[g.r.integers(len(p) // 8, len(p) * 3 // 4)]
        L = g.r.uniform(26, 70)
        brush(g, f'M{a[0]+g.r.uniform(6,60):.1f} {a[1]:.1f}q{g.r.normal(-2,2):.1f} {L*.5:.1f} {g.r.normal(-2,3):.1f} {L:.1f}', (2.4, g.r.uniform(3, 6), .6), INK, .5, 1.0, .6, f)
    return f


def moss(g, x, y, r, n=90, c=LEAF):
    """崖上一叢：先一片淡彩，再堆墨點，樹幹從石縫伸出來。"""
    g.ink(f'M{x+r*.9} {y+r*.55}Q{x+r*.2} {y+r*.2} {x-r*.5} {y-r*.1}M{x+r*.3} {y+r*.25}q{-r*.1} {-r*.5} {-r*.3} {-r*.7}', 1.0 + r * .06, INK, .9)
    wet(g, ell(x, y - r * .2, r * 1.15, r * .55), c, .4, 2.5)
    q = [(x + g.r.normal(0, r * .8), y - r * .2 + g.r.normal(0, r * .34)) for _ in range(n)]
    g.dabs(q, (1.6, 4.0), INK, .78, .5, ang=0)
    g.dabs(q[::3], (1.5, 3.4), c, .8, .5, ang=0)


def crag(pts, rough=.16, seed=1, depth=5):
    """幾個轉折點 → 斷裂的岩壁輪廓：中點錯位，愈分愈細。圓順的 smooth 會變成鼻子和饅頭，岩石用這個。"""
    r = np.random.default_rng(seed)
    p = np.array(pts, float)
    for _ in range(depth):
        a, b = p[:-1], p[1:]
        d = b - a
        mid = (a + b) / 2 + np.stack([-d[:, 1], d[:, 0]], 1) * r.normal(0, rough, (len(d), 1))
        q = np.empty((len(p) + len(mid), 2)); q[::2], q[1::2] = p, mid
        p = q
    return [tuple(v) for v in p]


def rocks(g, rows, foot=.55, green=JADE, blue=INDIGO):
    """成群的潑墨小岩（輿圖、遠景用）：後面的先畫，前面的把它遮住，山腳都化進霧裡。

    rows＝[(中心, 山腳, 寬, 高, 濃度)]。大到半個螢幕的單一岩石改用 cliff。"""
    k = g.k
    a, b, small = flow(g, 9, 44, 31), flow(g, 1.5, 24, 32, 4), g.fbm(5 * k)
    for n, (x, y, w, h, dark) in enumerate(sorted(rows, key=lambda q: q[1])):
        t = ((-.5, 0), (-.45, .42), (-.33, .74), (-.14, .95), (.05, 1), (.22, .86), (.36, .58), (.45, .30), (.5, 0)) if n % 2 else ((-.5, 0), (-.40, .30), (-.30, .66), (-.12, .84), (.02, 1), (.18, .96), (.34, .70), (.44, .40), (.5, 0))
        f = 1 if n % 3 else -1
        sl = np.s_[max(0, int((y - h * 1.3) * k)):max(1, int((y + 3) * k)), max(0, int((x - w * .8) * k)):max(1, int((x + w * .8) * k))]
        m = g.mask(crag([(x + f * u * w, y - v * h) for u, v in t], .09, n + 5, 4), .5)[sl]
        fade = np.clip((y - g.yy[sl] / k) / (h * foot), 0, 1) ** 1.5
        g.D[sl] *= (1 - .92 * m * np.clip(fade * 1.5, 0, 1))[..., None]
        rim = np.clip(m - g.blur(m, 1.6 * k), 0, 1)
        v = np.clip(.62 * a[sl] + .5 * small[sl] - .12, 0, 1)
        g.add(m * fade * (.12 + 1.0 * v ** 1.6 + .55 * np.clip(b[sl] - .52, 0, 1) * 3 + .9 * rim) * dark, INK, sl)
        g.add(m * fade * (1 - v) * .75 * dark, green, sl); g.add(m * fade * small[sl] * .45 * dark, blue, sl)


def far_hill(g, top, base, foot, c=SHADE, k=.2, soft=1.0):
    """化霧遠山：只有一片淡墨，邊緣濕、山腳全化掉。"""
    top = [tuple(p) for p in top]
    m = g.mask(top + [(top[-1][0], base), (top[0][0], base)], .5)
    f = np.clip((base - g.yy / g.k) / foot, 0, 1) ** 1.2
    g.add((g.blur(m, soft * g.k) * .75 + g.blur(m, 5 * g.k) * .25) * f * (.55 + .8 * g.big), c)


def sail(g, x, y, s=1.0, c=(206, 52, 30), shade=True):
    """沒骨小帆：三面帆各一筆，不勾邊；船身一筆濃墨。(x, y) 是水線正中。"""
    with g.at(x, y, s):
        for q, h, w in ((-19, 32, 14), (0, 50, 19), (20, 35, 14)):
            d = f'M{q-w*.4} -4Q{q-w*.75} {-h*.6} {q+w*.1} {-h}Q{q+w*.85} {-h*.6} {q+w*.55} -5Z'
            g.knock(d, .8); wet(g, d, c, 1.6, .5, var=.6, edge=.25)
        brush(g, 'M-34-4Q0 8 34-6', (5, 9, 4), INK, 1.3, .3, .2)
        if shade:
            for q, w, k in ((16, 17, .5), (27, 10, .3)): brush(g, f'M{-w} {q}Q0 {q+2} {w} {q-1}', (1, 6, 1), c, k, .8, .9)


def light(g, draw, c, k=1.0, soft=0.0):
    """用毛筆畫光：draw 裡照平常下筆，畫出來的不是墨而是亮色。月光水痕、燈影、夜裡的霧都用這個。"""
    old = g.D
    g.D = np.zeros_like(old)
    draw()
    m = 1 - np.exp(-g.D[..., 0] * .8)
    g.D = old
    g.glow(m, c, k, soft)


def paddies(g, horizon, bottom, vx, seed=1, clip=None, sway=.10, gold=.7):
    """稻浪：不畫方格。先鋪一片濃淡不勻的金，再用長而乾的大筆順著風掃，愈遠愈細，最後留幾道田埂。

    vx 是遠處收攏的位置；sway 是起伏；clip 用來讓開河道。"""
    r = np.random.default_rng(seed)
    k, H = g.k, bottom - horizon
    clip = np.ones((g.H, g.W), np.float32) if clip is None else clip
    t = np.clip((g.yy / k - horizon) / H, 0, 1)
    m = clip * np.clip((g.yy / k - horizon) / 3, 0, 1)
    lay = flow(g, 130, 20, seed, 4)                              # 橫向拉長的濃淡：一浪一浪
    g.add(m * (.20 + .60 * lay) * (.45 + .55 * t), (238, 190, 84))
    g.add(m * np.clip(flow(g, 170, 26, seed + 1, 3) - .60, 0, 1) * 1.5, LEAF)
    g.add(m * np.clip(.42 - lay, 0, 1) * (.4 + .4 * t), OCHRE)
    wave = lambda x, y: H * sway * ((y - horizon) / H) * math.sin(x / g.w * 5.2 + y * .035 + seed)
    for i in range(330):                                         # 大筆：從遠到近，愈近愈長愈寬
        z = r.random() ** .72
        y = horizon + 2 + (H + 6) * z; L = g.w * r.uniform(.10, .34) * (.35 + .9 * z); x = r.uniform(-.2, 1.05) * g.w
        q = [(x + L * u, y + wave(x + L * u, y) - L * .05 * math.sin(math.pi * u)) for u in np.linspace(0, 1, 9)]
        c = ((240, 184, 66), (222, 164, 66), (150, 172, 92), (248, 214, 124), (172, 144, 72))[r.choice(5, p=(gold * .6, gold * .4, (1 - gold) * .4, (1 - gold) * .4, (1 - gold) * .2))]
        brush(g, q, (.5 + z, 1.4 + 6.5 * z, .4), c, .50 - .16 * z, 1.0, .5, m)
    s = ''
    for i in range(2600):                                        # 稻稈：成叢出現，不平均灑
        z = r.random() ** .6; x = r.uniform(0, g.w); y = horizon + H * z
        if g.big[min(g.H - 1, int(y * k)), min(g.W - 1, int(x * k))] < .52: continue
        h = 1 + 9 * z * z; y += wave(x, y); s += f'M{x:.1f} {y:.1f}q{.1*h:.1f}-{h*.6:.1f} {r.normal(.42,.16)*h:.1f}-{h:.1f}'
    g.ink(s, .5, (120, 92, 34), .6, .6, (.9, .05), clip=m)
    for i in range(7):                                           # 田埂：幾道就好
        z = (i + .6) / 7; y = horizon + H * z ** 1.7
        a, b = sorted(r.uniform(-.1, 1.1, 2)); b = max(b, a + .35)
        brush(g, [(x, y + wave(x, y) + (x - vx) * .02 * (-1) ** i) for x in np.linspace(a, b, 24) * g.w], (.5, 1 + 2.2 * z, .4), (84, 82, 42), .62, 1.0, .5, m)


def blades(g, y, h, n, clip=None, c=((226, 168, 52), LEAF, (190, 138, 48))):
    """近景稻叢：從下緣往上撇的長葉，三五根一束，尖端垂下幾粒穀。留幾處空，不要排成籬笆。"""
    x = -4.0
    while x < g.w:
        x += g.r.uniform(.4, 2.4) * g.w / n
        for _ in range(g.r.integers(3, 8)):
            L, a = h * g.r.uniform(.45, 1.1), g.r.normal(.32, .30)
            x0 = x + g.r.normal(0, h * .10)
            q = f'M{x0:.1f} {y}c{L*a*.10:.1f} {-L*.5:.1f} {L*a*.45:.1f} {-L*.98:.1f} {L*(a+.16):.1f} {-L*.80:.1f}'
            g.ink(q, h * .030, c[g.r.integers(3)], .95, .5, (.9, .05), clip=clip); g.ink(q, h * .010, INK, .45, .8, (.9, .05), clip=clip)
            if g.r.random() < .55:
                p = np.array(flatten(q)[0][0]); p = p[int(len(p) * .55):]
                g.dabs(p + g.r.normal(0, h * .012, p.shape) + [0, h * .012], (h * .020, h * .042), c[0], 1.1, .5, ang=60, spread=20); g.dabs(p[::3], (h * .012, h * .024), BROWN, .8, .5, ang=60, spread=20)


def skiff(g, x, y, s=1.0):
    """小舢舨遠看：船身一筆，坐著一個戴斗笠的人，一支槳。用在大畫裡當尺度，不搶主角。"""
    with g.at(x, y, s):
        brush(g, 'M-24 5Q0 9 24 4', (2, 6, 1), INK, .28, .9, .9)
        g.knock('M-25-7Q-12 0 0 0T25-8L17 3Q0 6-16 3Z', .4); brush(g, 'M-25-6Q-10 1.500 2 1T26-7', (2, 6.5, 1.4), (62, 48, 40), 1.25, .3, .2)
        brush(g, 'M3-3Q2-10 5-14', (7, 7, 4), (70, 88, 92), .95, .3, .4); brush(g, 'M6-11Q14-4 23 9', (.7, 1.2, .8), INK, 1, .2, .1)
        h = 'M-4-12L4.500-19.500 13-11.500Q4.500-9.500-4-12Z'; g.knock(h, .2); wet(g, h, (222, 182, 108), 1.0, .2); line(g, 'M-4.500-11.800L4.500-19.800 13.500-11.300', .9); line(g, 'M-4-12Q4.500-9.300 13-11.500', .8)


def canopy(g, limbs, leaves=(JADE, LEAF, (58, 88, 72)), r=17, n=60, hang=.35):
    """老樹樹冠：先畫枝，葉團沿著枝梢一路堆過去，連成一片，外緣才散成單片葉。limbs＝[(路徑, 起筆寬)]"""
    pts = []
    for d, w in limbs:
        p = np.array(flatten(d)[0][0]); brush(g, d, (w, w * .7, max(.8, w * .15)), (50, 44, 40), 1.0, .6, .3)
        pts += [tuple(v) for v in p[np.linspace(len(p) * .36, len(p) - 1, max(4, int(len(p) / 5))).astype(int)]]
    m = np.zeros((g.H, g.W), np.float32)
    for x, y in pts: m = np.maximum(m, g.mask(ell(x + g.r.normal(0, r * .3), y - r * .25, r * g.r.uniform(.9, 1.5), r * g.r.uniform(.5, .8)), 3))
    m = g.blur(m, r * .28 * g.k) * (.35 + .9 * g.mid)
    wet(g, m, leaves[0], .62, 0, edge=0); wet(g, m * g.blur(g.big, 4), INDIGO, .55, 0, edge=0); wet(g, m * np.clip(g.big - .5, 0, 1) * 2, INK, .6, 0, edge=0)
    for i, (x, y) in enumerate(pts):
        q = lambda k, e: [(x + g.r.normal(0, r * e), y - r * .25 + g.r.normal(0, r * e * .5)) for _ in range(k)]
        g.dabs(q(n, .75), (1.4, 3.8), leaves[i % 3], .75, .5, ang=70); g.dabs(q(n, .7), (1.2, 3.4), INK, .66, .5, ang=70); g.dabs(q(n // 5, 1.15), (1.4, 3), leaves[(i + 1) % 3], .7, .5, ang=70)
    s = ''
    for x, y in pts:
        if g.r.random() < hang:
            for _ in range(g.r.integers(1, 4)): L = g.r.uniform(.7, 2.0) * r; s += f'M{x+g.r.normal(0,r*.6):.1f} {y:.1f}q{g.r.normal(0,1.4):.1f} {L*.5:.1f} {g.r.normal(-1,2):.1f} {L:.1f}'
    g.ink(s, .5, INK, .5, .7, (.9, .05))


def snow_hill(g, pts, base, near=1.0, seed=1, foot=60, n=46):
    """雪山：借地為雪。先把天色壓一層淡墨，山體洗回紙白，只在石縫與陰面下筆，山腳化進霧裡。

    pts 是山脊的轉折點（由左到右，兩端要低到 base 附近，否則側邊會像被直切一刀）；foot 是化霧的高度。"""
    r, k = np.random.default_rng(seed), g.k
    yy = g.yy / k
    top = crag(pts, .10, seed, 5)
    xs, ys = np.array(top).T
    m = g.mask(top + [(xs[-1], base), (xs[0], base)], .5)
    fade = np.clip((base - yy) / foot, 0, 1) ** 1.1
    g.D *= (1 - m * np.clip(fade * 1.6, 0, 1) * .97)[..., None]
    ridge = np.interp(np.arange(g.W) / k, xs, ys)[None]
    dep = np.clip((yy - ridge) / np.maximum(8, base - ridge), 0, 1)
    v, h, s = flow(g, 16, 70, seed + 4), flow(g, 1.5, 30, seed + 5, 3), g.fbm(11 * k, 4)
    f = m * fade * near
    rock = np.clip((v * .65 + s * .5 - .60) * 3.2, 0, 1) * np.clip(dep * 3.4, 0, 1)      # 露出雪面的石壁
    g.add(f * rock * (.33 + .85 * h), INK); g.add(f * rock * .35, INDIGO)
    g.add(f * np.clip(s - .35, 0, 1) * dep * .34, SNOW_SHADE)
    peaks = pts[1:-1]
    for x, y in peaks:                                          # 皴：從山脊兩側往下掃，乾筆
        for _ in range(int(n / len(peaks))):
            a, L = r.choice((-1, 1)), r.uniform(8, 30)
            x0 = x + a * r.uniform(0, 16); y0 = float(np.interp(x0, xs, ys)) + r.uniform(1, 16)
            brush(g, f'M{x0:.1f} {y0:.1f}q{a*L*.16:.1f} {L*.5:.1f} {a*L*.42:.1f} {L:.1f}', (.6, r.uniform(1.2, 3.4), .4), INK, .5 * near, 1.0, .4, m * fade)
    brush(g, top, (1.0, 1.9, .8), INK, .85 * near, .75, .25)
    w = xs[-1] - xs[0]
    g.dabs([(x, float(np.interp(x, xs, ys)) - .6) for x in r.uniform(xs[0] + w * .03, xs[-1] - w * .03, int(w / 8))], (1.2, 3.0), INK, .75 * near, .45, ang=90, spread=20)


def snow_pine(g, x, y, h, w, tiers=11, c=(44, 96, 78)):
    """雪壓松：一層一層由下往上畫，松針往下垂，枝上再洗出一條雪。(x, y) 是樹腳，w 是最下層半寬。

    回傳每根枝梢的 (x, y, 第幾層)，要掛燈籠、鈴鐺就用這些位置。"""
    r = g.r
    brush(g, f'M{x} {y}Q{x-h*.017} {y-h*.5} {x+h*.006} {y-h*.96}', (h * .045, h * .028, h * .007), (70, 54, 46), 1.1, .7, .3)
    tips, z = [], h / 176
    for i in range(tiers):
        t = i / max(1, tiers - 1)
        cy = y - h * (.13 + .80 * t) + r.normal(0, 1.2 * z)
        W = w * (1 - t) ** .9 * (1 if i % 2 else .86) + 5 * z
        for q in ((-1, 1) if i % 2 else (1, -1)):
            L = W * r.uniform(.86, 1.08); dy = L * .26
            br = np.array(flatten(f'M{x} {cy}Q{x+q*L*.5} {cy-z+dy*.2} {x+q*L} {cy+dy}')[0][0])
            dark = green = ''
            for u in np.linspace(.04, 1, int(10 + L / z * 1.5)):
                px, py = br[int(u * (len(br) - 1))]
                l = (4.5 * z + L * .20) * r.uniform(.7, 1.15) * (1.15 - .45 * u)
                for _ in range(4):
                    a = math.radians(90 - q * r.uniform(-8, 58))
                    e = f'M{px+r.normal(0,.8*z):.2f} {py+r.uniform(-.5,1.5)*z:.2f}q{l*.4*math.cos(a):.2f} {l*.6*math.sin(a):.2f} {l*math.cos(a):.2f} {l*math.sin(a):.2f}'
                    if r.random() < .6: dark += e
                    else: green += e
            g.ink(green, 1.1 * z, c, .95, .4, (.9, .1)); g.ink(dark, .85 * z, INK, .85, .5, (.9, .1))
            th, n = 2.2 * z + L * .075, len(br) - 1             # 枝上的雪：上緣起伏、下緣貼著枝
            up = [(a, b - th * math.sin(math.pi * min(1, .12 + .88 * j / n)) * (1 + .25 * math.sin(j * 1.9 + i))) for j, (a, b) in enumerate(br)]
            d = up + [(a, b + (1.2 + .8 * math.sin(j * 2.3)) * z) for j, (a, b) in list(enumerate(br))[::-1]]
            g.knock(d, .5 * z); g.wash(d, SNOW_SHADE, .26, edge=.2, rough=.5 * z); line(g, up, .62 * z, INK, .75, .7)
            tips.append((br[-1][0] - q * 1.5 * z, br[-1][1] + 1.5 * z, i))
    return tips


# ---- 建築：牆、拱、飛簷、樹 ----
def wall(g, d, c=OCHRE, k=.6, course=5.0, joint=None, brick=.55, clip=None):
    """破墨牆：濕筆鋪底、雨漬往下掛，再用斷續的短筆帶出磚縫，不畫滿。回傳牆的遮罩。"""
    g.knock(d, .4)
    m = g.mask(d, .5)
    if clip is not None:
        m = m * clip
    wet(g, d, c, k, .3, m, var=.95, edge=.4)
    p = np.concatenate([q for q, _ in flatten(d)])
    (x0, y0), (x1, y1) = p.min(0), p.max(0)
    for _ in range(int((x1 - x0) / 9)):                        # 雨漬
        x = g.r.uniform(x0, x1); L = g.r.uniform(.3, .8) * (y1 - y0)
        brush(g, f'M{x:.1f} {y0}q{g.r.normal(0,1.2):.1f} {L*.5:.1f} {g.r.normal(0,1.5):.1f} {L:.1f}', (3, g.r.uniform(4, 9), 1), INK if g.r.random() < .4 else SHADE, .24, .7, 1, m)
    if brick:
        s, j = '', joint or course * 2.1
        for i, y in enumerate(np.arange(y0 + course, y1, course)):
            for x in np.arange(x0 + (i % 2) * j / 2, x1, j):
                if g.r.random() < brick:
                    s += f'M{x:.1f} {y+g.r.normal(0,.3):.1f}h{j*g.r.uniform(.4,.95):.1f}'
                if g.r.random() < brick * .6:
                    s += f'M{x:.1f} {y-course+.6:.1f}v{course*.75:.1f}'
        g.ink(s, .5, INK, .55, .75, (.7, .2), clip=m)
    return m


def arch(g, x, y, w, h, c=INK, trim=None, tw=4.0):
    """拱門：門洞一團濃墨、下方透一點淡，外圈一筆石框。(x, y) 是門腳正中。"""
    r = w / 2
    d = f'M{x-r} {y}V{y-h+r}A{r} {r} 0 0 1 {x+r} {y-h+r}V{y}Z'
    if trim:
        o = f'M{x-r-tw/2} {y}V{y-h+r}A{r+tw/2} {r+tw/2} 0 0 1 {x+r+tw/2} {y-h+r}V{y}'
        brush(g, o, (tw, tw, tw), trim, 1.1, .3, .15)
    g.knock(d, .3)
    wet(g, d, c, 1.05, .3, grad=(90, .55, 1.25), var=.7)
    line(g, d[:-1], 1.1)
    return g.mask(d, .3)


def eaves(g, x, y, w, h, c=VERMILION, up=.26):
    """飛簷：屋面一片濕彩，瓦溝順勢下拉，簷口一筆壓重，兩角往上挑。(x, y) 是簷口正中。"""
    a, t, u = w / 2, w * .30, w * up * .5
    d = f'M{x-t} {y-h}H{x+t}Q{x+a*.72} {y-h*.12} {x+a} {y-u}Q{x+a*.55} {y+1} {x} {y+1}T{x-a} {y-u}Q{x-a*.72} {y-h*.12} {x-t} {y-h}Z'
    d = d.replace(f'T{x-a} {y-u}', f'Q{x-a*.55} {y+1} {x-a} {y-u}')
    g.knock(d, .3); m = g.mask(d, .3)
    wet(g, d, c, .9, .3, grad=(90, .7, 1.25))
    s = ''.join(f'M{x+t*e:.1f} {y-h}Q{x+(t+a*.72)/2*e:.1f} {y-h*.4:.1f} {x+a*.92*e:.1f} {y+1:.1f}' for e in np.linspace(-1, 1, max(7, int(w / 4))))
    g.ink(s, .7, INK, .75, .5, (.6, .3), clip=m)
    line(g, f'M{x-a-1} {y-u-2}Q{x-a*.55} {y+1.6} {x} {y+1.4}', 2.0); line(g, f'M{x+a+1} {y-u-2}Q{x+a*.55} {y+1.6} {x} {y+1.4}', 2.4)
    brush(g, f'M{x-t-2} {y-h-.4}Q{x} {y-h+1} {x+t+2} {y-h-.4}', (2.6, 2.4, 2.6), INK, 1, .4, .1)
    return m


def tree(g, x, y, s=1.0, c=JADE, pads=((-9, -26, 11, 6), (8, -31, 12, 7), (-1, -41, 9, 6)), n=26):
    """點葉樹：樹幹兩筆，葉團先一片淡彩，再用大小墨點堆出來。pads 是葉團 (x, y, 寬, 高)。"""
    with g.at(x, y, s):
        top = min(p[1] for p in pads)
        brush(g, f'M0 0Q-3 {top*.35} 1 {top*.62}T0 {top*.92}', (4.4, 2.8, 1), (74, 60, 52), 1, .6, .3)
        for px, py, rx, ry in pads:
            line(g, f'M0 {py*.55}Q{px*.4} {py*.8} {px} {py+ry*.3}', 1.4, (74, 60, 52))
        for px, py, rx, ry in pads:
            wet(g, ell(px, py, rx, ry), c, .75, 1.2, var=.95)
            q = [(px + rx * r_ * math.cos(t), py + ry * r_ * math.sin(t)) for r_, t in zip(np.sqrt(g.r.random(n)) * 1.05, g.r.uniform(0, 6.28, n))]
            g.dabs(q, (2.2, 4), c, .8, .55, ang=0)
            g.dabs([p for p in q if p[1] > py - ry * .2], (1.8, 3.4), INK, .75, .55, ang=0)


def dill(g, x, y, L, a, c=LEAF, k=1.0):
    """蒔蘿：主梗分幾枝，每枝再散成一小撮細絲，像羽毛不像松針。"""
    with g.at(x, y, 1, a):
        line(g, f'M0 0Q{L*.5} {-L*.12} {L*.9} 0', 1.2, c, k)
        s = ''
        for i, t in enumerate(np.linspace(.28, .95, 6)):
            q = (-1) ** i; bx, by = L * t, -L * .24 * t * (1 - t)
            an = q * g.r.uniform(30, 62) * (1.15 - t); l = L * g.r.uniform(.24, .36)
            ex, ey = bx + l * math.cos(math.radians(an)), by + l * math.sin(math.radians(an))
            s += f'M{bx:.1f} {by:.1f}L{ex:.1f} {ey:.1f}'
            for _ in range(9):
                u = g.r.uniform(.35, 1); b = math.radians(an + g.r.normal(0, 42)); m = l * g.r.uniform(.25, .5)
                px, py = bx + (ex - bx) * u, by + (ey - by) * u
                s += f'M{px:.1f} {py:.1f}q{m*.5*math.cos(b):.1f} {m*.5*math.sin(b)-.6:.1f} {m*math.cos(b):.1f} {m*math.sin(b):.1f}'
        g.ink(s, .85, c, 1.1 * k, .25, (.7, .15)); g.ink(s, .32, INK, .6 * k, .85, (.7, .1))


def beans(g, pts, s=1.0):
    """烘好的咖啡豆：一點濃赭，中間洗出一道彎縫。pts 是 (x, y, 角度)。"""
    for x, y, a in pts:
        with g.at(x, y, s, a):
            e = ell(0, 0, 7, 4.6); under(g, 1, 5, 5); g.knock(e, .2); wet(g, e, (88, 50, 34), 1.2, .2); line(g, e, .9)
            lift(g, 'M-6 .5Q-2-2.500 0 0T6-.5', 1.3, g.mask(e, .2), .8)
