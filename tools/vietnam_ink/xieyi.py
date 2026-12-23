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
