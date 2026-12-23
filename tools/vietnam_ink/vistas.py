"""滿版大畫：首頁巨岩、稻浪、還劍湖、頁尾夜海。每個題材畫兩張，tall 給手機直幅、wide 給電腦橫幅。

一個畫面只留一點朱紅，而且要是當地真有的東西：下龍灣是帆、寧平是落日（由網頁疊上去）、河內是棲旭橋。
重畫：python tools/vietnam_ink/build.py vista
"""
from xieyi import *

TALL, WIDE = (188, 406), (400, 250)
curve = lambda q, n=180: [tuple(p) for p in smooth(q, n)]


def strokes(g, rows, c=SHADE):
    """水面：幾筆橫掃的淡墨，其餘留白。"""
    for x0, x1, y, w, k in rows:
        brush(g, f'M{x0} {y}Q{(x0+x1)/2} {y+w*.3} {x1} {y-w*.2}', (w * .3, w, w * .2), c, k, .95, .9)


def isles(g, rows, base, foot, c, k, soft=.8):
    """遠處的石島：一座一座立著，胖瘦不一、頂是歪的，不是連綿的波浪。rows＝[(中心, 寬, 高)]"""
    for n, (x, w, h) in enumerate(rows):
        t = [(-.5, 0), (-.46, .34), (-.36, .74), (-.16, .97), (.06, 1), (.24, .84), (.36, .55), (.44, .30), (.5, 0)] if n % 2 else [(-.5, 0), (-.42, .40), (-.30, .62), (-.20, .90), (.02, 1), (.26, .92), (.40, .66), (.47, .28), (.5, 0)]
        far_hill(g, crag([(x + a * w, base - b * h) for a, b in t], .07, n + int(abs(x)), 4), base, foot, c, k * (.8 + .4 * (n % 3) / 2), soft)


def hero(g, tall):
    if tall:
        isles(g, ((12, 40, 46), (47, 26, 64), (78, 40, 40), (104, 30, 56)), 298, 46, SHADE, .20)
        isles(g, ((-2, 34, 40), (28, 24, 25)), 301, 30, (70, 96, 104), .42, .5)
        E = crag([(134, -12), (128, 26), (117, 34), (113, 74), (98, 82), (93, 128), (97, 158), (108, 168), (105, 212), (95, 222), (97, 268), (91, 292), (95, 322)], .10, 8)
        cliff(g, E, 322, 5, .95, 78, [(200, 326), (200, -12)], [('M140-10L128 60 122 98 114 178', (9, 15, 4), .5), ('M166-10L164 90 152 170 146 300', (12, 20, 5), .42), ('M188 40L180 130 184 240', (8, 14, 4), .35)])
        moss(g, 101, 80, 8.5, 100); moss(g, 99, 220, 4, 34)
        rows = ((66, 192, 308, 4.5, .15), (108, 192, 322, 7, .20), (22, 98, 342, 2, .14), (98, 176, 358, 2.6, .12), (30, 80, 378, 1.6, .09))
        sx, sy, ss = 44, 307, .25
    else:
        isles(g, ((108, 46, 24), (142, 34, 58), (178, 44, 36), (222, 50, 48)), 200, 38, SHADE, .20)
        isles(g, ((122, 28, 20), (152, 38, 34)), 202, 24, (70, 96, 104), .40, .5)
        E = crag([(276, -12), (270, 22), (254, 28), (249, 50), (228, 57), (222, 88), (227, 108), (243, 115), (240, 142), (226, 150), (228, 184), (218, 198), (222, 218)], .10, 8)
        cliff(g, E, 218, 5, .95, 54, [(412, 222), (412, -12)], [('M288-10L272 40 262 74 250 126', (10, 18, 4), .5), ('M334-10L340 60 318 116 304 206', (14, 26, 6), .42), ('M380 10L368 90 376 170', (12, 22, 5), .38)], 170)
        moss(g, 233, 54, 9.5, 120); moss(g, 230, 148, 4.4, 38)
        rows = ((180, 410, 207, 4, .15), (250, 410, 217, 6.5, .20), (60, 176, 226, 2, .13), (210, 340, 232, 2.6, .12), (120, 210, 240, 1.6, .09))
        sx, sy, ss = 172, 207, .25
    E0, (W, wl) = E, (g.w, 322 if tall else 218)
    E = E[60:260]
    for i in range(0, len(E) - 26, 30):                          # 受光邊：斷斷續續，不描滿
        if g.r.random() < .75: brush(g, E[i:i + 24], (1, g.r.uniform(1.6, 3), .5), INK, .8, .85, .4)
    strokes(g, rows)
    sail(g, sx, sy, ss)
    # 給即時水墨用的對照圖：紅＝岩石、綠＝水面、藍＝雜訊
    rock = g.blur(g.mask(E0 + [(W + 12, wl + 4), (W + 12, -12)], 1.8), 3)
    g.extra = {'map': np.stack([rock, np.clip((g.yy / g.k - wl + 12) / 14, 0, 1), flow(g, 24, 24, 12)], -1)}


