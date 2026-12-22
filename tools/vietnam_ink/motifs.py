"""共用景物：石山、水、船、人、棕櫚、樹、瓦頂、窗。"""
import math

import numpy as np

from ink import *


def between(g, a, b):
    return g.r.uniform(a, b)


def sun(g, x, y, r, c=VERMILION, k=.75):
    g.wash(ell(x, y, r), c, k, edge=.5, var=.35, bleed=2.2, grad=(90, 1, .55), rough=.2)


def karst(g, x, base, w, h, near=1.0, seed=None, green=JADE, blue=INDIGO, trees=True, knock=True, paper=None):
    """石灰岩塔：青綠渲染、皴筆、苔點，山腳化進霧裡。near 越大越濃、越細。"""
    r = np.random.default_rng(seed if seed is not None else int(x * 7 + w * 13 + h))
    n = 46
    u = np.linspace(0, 1, n)
    sk = r.uniform(-.16, .16)
    v = np.clip(u + sk * u * (1 - u) * 2, 0, 1)
    pw = r.uniform(2.6, 4.2)
    prof = np.power(np.clip(1 - np.abs(2 * v - 1) ** pw, 0, 1), .62)
    kn = np.interp(u, np.linspace(0, 1, 7), r.normal(0, 1, 7)) * .09 + np.interp(u, np.linspace(0, 1, 17), r.normal(0, 1, 17)) * .035
    top = prof * (1 + kn * prof)
    xs, ys = x + u * w, base - h * top
    sil = [(float(a), float(b)) for a, b in zip(xs, ys)]
    poly = sil + [(x + w, base + h * .04), (x, base + h * .04)]
    py0 = g.px([(0, base - h)])[0, 1]
    py1 = g.px([(0, base)])[0, 1]
    fade = np.clip((py1 - g.yy) / max(1, (py1 - py0) * .42), 0, 1) ** .8
    if knock:
        g.knock(poly, .3, clip=np.clip(fade * 1.7, 0, 1), paper=paper)
    g.wash(poly, green, .62 * near, edge=.8, var=.7, grad=(90, 1.15, .25), rough=.4, clip=fade)
    # 陰面
    c = x + w * r.uniform(.46, .6)
    shade = [p for p in sil if p[0] >= c] + [(x + w, base), (c + w * .06, base), (c - w * .05, base - h * .4)]
    body = g.mask(poly, .4)
    soft = g.blur(g.mask(shade, .8), w * .05 * g.k * g.s) * body
    g.wash(soft, blue, .62 * near, edge=.05, var=.75, grad=(90, 1.1, .3), clip=fade)
    warm = g.blur(g.mask([(x + w * .1, base), (x + w * .2, base - h * .5), (x + w * .5, base - h * .6), (x + w * .75, base)], .8),
                  w * .07 * g.k * g.s) * body
    g.wash(warm, OCHRE, .5 * near, edge=0, var=.8, clip=fade)
    # 頂上濃墨
    crown = [(a, b + (base - b) * .0) for a, b in sil[8:-8]] + [(a, b + h * .13) for a, b in sil[8:-8]][::-1]
    g.wash(g.blur(g.mask(crown, .6), h * .03 * g.k * g.s) * body, blue, .5 * near, edge=.05, var=.9)
    if near < .34:
        g.ink(sil[5:-5], .5 + .25 * near, INDIGO, .5, .7, clip=fade)
        return
    f = np.interp
    lw = min(1.0, max(.45, h / 60))
    g.ink(sil[3:-3], 1.15 * lw + .35 * near, INK, .85 * near, .75, clip=fade)
    # 皴
    nst = int(np.clip(w * h / 11, 34, 420) * near)
    S1, S2 = [], []
    for i in range(nst):
        uu = r.uniform(.07, .93)
        tx = x + uu * w
        ty = float(f(tx, xs, ys))
        dep = base - ty
        if dep < h * .15:
            continue
        y0 = ty + dep * r.beta(1.1, 2.0) * .85
        ln = h * r.uniform(.05, .17)
        lean = (uu - .5) * ln * r.uniform(.2, .9)
        (S1 if i % 3 else S2).append(f'M{tx:.2f} {y0:.2f}q{lean*.2+r.uniform(-.5,.5):.2f} {ln*.5:.2f} {lean:.2f} {ln:.2f}')
    if S1:
        g.ink(''.join(S1), .5 * lw + .1, INK, .5 * near, .8, (.8, .1), clip=fade)
    if S2:
        g.ink(''.join(S2), 1.1 * lw, blue, .5 * near, .9, (.9, .1), clip=fade)
    # 苔點與小樹
    P, Q = [], []
    for i in range(int(nst * 1.5)):
        uu = r.beta(1.2, 1.2) * .9 + .05
        tx = x + uu * w
        ty = float(f(tx, xs, ys))
        yy = ty + (base - ty) * (r.beta(.7, 3.4) * .75)
        (P if i % 2 else Q).append((tx, yy))
    ds = max(.55, h / 46)
    g.dabs(Q, (ds * .7, ds * 1.9), LEAF, .75 * near, .6, clip=fade)
    g.dabs(P, (ds * .5, ds * 1.35), INK, .62 * near, .6, clip=fade)
    if trees and h > 24:
        for _ in range(max(1, int(w / 20))):
            i = r.integers(10, n - 10)
            tx, ty = sil[i]
            g.ink(f'M{tx} {ty+.6}q{r.uniform(-1,1)*ds} {-1.6*ds} {r.uniform(-1.4,1.4)*ds} {-3.0*ds}', .32 * ds, INK, .8, .2)
            g.dabs([(tx + r.normal(0, 1.1) * ds, ty - 2.7 * ds + r.normal(0, .75) * ds) for _ in range(20)], (.6 * ds, 1.5 * ds), INK, .55, .55, 0, 25)
            g.dabs([(tx + r.normal(0, 1.2) * ds, ty - 2.8 * ds + r.normal(0, .7) * ds) for _ in range(12)], (.6 * ds, 1.6 * ds), LEAF, .7, .6)


