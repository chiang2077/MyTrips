"""三段滿版的水墨（稻浪、海灣、夜色）：構圖照著實景照的位置畫，捲動時才能暈成同一張照片。

輪廓從照片量出來，墨色、皴筆、留白都是重新畫的，不是照片套效果。
重畫：python tools/vietnam_ink/build.py peak
"""
from pathlib import Path

from xieyi import *

ROOT = Path(__file__).resolve().parents[2] / '2027vietnam'


def canvas(name, seed):
    im = Image.open(ROOT / 'img' / f'{name}.webp').convert('RGB')
    g = Ink(320, 320 * im.height / im.width, 5, seed)
    a = np.asarray(im.resize((g.W, g.H), Image.LANCZOS), np.float32) / 255
    return g, a @ np.array([.3, .59, .11], np.float32)


def tam_coc(g, S):
    W, H = g.w, g.h
    P = lambda q: [(x * W, y * H) for x, y in q]
    sm = lambda q: [tuple(p) for p in smooth(P(q))]
    wet(g, box(0, 0, W, H * .16), AZURE, .14, 6, edge=0)
    for q, b, k in (([(.44, .19), (.50, .13), (.55, .15), (.60, .12), (.66, .15), (.74, .14), (.8, .2)], .28, .34), ([(.47, .25), (.54, .20), (.60, .22), (.66, .17), (.74, .22)], .33, .5)):
        hill(g, sm(q), P([(q[0][0], b), (q[-1][0], b)]), k, SHADE, INDIGO, 160, .8)
    # 稻田：一塊一塊的黃與綠，順著田埂的方向
    f = P([(0, .60), (.14, .53), (.30, .44), (.50, .345), (.585, .325), (.70, .42), (.86, .43), (.74, .60), (.6, .9), (.5, 1), (0, 1)]); fm = g.blur(g.mask(f, .8), 5)
    wet(g, fm, (238, 206, 112), .52, 0); wet(g, fm * g.blur(g.big, 4), LEAF, .40, 0)
    for i in range(80):
        t = g.r.random(); q = g.r.uniform(-.06, .10) * (1.3 - t)
        x, y = -.08 + .62 * t, .80 - .42 * t + q * 1.6
        L = (.30 - .19 * t) * g.r.uniform(.5, 1)
        c = (GAMBOGE, LEAF, (206, 190, 96), LEAF, OCHRE)[g.r.choice(5, p=(.32, .28, .2, .15, .05))]
        brush(g, f'M{x*W} {y*H}q{L*W*.5} {-L*H*.27} {L*W} {-L*H*.52}', (1, 7.5 - 5 * t, 1.5), c, .42, .75, .9, fm)
    for i in range(7):                                       # 田埂
        t = i / 6; line(g, f'M{(-.02+.06*i)*W} {(.70+.045*i)*H}Q{(.26+.03*i)*W} {(.55+.045*i)*H} {(.53+.012*i)*W} {(.365+.018*i)*H}', 1.0, (104, 112, 60), .55, .8, fm)
    st = ''.join(f'M{x*W:.1f} {y*H:.1f}q.4-{h*.6:.1f} {g.r.normal(1,.8):.1f}-{h:.1f}' for x, y in g.r.uniform((0, .55), (.7, 1), (800, 2)) for h in (1.2 + 7 * max(0, y - .5),))
    g.ink(st, .5, (96, 104, 48), .75, .4, clip=fm)
    # 河：靠留白，岸邊斷斷續續帶幾筆
    for q, w0, w1 in (([(.548, .345), (.565, .375), (.60, .42), (.66, .465), (.75, .52)], 2.5, 13), ([(.72, .60), (.62, .635), (.52, .66), (.42, .715), (.33, .755), (.22, .79), (.10, .84), (-.02, .855)], 11, 3)):
        d = np.array(sm(q)); n = np.gradient(d, axis=0); n = np.stack([-n[:, 1], n[:, 0]], 1) / np.hypot(*n.T)[:, None]
        hw = np.linspace(w0, w1, len(d))[:, None] / 2 * (1 + .3 * np.sin(np.linspace(0, 14, len(d))))[:, None]
        A, B = d + n * hw, d - n * hw
        rv = g.blur(g.mask([tuple(z) for z in A] + [tuple(z) for z in B[::-1]], 1.0), 2.5)
        g.knock(rv, amt=.95); wet(g, rv * g.blur(g.big, 3), AZURE, .34, 0)
        for E in (A, B):
            for i in range(0, len(E) - 14, 16):
                if g.r.random() < .72: line(g, [tuple(z) for z in E[i:i + 14]], g.r.uniform(.8, 2.2), (60, 74, 52), .75, .8)
        for i in range(6, len(d) - 8, 9): g.ink([tuple(z) for z in d[i:i + 6]], .5, INDIGO, .5, .8, (.2, .1))
    hill(g, sm([(.585, .31), (.62, .22), (.68, .165), (.77, .15), (.86, .105), (.94, .085), (1.01, .06)]), P([(.585, .34), (.70, .43), (.80, .44), (1.01, .40)]), .78, n=520)
    hill(g, sm([(-.01, .02), (.04, .035), (.075, .11), (.10, .14), (.13, .095), (.19, .085), (.235, .11), (.26, .08), (.32, .07), (.40, .085), (.47, .15), (.51, .24), (.535, .335)]), P([(-.01, .68), (.10, .60), (.20, .51), (.32, .46), (.44, .42), (.535, .35)]), 1.0, n=900)
    # 近景樹叢：不勾邊，濃淡大點一層層疊出來
    ex, ey = (.42, .50, .57, .63, .68, .74, .82, .88, .93, 1.01), (1.0, .88, .79, .70, .58, .50, .45, .38, .29, .22)
    d = sm(list(zip(ex, ey))) + P([(1.02, 1.02), (.42, 1.02)]); fr = g.blur(g.mask(d, 5), 7)
    g.knock(fr, amt=.92); wet(g, fr, JADE, .50, 0); wet(g, fr * g.blur(g.big, 6), INDIGO, .55, 0)
    for i in range(150):
        x = g.r.uniform(.44, 1.02); top = float(np.interp(x, ex, ey)); y = top + (1.04 - top) * (i / 150) ** .8 * g.r.uniform(.6, 1)
        z = .6 + .9 * (y - .2); bush(g, x * W, y * H + 6 * z, 15 * z, 8 * z, 30, (LEAF, JADE, (150, 164, 70))[i % 3], .66)