def river(g, pts, w0, w1):
    """河：把顏色洗掉就是水，兩岸斷續幾筆。回傳水面遮罩。"""
    d = np.array(curve(pts, 160)); n = np.gradient(d, axis=0)
    n = np.stack([-n[:, 1], n[:, 0]], 1) / np.hypot(*n.T)[:, None]
    t = np.linspace(0, 1, len(d))
    hw = ((w0 + (w1 - w0) * t ** 1.6) / 2 * (1 + .16 * np.sin(t * 15)))[:, None]
    A, B = d + n * hw, d - n * hw
    m = g.blur(g.mask([tuple(z) for z in A] + [tuple(z) for z in B[::-1]], 1.0), 2)
    return m, A, B


def rice(g, tall):
    """稻浪：墨色與設色共用這一張，網頁先去掉顏色顯示，捲動時金色才漫出來。落日由網頁疊上去。"""
    if tall:
        hz, W, H = 214, 188, 406
        isles(g, ((66, 34, 44), (96, 24, 60), (124, 36, 36)), hz + 2, 40, SHADE, .22)
        L = crag([(-6, 118), (12, 104), (24, 108), (38, 124), (44, 150), (56, 168), (60, 196), (72, 214)], .10, 5)
        R = crag([(196, 92), (178, 96), (166, 112), (160, 144), (148, 160), (146, 190), (132, 214)], .10, 3)
        rv = [(104, hz), (110, 224), (100, 238), (92, 256), (104, 286), (112, 322), (98, 366), (70, 414)]; w0, w1 = 2, 60
        boat = (108, 318, .60)
    else:
        hz, W, H = 126, 400, 250
        isles(g, ((150, 44, 34), (186, 28, 52), (222, 46, 30), (258, 30, 44)), hz + 2, 34, SHADE, .22)
        L = crag([(-6, 26), (26, 14), (52, 20), (70, 44), (80, 74), (104, 86), (112, 110), (132, 126)], .10, 5)
        R = crag([(408, 6), (372, 12), (346, 30), (336, 62), (312, 76), (304, 104), (280, 126)], .10, 3)
        rv = [(206, hz), (216, 133), (212, 142), (204, 153), (214, 170), (236, 192), (240, 220), (216, 258)]; w0, w1 = 3, 78
        boat = (233, 192, .58)
    far = cliff(g, L, hz + 6, 11, .80, 26, [(-12, hz + 6), (-12, L[0][1])], [('M%d %dL%d %d' % (L[len(L)//3][0], L[len(L)//3][1], L[len(L)//3][0] - 4, hz), (5, 9, 3), .4)], 60)
    cliff(g, R, hz + 6, 23, .86, 26, [(W + 12, hz + 6), (W + 12, R[0][1])], [('M%d %dL%d %d' % (R[len(R)//3][0], R[len(R)//3][1], R[len(R)//3][0] + 5, hz), (6, 10, 3), .4)], 60)
    for E, q in ((L, .55), (R, .45)): e = E[int(len(E) * q)]; moss(g, e[0], e[1] - 1, 5, 60)
    m, A, B = river(g, rv, w0, w1)
    paddies(g, hz, H + 8, rv[0][0], 4, 1 - m)
    f = g.blur((g.yy > hz * g.k).astype(np.float32), 8) * np.clip((hz + 16 - g.yy / g.k) / 16, 0, 1)          # 田的盡頭化進霧裡
    g.D *= (1 - .75 * f * (g.yy > (hz - 1) * g.k))[..., None]
    wet(g, m * g.blur(g.big, 5), (150, 172, 160), .22, 0, edge=0); brush(g, [tuple(z) for z in (A * .7 + B * .3)[30:]], (1, 5, 1), SHADE, .16, 1, .8, m); brush(g, [tuple(z) for z in (A * .25 + B * .75)[50:]], (1, 4, 1), SHADE, .14, 1, .8, m)
    for E in (A, B):
        for i in range(8, len(E) - 14, 15):
            if g.r.random() < .8: brush(g, [tuple(z) for z in E[i:i + 14]], (1, 1.2 + 3.0 * i / len(E), .6), (66, 74, 46), .75, .85, .4)
    bush_n = [E[i] for E in (A, B) for i in range(len(E) // 3, len(E), 11)]
    for x, y in bush_n:
        z = (y - hz) / (H - hz); bush(g, x, y + z * 2, 5 + 13 * z, 2 + 6 * z, 22, LEAF, .55)
    skiff(g, *boat)
    blades(g, H + 4, 62 if tall else 48, 9 if tall else 17)


def bridge(g, x0, x1, y, rise, s=1.0, c=(200, 44, 30)):
    """棲旭橋：微拱的朱紅木橋，欄杆一格一格，橋腳一排排踩進水裡。"""
    Y = lambda u, d=0: y - rise * (1 - (2 * u - 1) ** 2) + d
    X = lambda u: x0 + (x1 - x0) * u
    U = np.linspace(0, 1, 60)
    n = max(8, int(abs(x1 - x0) / (9 * s)))
    P = [(X(u), Y(u, 0)) for u in U]
    d = P + [(X(u), Y(u, -9 * s)) for u in U[::-1]]
    for i in range(n + 1):                                       # 橋腳與倒影
        u = i / n
        for o in (-.9, .9):
            brush(g, f'M{X(u)+o*s} {Y(u)}V{y+9*s}', (1.2 * s, 1.1 * s, 1.2 * s), (120, 34, 28), 1.0, .3, .1)
        brush(g, f'M{X(u)} {y+10*s}v{(rise*(1-(2*u-1)**2)+8*s)*.8}', (1.8 * s, 1.6 * s, .6 * s), c, .42, .8, .8)
        brush(g, f'M{X(u)-2*s} {Y(u)+4*s}h{4*s}', (.8 * s,) * 3, (120, 34, 28), .9, .4, .1)
    g.knock(d, .2, amt=.55); wet(g, d, c, .30, .2, edge=.1)
    for o, w, k in ((0, 2.6, 1.2), (-3.4, 1.0, 1), (-8.6, 1.8, 1.2)): brush(g, [(X(u), Y(u, o * s)) for u in U], (w * s,) * 3, c, k, .15, .12)
    for i in range(n * 2 + 1):
        u = i / n / 2; brush(g, f'M{X(u)} {Y(u, .5*s)}v{-(10.5 if i % 2 == 0 else 8.6)*s}', ((1.5 if i % 2 == 0 else .8) * s,) * 3, c, 1.1, .15, .1)
    brush(g, [(X(u), Y(u, 1.8 * s)) for u in U], (1.2 * s,) * 3, INK, .7, .6, .2)
    return X, Y, n


def turtle(g, x, y, s=1.0):
    """龜塔：三層方塔，下兩層拱窗，頂上小翹簷，立在一小片草洲上。"""
    with g.at(x, y, s):
        brush(g, 'M-24 1Q0 -3 24 1', (4, 6, 3), LEAF, .8, .6, .5); brush(g, 'M-26 3Q0 1 26 3', (2, 3.6, 1), INK, .8, .7, .4)
        for w, y0, h, k in ((13, 0, 13, 3), (10.4, -14, 9, 3), (7, -24, 7, 1)):
            q = box(-w, y0 - h, 2 * w, h); g.knock(q, .3); wet(g, q, (168, 150, 120), .75, .2, var=.9); wet(g, box(w * .2, y0 - h, w * .8, h), INK, .42, .3)
            for i in range(k): arch(g, (i - (k - 1) / 2) * w * .62, y0 - .5, w * .36, h * .62)
            line(g, f'M{-w-1.4} {y0-h}H{w+1.4}', 1.6)
        eaves(g, 0, -31, 19, 6, (120, 96, 80)); line(g, 'M0-37v-4', 1)


def lake(g, tall):
    """還劍湖：棲旭橋、龜塔、垂樹。白天的淡墨稿，夜色與燈火由網頁疊上去（燈火另存一張）。"""
    W, H = g.w, g.h
    wl = 232 if tall else 140
    # 對岸：一帶樹影，中間露出幾處屋頂
    top = crag([(-10, wl - 26), (W * .15, wl - 34), (W * .32, wl - 24), (W * .5, wl - 30), (W * .68, wl - 22), (W * .84, wl - 32), (W + 10, wl - 26)], .10, 9)
    far_hill(g, top, wl + 1, 26, (84, 104, 98), .34, .7); far_hill(g, [(x, y + 10) for x, y in crag(top[::16], .16, 4)], wl + 1, 12, (52, 74, 72), .42, .5)
    tx, ty, ts = (62, wl + 6, .86) if tall else (206, wl + 3, .74)
    turtle(g, tx, ty, ts)
    for i in range(10): z = i / 10; w = 20 * (1 - .4 * z); brush(g, f'M{tx-w*.5+g.r.normal(0,2)} {ty+6+z*(18 if tall else 9)}q{w*.5} 1 {w} 0', (1, 2.6 - z, .8), (110, 104, 88), .4 * (1 - .7 * z), .8, .7)
    # 兩頭的岸：右邊是老樹的樹腳，左邊是玉山祠的小島
    iy = wl + (62 if tall else 40)
    def bank(x0, x1, y, h):
        for i in range(int((x1 - x0) / 3.2)):
            x = g.r.uniform(x0, x1); e = min(1, (min(x - x0, x1 - x) + 3) / 16); z = g.r.random(); yy = y - h * e * (1 - z)
            wet(g, ell(x, yy, 8, 4), (LEAF, JADE)[i % 2], .3, 2); bush(g, x, yy, 15, 7, 24, (LEAF, JADE, (60, 92, 74))[i % 3], .75)
        for i in range(5): brush(g, f'M{x0+i*3} {y+3+i*2.6}q{(x1-x0)*.5} 2 {x1-x0-i*6} 0', (1, 4 - i * .5, 1), INK, .55 - i * .09, .7, .6)
    a, b = (W - 40, -14) if tall else (W - 74, 112)
    if not tall:
        for q in ((66, iy - 12, 1.15), (92, iy - 9, .95), (44, iy - 8, 1.0)): tree(g, *q)
        wall(g, box(70, iy - 26, 24, 16), (206, 178, 120), .6, 4); eaves(g, 82, iy - 26, 38, 10, (122, 84, 66))
        bank(24, 116, iy, 9)
    X, Y, n = bridge(g, a, b, iy - 4, 17 if tall else 16, 1.0 if tall else .95)
    bank(a - 4, W + 14, iy, 16)
    limbs = ((f'M{W+6} {iy-12}C{W-6} {iy-60} {W-22} {iy-110} {W-60} {iy-160}S{W-120} 70 {W-168} 74', 15), (f'M{W-24} {iy-104}C{W-44} {iy-128} {W-84} {iy-132} {W-112} {iy-128}', 6), (f'M{W-50} {iy-150}C{W-60} 90 {W-70} 50 {W-110} 26', 7), (f'M{W-6} {iy-70}C{W-10} 120 {W-14} 60 {W-30} 10', 8), (f'M{W-80} 104C{W-110} 84 {W-120} 40 {W-150} 20', 4)) if tall else \
            ((f'M{W+6} {iy-10}C{W-14} {iy-50} {W-34} {iy-84} {W-84} {iy-104}S{W-190} 44 {W-236} 52', 17), (f'M{W-40} {iy-84}C{W-66} {iy-92} {W-104} {iy-84} {W-136} {iy-74}', 7), (f'M{W-70} {iy-100}C{W-96} 50 {W-120} 20 {W-176} 10', 8), (f'M{W-10} {iy-50}C{W-20} 80 {W-26} 40 {W-60} 6', 9), (f'M{W-130} 58C{W-168} 40 {W-196} 18 {W-256} 16', 5))
    canopy(g, limbs, r=15 if tall else 16, n=56)
    for i in range(16): z = g.r.random(); x = g.r.uniform(-.1, .8) * W; w = g.r.uniform(.2, .6) * W; strokes(g, [(x, x + w, wl + 14 + (H - wl - 14) * z, 1.6 + 5 * z, .10)], INDIGO)
    # 燈：橋欄、龜塔、對岸；每一盞下面拖一道水光
    lit = np.zeros((g.H, g.W, 3), np.float32)
    def lamp(x, y, r, c=(255, 196, 104), k=1.0, tail=0, ty=None):
        nonlocal lit
        for rr, kk in ((r, 1.0), (r * 3.2, .5), (r * 8, .20)): lit += (g.blur(g.mask(ell(x, y, rr), .1), rr * .7 * g.k) * kk * k)[..., None] * np.array(c, np.float32) / 255
        if tail:
            old = g.D; g.D = np.zeros_like(old); t0 = ty or y + 3
            for i in range(int(tail / 2.6)): q = i / (tail / 2.6); w = r * (3.4 - 1.6 * q) * g.r.uniform(.6, 1.3); brush(g, f'M{x-w/2+g.r.normal(0,r*.6)} {t0+i*2.6}q{w*.5} .5 {w} 0', (.8, 1.7, .6), INK, .8 * (1 - q) * k, .5, .5)
            m = 1 - np.exp(-g.D[..., 0]); g.D = old; lit += m[..., None] * np.array(c, np.float32) / 255 * .85
    for i in range(0, n + 1, 2): u = i / n; lamp(X(u), Y(u, -12.5), .95, (255, 178, 92), 1.0, 26, iy + 6)
    for q, y in ((0, -5), (-6, -5), (6, -5), (0, -18), (-4, -18), (4, -18)): lamp(tx + q * ts, ty + y * ts, .8, (255, 214, 138), .75)
    lamp(tx, ty - 8, 4, (255, 206, 130), .30, 18, ty + 6)
    for i in range(17 if tall else 34): x = (i + g.r.uniform(.1, .9)) / (17 if tall else 34) * W; lamp(x, wl - g.r.uniform(1, 7), g.r.uniform(.4, .8), ((255, 206, 130), (255, 170, 96), (255, 232, 190))[i % 3], .8, g.r.uniform(8, 20), wl + 2)
    g.extra = {'lights': np.clip(lit, 0, 1)}


def night(g, tall):
    """頁尾夜海：深綠底，墨只管暗，月光與霧用 light 畫。紅帆停在月下，倒影一路拉到印章。"""
    W, H = g.w, g.h
    wl, mx, my, mr = (206, 94, 84, 12) if tall else (138, 200, 46, 12)
    sx = mx
    glow = lambda m, c, k: g.glow(np.clip(m, 0, 1), c, k)
    rr = np.hypot(g.xx / g.k - mx, g.yy / g.k - my)
    glow(np.exp(-(rr / 62) ** 2) * .8 + np.exp(-(rr / 26) ** 2) * .5, (104, 146, 124), .46)
    glow(np.exp(-((g.yy / g.k - wl + 6) / 26) ** 2) * (.25 + .75 * flow(g, 90, 16, 7)), (92, 132, 120), .42)
    disc = np.clip((mr - rr) * g.k * .7 + g.grain * 1.2, 0, 1); glow(disc * (.82 + .18 * g.big), (250, 232, 184), .96); glow(disc * np.clip(g.blur(g.big, 8) - .5, 0, 1) * 1.6, (206, 180, 128), .5)
    def isle(rows, c, k, seed):
        for n, (x, w, h) in enumerate(rows):
            t = [(-.5, 0), (-.46, .34), (-.36, .74), (-.16, .97), (.06, 1), (.24, .84), (.36, .55), (.44, .30), (.5, 0)] if n % 2 else [(-.5, 0), (-.42, .40), (-.30, .62), (-.20, .90), (.02, 1), (.26, .92), (.40, .66), (.47, .28), (.5, 0)]
            q = crag([(x + a * w, wl - b * h) for a, b in t], .08, seed + n, 4); m = g.mask(q, .6)
            fade = np.clip((wl + 1 - g.yy / g.k) / (h * .45), 0, 1) ** .7
            tone = .75 + .5 * flow(g, 5, 40, seed + n + 9, 3)
            glow(m * (.35 + .65 * fade), c, k); hl = np.clip(m - np.roll(m, int(-1.6 * g.k * np.sign(mx - x)), 1), 0, 1); glow(g.blur(hl, 5) * fade * tone * np.clip(g.mid * 1.8 - .35, 0, 1), (150, 190, 164), .62)
            glow(m * fade * np.clip(flow(g, 3, 34, seed + n, 4) - .58, 0, 1) * 1.7, (112, 156, 136), .45)
    if tall:
        isle(((22, 44, 46), (56, 24, 62), (132, 36, 34), (156, 30, 60)), (38, 74, 68), .8, 3); isle(((-2, 58, 98), (44, 40, 40), (186, 52, 122)), (12, 32, 30), .97, 31)
    else:
        isle(((96, 34, 54), (138, 56, 30), (160, 26, 42), (262, 50, 28), (296, 34, 50), (340, 44, 30)), (38, 74, 68), .8, 3); isle(((14, 74, 92), (74, 52, 40), (350, 60, 66), (398, 56, 112)), (12, 32, 30), .97, 31)
    glow(np.clip((g.yy / g.k - wl + 1.5) / 3, 0, 1), (15, 41, 38), .92)
    glow(np.exp(-((g.yy / g.k - wl - 2) / 7) ** 2) * (.3 + .7 * flow(g, 80, 9, 5)), (118, 156, 140), .34)
    def path():
        for i in range(150 if tall else 120):
            z = g.r.random() ** 1.25; y = wl + 4 + (H - wl) * .92 * z; w = g.r.uniform(6, 20) * (.5 + 1.5 * z); x = mx + g.r.normal(0, 3 + 11 * z)
            brush(g, f'M{x-w/2} {y}q{w*.5} {g.r.normal(0,.6):.1f} {w} 0', (.6, 1.0 + 1.6 * z, .4), INK, .85 * (1 - .75 * z), .8, .3)
    light(g, path, (246, 224, 170), .72)
    def ripples():
        for i in range(60): z = g.r.random(); x = g.r.uniform(-.1, 1) * W; w = g.r.uniform(20, 70); brush(g, f'M{x} {wl+6+(H-wl)*z}q{w*.5} 1 {w} 0', (.6, 1.4, .4), INK, .4, .9, .3)
    light(g, ripples, (96, 136, 124), .30)
    ss = .40 if tall else .42; by = wl + (30 if tall else 20); R = (214, 62, 36)
    def reflect():
        for i in range(26): z = i / 26; w = 34 * ss * (1.1 - .7 * z) * g.r.uniform(.7, 1.2); x = sx + g.r.normal(0, 1 + 1.6 * z); brush(g, f'M{x-w/2} {by+5+z*(74 if tall else 46)}q{w*.5} 1 {w} 0', (.8, 2.4 - z, .5), INK, .9 * (1 - z) ** .8, .6, .4)
    light(g, reflect, R, .85)
    with g.at(sx, by, ss):
        for q, h, w in ((-19, 32, 14), (0, 50, 19), (20, 35, 14)):
            m = g.mask(f'M{q-w*.4} -4Q{q-w*.75} {-h*.6} {q+w*.1} {-h}Q{q+w*.85} {-h*.6} {q+w*.55} -5Z', .7); glow(m, (188, 46, 28), 1); glow(m * g.blur(g.mid, 3), (238, 104, 60), .7); glow(m * np.clip(np.sin((g.yy + g.xx * .12) / (2.3 * g.k * ss) ) * 3 - 2, 0, 1), (120, 26, 18), .55); glow(m * np.clip((g.xx / g.k - sx - (q + w * .15) * ss) / (w * .5 * ss), 0, 1), (112, 24, 18), .6)
        glow(g.mask('M-35-5Q-22 1 0 1T35-7L25 6Q0 9-24 6Z', .5), (8, 20, 19), 1)
        glow(g.blur(g.mask(ell(13, -5, 1.6), .1), 2.4), (255, 214, 130), 1)


def temple(g, x, y, s=1.0):
    """田邊的小廟：三開間、粉牆、朱紅翹簷，前面一對石柱。"""
    with g.at(x, y, s):
        q = box(-19, -13, 38, 13); g.knock(q, .3); wet(g, q, (222, 200, 150), .55, .2, var=.9)
        for i in (-1, 0, 1): wet(g, box(i * 11.5 - 3.4, -10, 6.8, 10), (78, 50, 40), .95, .2)
        for i in (-18, -6, 6, 18): line(g, f'M{i} 0v-13', 1.2)
        brush(g, 'M-24 1Q0 2 24 1', (1, 2.4, 1), INK, .8, .6, .3)
        eaves(g, 0, -13, 54, 9, (208, 54, 32)); eaves(g, 0, -21.5, 32, 7.5, (208, 54, 32)); line(g, 'M0-29v-3.5', 1)


def scroll(g):
    """每日封面的長卷（前三天）：同一條地平線，金田 → 三谷河與夕陽 → 出海。

    每天佔 336 寬；左上三分之一留白放日期與標題，山壓在右半。紅點接力：廟頂、落日、帆。"""
    W, H, hz = g.w, g.h, 84
    isles(g, ((30, 40, 18), (66, 26, 26), (104, 44, 15), (150, 30, 24), (184, 40, 18)), hz + 1, 20, SHADE, .20)
    isles(g, ((352, 34, 24), (392, 46, 16), (430, 26, 27), (470, 40, 18), (520, 34, 26)), hz + 1, 20, SHADE, .22)
    isles(g, ((690, 30, 17), (724, 24, 26), (760, 44, 14), (806, 28, 22), (846, 40, 15), (884, 26, 27)), hz + 1, 20, SHADE, .22)
    isles(g, ((740, 34, 12), (868, 30, 15), (780, 22, 9)), hz + 2, 14, (70, 96, 104), .42, .4)
    # 落日先畫，山再壓上去
    wet(g, g.blur(g.mask(ell(548, 62, 60, 24), 6), 18 * g.k) * (.4 + .8 * g.big) * (g.yy < hz * g.k), (240, 188, 120), .5, 0, edge=0)
    wet(g, ell(546, 60, 10.5), (214, 58, 34), 1.25, .8, var=.4, edge=.4, rough=.35)
    rocks = (([(212, hz), (222, 66), (228, 40), (240, 22), (252, 16), (268, 20), (280, 34), (292, 40), (302, 58), (318, 70), (330, hz)], 5, .92),
             ([(552, hz), (560, 66), (566, 50), (572, 26), (584, 10), (604, 4), (622, 12), (634, 30), (648, 38), (656, 60), (672, 72), (680, hz)], 9, .95),
             ([(894, hz), (902, 60), (906, 44), (916, 24), (932, 12), (950, 8), (966, 20), (980, 26), (992, 14), (1014, 6)], 3, .95))
    for pts, sd, dk in rocks:
        E = crag(pts, .10, sd); x0, x1 = E[0][0], E[-1][0]
        cliff(g, E, hz + 5, sd + 20, dk, 22, [(x1, hz + 5), (x0, hz + 5)], [(f'M{x0+(x1-x0)*u} {14+30*abs(u-.5)}L{x0+(x1-x0)*(u-.05)} {hz-4}', (3, 7, 2), .45) for u in (.35, .62)], 60)
        for u in (.24, .52, .78): e = E[int(len(E) * u)]; moss(g, e[0], e[1] + 1, 3.4, 40)
    # 田：到河邊為止，對岸還留一窄條
    k = g.k; X, Y = g.xx / k, g.yy / k
    shore = 452 - (Y - hz) * 1.5 + 9 * np.sin(Y * .22) + 8 * (g.mid - .5)
    strip = np.clip((700 - X) / 60, 0, 1) * np.clip((hz + 7 + 3 * (g.mid - .5) - Y) / 1.6, 0, 1)
    field = g.blur(np.clip(np.maximum(np.clip((shore - X) / 2, 0, 1), strip), 0, 1).astype(np.float32), 2)
    paddies(g, hz, H + 4, 200, 4, field)
    g.D *= (1 - .36 * field)[..., None]
    g.D *= (1 - .7 * g.blur((Y > hz).astype(np.float32), 5) * np.clip((hz + 6 - Y) / 6, 0, 1) * (Y > hz - .5))[..., None]
    ys = np.linspace(hz + 6, H + 4, 60); edge = [(452 - (y - hz) * 1.5 + 9 * math.sin(y * .22), y) for y in ys]
    for i in range(0, 48, 11): brush(g, edge[i:i + 10], (1, 1.6 + i * .04, .5), (66, 74, 46), .8, .8, .4)
    for i in range(6, 58, 9): bush(g, edge[i][0] - 2, edge[i][1] + 1, 7 + i * .18, 3 + i * .08, 26, LEAF, .6)
    # 田間小路與廟
    brush(g, 'M150 122Q168 104 196 97T226 90', (7, 3.4, 1.2), (236, 222, 184), .5, .6, .6); brush(g, 'M143 122Q164 103 194 96', (1.4, .9, .5), (96, 88, 50), .7, .9, .4); brush(g, 'M160 122Q174 106 198 99', (1.4, .9, .5), (96, 88, 50), .7, .9, .4)
    temple(g, 196, 95, .62); tree(g, 176, 95, .52); tree(g, 218, 94, .60); bush(g, 184, 96, 12, 4, 26, JADE, .6)
    # 碧洞古寺：山腳一座三門
    with g.at(588, hz + 6, .60): wall(g, box(-22, -15, 44, 15), (190, 172, 138), .7, 5); [arch(g, x, 0, 8, 10) for x in (-13, 0, 13)]; eaves(g, 0, -15, 54, 9, (112, 88, 74)); eaves(g, 0, -23, 24, 7, (112, 88, 74))
    tree(g, 566, hz + 6, .52); tree(g, 612, hz + 6, .6); bush(g, 640, hz + 5, 40, 5, 60, JADE, .6)
    # 水：河到海，只有幾筆
    strokes(g, [(470 + 60 * i + g.r.uniform(-20, 20), 540 + 60 * i + g.r.uniform(0, 60), 93 + g.r.random() * 24, g.r.uniform(1.2, 3.6), .13) for i in range(9)])
    strokes(g, ((890, 1020, 90, 3.4, .2), (560, 690, 94, 3, .16), (916, 1010, 97, 2.2, .16)))
    for i in range(12): z = i / 12; w = 15 * (1 - .4 * z); brush(g, f'M{546-w/2+g.r.normal(0,1.4)} {93+z*20}q{w*.5} .6 {w} 0', (.8, 1.7 - z * .6, .5), (214, 72, 44), .62 * (1 - .8 * z), .7, .4)
    skiff(g, 506, 104, .44)
    sail(g, 838, 97, .30)


VISTAS = {'hero': (hero, PAPER), 'rice': (rice, PAPER), 'lake': (lake, PAPER), 'night': (night, (18, 46, 42))}


def paint_vista(job, out):
    name, form = job.rsplit('-', 1)
    if name == 'scroll':
        g = Ink(1008, 120, 5, 12); scroll(g); a = g.rgb(PAPER, .06)
        Image.fromarray((a * 255 + .5).astype(np.uint8)).resize((4032, 480), Image.LANCZOS).save(out / 'scroll-1.webp', 'WEBP', quality=78, method=6)
        return
    draw, paper = VISTAS[name]
    (w, h), size = (TALL, (900, 1944)) if form == 'tall' else (WIDE, (2000, 1250))
    g = Ink(w, h, 5, sum(map(ord, name)) + 4)
    g.extra = {}
    draw(g, form == 'tall')
    a = g.rgb(paper, .06 if paper is PAPER else 0)
    for m, c in g.glows:
        a = a * (1 - m[..., None]) + c * m[..., None]
    for tag, x in [('', a)] + [('-' + k, v) for k, v in g.extra.items()]:
        im = Image.fromarray((np.clip(x, 0, 1) * 255 + .5).astype(np.uint8))
        im = im.resize([v // 3 for v in size] if tag == '-map' else size, Image.LANCZOS)
        im.save(out / f'{name}{tag}-{form}.webp', 'WEBP', quality=88 if tag == '-map' else 76, method=6)