def water(g, x0, x1, y0, y1, c=WATER, k=.5, lines=True, wave=1.0, fade=False):
    clip = None
    if fade:   # 圖示用：水面往四周化開，不留方框
        a, b = g.px([(x0, y0), (x1, y1)])
        qx = np.abs((g.xx - (a[0] + b[0]) / 2) / ((b[0] - a[0]) / 2))
        qy = np.clip((g.yy - a[1]) / (b[1] - a[1]), 0, 1)
        clip = np.clip((1.02 - qx - .30 * qy**2 + (g.mid - .5) * .35) * 4, 0, 1) * np.clip((1.05 - qy + (g.big - .5) * .4) * 4, 0, 1)
    g.wash([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], c, k, edge=.3 if not fade else .05, var=.95, grad=(90, .55, 1.0), rough=.8, clip=clip)
    if not lines:
        return
    A, B = [], []
    n = int((x1 - x0) * (y1 - y0) / (34 * wave * wave)) + 4
    for i in range(n):
        t = g.r.random() ** .8
        y = y0 + (y1 - y0) * (.06 + .9 * t)
        L = (2.5 + 7 * t) * wave * g.r.uniform(.5, 1.4)
        x = g.r.uniform(x0, max(x0 + .1, x1 - L))
        h = .5 * wave * (.4 + t)
        s = f'M{x:.2f} {y:.2f}q{L*.25:.2f} {-h:.2f} {L*.5:.2f} 0t{L*.5:.2f} 0'
        (A if i % 3 else B).append(s)
    g.ink(''.join(A), .42 * wave, INDIGO, .55, .8, (.2, .1), clip=clip)
    g.ink(''.join(B), .75 * wave, AZURE, .5, .9, (.2, .1), clip=clip)