def cruise(g, S):
    W, H = g.w, g.h
    yl = .663 * H
    up = g.yy < yl * g.k
    wet(g, g.blur(g.mask(ell(W * .5, H * .60, W * .62, H * .17), 6), 26 * g.k) * (.4 + .8 * g.big) * np.clip((yl * g.k - g.yy) / 8, 0, 1), (238, 190, 124), .55, 0, edge=0)
    sky = np.median(S[int(.3 * g.H):int(.5 * g.H), int(.3 * g.W):int(.45 * g.W)])
    solid = np.clip((sky - .055 - g.blur(S, 2)) * 30, 0, 1) * up
    for x0, x1, near in ((.455, .53, .30), (.28, .405, .42), (.845, 1.0, .36), (0, .185, 1.0)):
        m = solid.copy(); m[:, :int(x0 * g.W)] = 0; m[:, int(x1 * g.W):] = 0
        q = crest(g, m, x0 * W, x1 * W)
        if len(q) > 6: hill(g, [tuple(p) for p in smooth(q[::3])], [(q[0][0], yl), (q[-1][0], yl)], near, n=380, foot=.45)
    # 帆船：輪廓照照片，帆用朱磦、船身用濃墨
    m = np.clip((.30 - S) * 14, 0, 1) * up; m[:, :int(.505 * g.W)] = 0; m[:, int(.885 * g.W):] = 0
    m = g.warp(m, 1.6, np.s_[:, :]); g.knock(g.blur(m, 1), amt=1.0)
    sail = m * (g.yy < .600 * g.H); hull = m * (g.yy >= .592 * g.H)
    wet(g, sail, (176, 84, 52), .85, 0, var=.7); wet(g, sail * g.blur(g.big, 5), INK, .75, 0); wet(g, hull, INK, 1.05, 0, var=.5)
    for x0, x1, y0, y1 in ((.528, .605, .455, .592), (.607, .706, .415, .590), (.700, .768, .447, .585)):
        for i in range(6):
            y = y0 + (y1 - y0) * (i + .7) / 6.4
            brush(g, f'M{x0*W} {(y+.004)*H}Q{(x0+x1)/2*W} {(y-.010)*H} {x1*W} {(y+.002)*H}', (1, 1.5, 1), INK, .95, .5, .1, sail)
        brush(g, f'M{(x0*.25+x1*.75)*W} {(y0+.02)*H}Q{(x0*.1+x1*.9)*W} {(y0+y1)/2*H} {(x0*.2+x1*.8)*W} {y1*H}', (3, 8, 5), INK, .7, .7, .5, sail)
    brush(g, f'M{.525*W} {.628*H}Q{.66*W} {.655*H} {.80*W} {.622*H}', (1, 2, 1), OCHRE, .9, .6, .1)
    # 水：倒影用橫筆，其餘留白
    for i in range(60):
        t = g.r.random() ** 1.1; y = yl + (H - yl) * (.05 + .95 * t); c = g.r.choice((.565, .655, .735)); w = g.r.uniform(8, 26) * (1 - .35 * t)
        x = c * W + g.r.normal(0, 7); brush(g, f'M{x-w/2} {y}q{w*.5} {g.r.normal(0,1.2):.1f} {w} 0', (1, 3.4 - 1.4 * t, .8), INK if i % 3 else (150, 84, 58), .72 * (1 - .55 * t), .7, .4)
    for i in range(26):
        t = g.r.random(); x = g.r.uniform(0, .20) * W; w = g.r.uniform(12, 34); brush(g, f'M{x-8} {yl+2+(H-yl)*t*.8}q{w*.5} -1 {w} 0', (1, 3, .8), INDIGO, .5 * (1 - .5 * t), .75, .5)
    s = ''.join(f'M{x:.0f} {y:.0f}q{w*.25:.1f} -1 {w*.5:.1f} 0t{w*.5:.1f} 0' for x, y, w in zip(g.r.uniform(0, W, 74), yl + (H - yl) * g.r.random(74) ** .8, g.r.uniform(8, 26, 74)))
    g.ink(s, .6, INDIGO, .5, .8, (.2, .1)); line(g, f'M0 {yl}H{.19*W}', 1.2, INK, .7, .8)