def palm(g, x, y, s=1.0, lean=3, seed=3):
    """椰子樹，高約 40 單位 × s。"""
    r = np.random.default_rng(seed)
    with g.at(x, y, s):
        g.ink(f'M0 0c{lean} -14 {lean*.6} -26 0 -39', 2.0, BROWN, .8, .8, (1, .75))
        g.ink(f'M.4 0c{lean} -14 {lean*.6} -26 0 -39', .6, INK, .8, .6)
        rings = ''.join(f'M{-1.0+lean*.62*math.sin(t*2.6):.1f} {-39*t:.1f}q1 .7 2 0' for t in np.linspace(.05, .93, 13))
        g.ink(rings, .42, INK, .7, .1)
        for a in (-172, -150, -122, -96, -62, -34, -8, 18, 160):
            L = r.uniform(15, 20)
            ca, sa = math.cos(math.radians(a)), math.sin(math.radians(a))
            ex, ey = L * ca, -39 + L * sa * .72 + 6
            mx, my = L * .5 * ca, -39 + L * .5 * sa - 3.4
            t = np.linspace(0, 1, 15)
            bx, by = 2 * (1 - t) * t * mx + t * t * ex, (1 - t)**2 * -39 + 2 * (1 - t) * t * my + t * t * ey
            leaf = ''
            for i in range(2, 15):
                l = 5.2 * math.sin(math.pi * min(1, t[i] * .9 + .12))
                d = 1 if ca >= 0 else -1
                leaf += f'M{bx[i]:.2f} {by[i]:.2f}q{d*l*.3:.2f} {l*.35:.2f} {d*l*.34:.2f} {l:.2f}'
                leaf += f'M{bx[i]:.2f} {by[i]:.2f}q{d*l*.5:.2f} {-l*.14:.2f} {d*l*.75:.2f} {l*.24:.2f}'
            g.ink(leaf, .9, LEAF, .62, .5, (.9, .1))
            g.ink(leaf, .3, INK, .38, .6, (.8, .1))
            g.ink([(float(a_), float(b_)) for a_, b_ in zip(bx, by)], .6, INK, .7, .4, (.9, .2))
        g.dabs([(-1.2, -37.4), (1.4, -37), (.1, -36)], 2.6, OCHRE, .9, .9)


def bush(g, x, y, w, h, n=60, c=LEAF, k=.8):
    pts = [(x + g.r.normal(0, .27) * w, y - abs(g.r.normal(0, .42)) * h) for _ in range(n)]
    s = max(w, h) * .11
    g.dabs(pts, (s * .7, s * 1.8), c, k, .6)
    g.dabs(pts[::2], (s * .5, s * 1.2), INDIGO, k * .7, .6)
    g.dabs(pts[1::3], (s * .35, s * .9), INK, k * .8, .6)


def hat_man(g, x, y, s=1.0, coat=INDIGO, oar=None):
    """戴斗笠的人，腳在 (x,y)，高約 16 單位。"""
    with g.at(x, y, s):
        body = 'M-3 0c-1-5 0-9 2.500-10.500h2c3 1.500 3.500 5 3 10.500Z'
        g.knock(body)
        g.wash(body, coat, .95, var=.5)
        g.ink('M-3 0c-1-5 0-9 2.500-10.500M2 -10.500c3 1.500 3.500 5 2.500 10.500M0-9c1 3 1 6 .5 9', .55, INK, .9)
        g.wash(ell(.9, -12.3, 1.9, 2.2), OCHRE, .5)
        hat = 'M-5.200-12.200 1-17.600l6 5.400c-3.500 1.300-8.500 1.300-12.200 0Z'
        g.knock(hat)
        g.wash(hat, GAMBOGE, .85, grad=(0, .7, 1.3))
        g.ink('M-5.200-12.200 1-17.600l6 5.400c-3.500 1.300-8.500 1.300-12.200 0Z', .6, INK, .95)
        g.ink('M1-17.600-2.600-11.500M1-17.600l0 6.200M1-17.600l3.400 6M-2.600-14.200c2 .9 5 .9 7.400 0M-4-13c3 1.200 7 1.200 10 0', .25, BROWN, .9, .3)
        if oar:
            g.ink(f'M3-7.500 0-6.200', .8, OCHRE, .8)
            g.ink(oar, .75, BROWN, .95, .3, (.9, .9))


def sampan(g, x, y, s=1.0, man=True):
    """小舟，船底中心 (x,y)，長約 46 單位。"""
    with g.at(x, y, s):
        hull = 'M-24-9c13 4.500 34 4.500 47-.5-2.500 5.500-6 9-10 9.500h-26C-18-.5-22-4-24-9Z'
        g.knock(hull)
        g.wash(hull, BROWN, .85, grad=(90, .6, 1.3))
        g.ink('M-24.500-9.300c13 4.600 35 4.600 48-.6', 1.1, INK, .95, .5)
        g.ink('M-24-9C-22-4-18-.5-13 0h26c4-.5 7.500-4 10-9.500', .9, INK, .9, .5)
        g.ink('M-20-5.500c12 3 28 3 39-.4M-17-2.800c10 2 24 2 33-.2', .35, INK, .7, .6)
        g.ink('M-12-5.600v4.600M-4-4.700V-.6M4-4.700V-.6M12-5.600v4.700', .35, INK, .6)
        if man:
            hat_man(g, 5, -6, .95, oar='M4-8.500l14 14')
            hat_man(g, -9, -6, .78, ROUGE)
        g.ink('M-30 2.500q8-1.600 16 0t16 0 16 0M-20 4.600q7-1.300 14 0t14 0', .5, INDIGO, .6, .8, (.2, .1))


def tiles(g, d, x0, x1, y0, y1, step=2.0, c=INK, k=.6, slope=0.0):
    """瓦壟：先鋪屋頂再叫這個。"""
    m = g.mask(d, .1)
    s = ''
    mid = (x0 + x1) / 2
    for x in np.arange(x0, x1 + .01, step):
        s += f'M{mid+(x-mid)*(1-slope):.2f} {y0}q{(x-mid)*slope*.2:.2f} {(y1-y0)*.55:.2f} {(x-mid)*slope:.2f} {y1-y0:.2f}'
    g.ink(s, step * .26, c, k, .5, (.8, .7), clip=m)
    rows = ''.join(f'M{x0} {y:.2f}q{(x1-x0)/2} {.5} {x1-x0} 0' for y in np.arange(y0 + step, y1, step * 1.3))
    g.ink(rows, step * .15, c, k * .7, .7, clip=m)


def window(g, x, y, w, h, shutter=JADE, glow=False, arch=False, bars=(2, 3)):
    d = f'M{x} {y+h}V{y+w*.4}q0-{w*.4} {w/2}-{w*.4}t{w/2} {w*.4}V{y+h}Z' if arch else box(x, y, w, h)
    g.wash(d, GAMBOGE if glow else shutter, .85, var=.6)
    t = max(.16, min(w, h) * .07)
    g.ink(d, t * 1.25, INK, .9, .4)
    s = ''.join(f'M{x+w*i/bars[0]} {y}v{h}' for i in range(1, bars[0]))
    s += ''.join(f'M{x} {y+h*i/bars[1]}h{w}' for i in range(1, bars[1]))
    if s:
        g.ink(s, t * .7, INK, .75, .4)


def ground(g, x0, x1, y, c=OCHRE, k=.4):
    g.wash([(x0, y - .6), ((x0 + x1) / 2, y - 1.3), (x1, y - .4), (x1 - 3, y + 2.6), ((x0 + x1) / 2, y + 3.6), (x0 + 4, y + 2.3)], c, k,
           edge=.1, var=.9, bleed=1.4, rough=.9)
    g.ink(f'M{x0} {y}q{(x1-x0)*.3} -.7 {(x1-x0)*.55} 0t{(x1-x0)*.45} .2', .8, INK, .75, .9, (.3, .1))
    s = ''
    for _ in range(int((x1 - x0) / 5)):
        x = g.r.uniform(x0 + 2, x1 - 2)
        s += f'M{x:.1f} {y+.3:.1f}q-.6-1.200-1.100-1.800M{x:.1f} {y+.3:.1f}q.1-1.400.2-2.200M{x:.1f} {y+.3:.1f}q.7-1 1.300-1.500'
    g.ink(s, .3, LEAF, .9, .2)