def west_lake(g, S):
    W, H = g.w, g.h
    yl = .548 * H
    # 天：晚霞一片，雲用花青大筆
    for x, y, rx, ry, c, k in ((.62, .47, 92, 17, (238, 142, 78), .75), (.70, .50, 120, 9, (222, 96, 66), .5), (.5, .34, 150, 26, (244, 196, 132), .42), (.45, .06, 210, 26, INDIGO, .55), (.95, .12, 70, 30, INDIGO, .35)):
        wet(g, g.blur(g.mask(ell(x * W, y * H, rx, ry), 8), 11 * g.k) * (.35 + .9 * g.big), c, k, 0, edge=0)
    for d, w in (('M.99 .20Q.86 .24 .68 .315', 11), ('M1.01 .27Q.88 .29 .74 .37', 20), ('M1.01 .36Q.92 .38 .78 .43', 17), ('M.60 .39Q.54 .36 .47 .41', 13), ('M.62 .44Q.54 .43 .43 .465', 12), ('M.80 .475Q.7 .465 .58 .485', 5), ('M.44 .10Q.3 .05 .1 .09', 16)):
        pts = [(x * W, y * H) for x, y in flatten(d)[0][0]]
        cm = g.blur(g.mask([(x, y - w * .45) for x, y in pts] + [(x, y + w * .4) for x, y in pts[::-1]], 7), w * .30 * g.k); wet(g, cm * (.3 + g.big), (70, 84, 122), 1.0, 0, edge=0)
        for q in range(3): e = g.r.uniform(-.3, .4) * w; brush(g, [(x, y + e + g.r.normal(0, .3)) for x, y in pts[q:]], (w * .1, w * .26, .4), (60, 72, 106), .42, .9, .9)
    # 對岸
    sk = np.clip((g.blur(S, 60) - .02 - g.blur(S, 1.5)) * 22, 0, 1) * (g.yy < yl * g.k) * (g.yy > .505 * g.H) * (g.xx > .375 * g.W)
    sk = sk * np.clip((g.yy - (.512 + .012 * g.big) * g.H) / 6, 0, 1); wet(g, sk, INDIGO, .55, 0, var=.9); line(g, f'M{.38*W} {yl}Q{.7*W} {yl-.6} {W} {yl}', 1.3, INK, .8, .7)
    # 水：橫筆，霞光留在中間
    for i in range(300):
        t = g.r.random(); y = yl + 2 + (H - yl) * t; x = g.r.uniform(-.12, 1) * W; w = g.r.uniform(22, 90) * (.5 + .8 * t)
        lit = np.exp(-(((x + w / 2) / W - .62) / .13) ** 2) * (1 - .5 * t)
        c = (238, 142, 88) if g.r.random() < lit * 1.15 else (70, 84, 122)
        brush(g, f'M{x} {y}q{w*.5} {g.r.normal(0,1.4):.1f} {w} 0', (.8, 1.4 + 2.6 * t, .5), c, .34 + .26 * t, .85, .9)
    # 鎮國寺：塔、樹、岸，全用濃墨
    m = np.clip((.235 - g.blur(S, .8)) * 14, 0, 1) * (g.yy < (yl + 1) * g.k) * (g.xx < .385 * g.W) * (g.yy > .30 * g.H)
    m = np.maximum(m, g.mask([(0, .455 * H), (.10 * W, .44 * H), (.2 * W, .43 * H), (.3 * W, .445 * H), (.375 * W, .465 * H), (.383 * W, yl), (0, yl)], .8)); m = g.warp(m, 2.2, np.s_[:, :])
    g.knock(g.blur(m, 1)); wet(g, m, INK, .95, 0, var=.8); wet(g, m * g.big, JADE, .8, 0)
    g.dabs([(g.r.uniform(0, .38) * W, g.r.uniform(.42, .53) * H) for _ in range(330)], (1.4, 4), INK, .7, .6, clip=g.blur(m, 5)); g.dabs([(g.r.uniform(0, .38) * W, g.r.uniform(.43, .53) * H) for _ in range(150)], (1.4, 3.4), LEAF, .8, .6, clip=m)
    x = .1645 * W
    for i in range(9):                                       # 塔：一層一筆簷
        y, w = (.362 + i * .0125) * H, 1.6 + i * .42
        brush(g, f'M{x-w-1.2} {y+.8}q{w+1.2} -2.200 {2*w+2.4} 0', (.8, 1.8, .8), INK, 1.2, .3, .1); brush(g, f'M{x} {y}v2.600', (w * 1.5, w * 1.5, w * 1.5), (150, 70, 50), .95, .3, .1)
    line(g, f'M{x} {.322*H}V{.365*H}', 1.2); 
    for q in (.245, .32): line(g, f'M{q*W} {.325*H}V{.44*H}', .8, INK, .8)
    for q in (.055, .105, .135, .21, .265, .295, .33):
        g.glow(ell(q * W, .497 * H + g.r.normal(0, 1.5), 1.5), (255, 214, 130), .95, .3); wet(g, g.blur(g.mask(ell(q * W, .497 * H, 5)), 14), (240, 170, 80), .4, 0, edge=0)
    line(g, f'M0 {yl}Q{.2*W} {yl-1.4} {.385*W} {yl}', 2.4, INK, 1.1, .3)
    for i in range(64):                                      # 倒影
        t = g.r.random() ** 1.3; y = yl + 2 + t * 40; w = g.r.uniform(14, 46); xx = g.r.uniform(-.02, .36) * W * (1 - .2 * t)
        brush(g, f'M{xx-w*.3} {y}q{w*.5} -.8 {w} 0', (1, 4 - 2 * t, 1), INK, .72 * (1 - .65 * t), .7, .5)
    for i in range(12): y = yl + 5 + i * 4.6; brush(g, f'M{x-4+g.r.normal(0,1)} {y}q4 -.8 {8-i*.3} 0', (1, 2.6, .8), INK, .85 - .05 * i, .5, .3)


PEAKS = {'tam-coc': tam_coc, 'cruise-ship': cruise, 'west-lake-hanoi': west_lake}


def paint_peak(name, out):
    g, S = canvas(name, sum(map(ord, name)))
    PEAKS[name](g, S)
    a = g.rgb(PAPER, .07)
    for m, c in g.glows:
        a = a * (1 - m[..., None]) + c * m[..., None]
    Image.fromarray((a * 255 + .5).astype(np.uint8)).save(out, 'WEBP', quality=72, method=6)
